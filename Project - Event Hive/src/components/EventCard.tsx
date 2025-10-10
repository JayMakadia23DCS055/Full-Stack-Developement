import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Clock, Users, Mail } from "lucide-react";
import { format } from "date-fns";
import RSVPDialog from "./RSVPDialog";
import ViewRSVPsDialog from "./ViewRSVPsDialog";

interface EventCardProps {
  event: {
    id: string;
    title: string;
    description: string;
    event_date: string;
    event_time: string;
    location: string;
    is_public: boolean;
  };
  onUpdate: () => void;
  isOwner: boolean;
}

const EventCard = ({ event, onUpdate, isOwner }: EventCardProps) => {
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [viewRsvpsOpen, setViewRsvpsOpen] = useState(false);

  return (
    <>
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader>
          <CardTitle className="text-xl flex items-start justify-between">
            {event.title}
            {!event.is_public && (
              <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                Private
              </span>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground text-sm line-clamp-2">{event.description}</p>

          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{format(new Date(event.event_date), "MMMM d, yyyy")}</span>
            </div>

            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{event.event_time}</span>
            </div>

            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>{event.location}</span>
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            {isOwner ? (
              <Button
                onClick={() => setViewRsvpsOpen(true)}
                variant="outline"
                className="flex-1"
                size="sm"
              >
                <Users className="w-4 h-4 mr-2" />
                View RSVPs
              </Button>
            ) : (
              <Button
                onClick={() => setRsvpOpen(true)}
                className="flex-1 bg-primary"
                size="sm"
              >
                <Mail className="w-4 h-4 mr-2" />
                RSVP
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <RSVPDialog
        open={rsvpOpen}
        onOpenChange={setRsvpOpen}
        eventId={event.id}
        eventTitle={event.title}
        onSuccess={onUpdate}
      />

      <ViewRSVPsDialog
        open={viewRsvpsOpen}
        onOpenChange={setViewRsvpsOpen}
        eventId={event.id}
        eventTitle={event.title}
      />
    </>
  );
};

export default EventCard;
