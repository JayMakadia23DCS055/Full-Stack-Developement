-- Create profiles table for user information
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile"
ON public.profiles FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile"
ON public.profiles FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile"
ON public.profiles FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Create events table
CREATE TABLE public.events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  event_date DATE NOT NULL,
  event_time TIME NOT NULL,
  location TEXT NOT NULL,
  is_public BOOLEAN NOT NULL DEFAULT true,
  created_by UUID NOT NULL,
  invited_emails TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

-- Events policies
CREATE POLICY "Anyone can view public events"
ON public.events FOR SELECT
USING (is_public = true);

CREATE POLICY "Users can view their own events"
ON public.events FOR SELECT
USING (auth.uid() = created_by);

CREATE POLICY "Users can view events they're invited to"
ON public.events FOR SELECT
USING (
  auth.jwt() ->> 'email' = ANY(invited_emails)
);

CREATE POLICY "Authenticated users can create events"
ON public.events FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Users can update their own events"
ON public.events FOR UPDATE
USING (auth.uid() = created_by);

CREATE POLICY "Users can delete their own events"
ON public.events FOR DELETE
USING (auth.uid() = created_by);

-- Create RSVPs table
CREATE TABLE public.rsvps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
  user_email TEXT NOT NULL,
  user_name TEXT NOT NULL,
  response TEXT NOT NULL CHECK (response IN ('yes', 'no', 'maybe')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(event_id, user_email)
);

-- Enable RLS
ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;

-- RSVPs policies
CREATE POLICY "Anyone can view RSVPs for public events"
ON public.rsvps FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.events
    WHERE events.id = rsvps.event_id
    AND events.is_public = true
  )
);

CREATE POLICY "Event creators can view all RSVPs"
ON public.rsvps FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.events
    WHERE events.id = rsvps.event_id
    AND events.created_by = auth.uid()
  )
);

CREATE POLICY "Users can view their own RSVPs"
ON public.rsvps FOR SELECT
USING (auth.jwt() ->> 'email' = user_email);

CREATE POLICY "Anyone can create RSVPs"
ON public.rsvps FOR INSERT
WITH CHECK (true);

CREATE POLICY "Users can update their own RSVPs"
ON public.rsvps FOR UPDATE
USING (auth.jwt() ->> 'email' = user_email);

-- Triggers for updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_events_updated_at
BEFORE UPDATE ON public.events
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();