import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { CheckCircle, XCircle, HelpCircle } from "lucide-react";

interface RSVPDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  eventId: string;
  eventTitle: string;
  onSuccess: () => void;
}

const RSVPDialog = ({ open, onOpenChange, eventId, eventTitle, onSuccess }: RSVPDialogProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRSVP = async (response: "yes" | "no" | "maybe") => {
    if (!name || !email) {
      toast.error("Please fill in your name and email");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.from("rsvps").upsert(
        {
          event_id: eventId,
          user_email: email,
          user_name: name,
          response,
        },
        {
          onConflict: "event_id,user_email",
        }
      );

      if (error) throw error;

      toast.success(`RSVP submitted as "${response}"!`);
      onOpenChange(false);
      onSuccess();
      setName("");
      setEmail("");
    } catch (error: any) {
      toast.error(error.message || "Failed to submit RSVP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>RSVP to {eventTitle}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Your Name</label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Your Email</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div className="pt-4">
            <p className="text-sm font-medium mb-3">Will you attend?</p>
            <div className="grid grid-cols-3 gap-3">
              <Button
                onClick={() => handleRSVP("yes")}
                disabled={loading}
                className="flex flex-col items-center gap-2 h-auto py-4 bg-green-600 hover:bg-green-700 text-white"
              >
                <CheckCircle className="w-6 h-6" />
                <span className="text-sm">Yes</span>
              </Button>

              <Button
                onClick={() => handleRSVP("no")}
                disabled={loading}
                className="flex flex-col items-center gap-2 h-auto py-4 bg-red-600 hover:bg-red-700 text-white"
              >
                <XCircle className="w-6 h-6" />
                <span className="text-sm">No</span>
              </Button>

              <Button
                onClick={() => handleRSVP("maybe")}
                disabled={loading}
                className="flex flex-col items-center gap-2 h-auto py-4 bg-yellow-600 hover:bg-yellow-700 text-white"
              >
                <HelpCircle className="w-6 h-6" />
                <span className="text-sm">Maybe</span>
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RSVPDialog;
