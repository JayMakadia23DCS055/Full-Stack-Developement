import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { CheckCircle, XCircle, HelpCircle } from "lucide-react";

interface RSVP {
  id: string;
  user_name: string;
  user_email: string;
  response: "yes" | "no" | "maybe";
}

interface ViewRSVPsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  eventId: string;
  eventTitle: string;
}

const ViewRSVPsDialog = ({ open, onOpenChange, eventId, eventTitle }: ViewRSVPsDialogProps) => {
  const [rsvps, setRsvps] = useState<RSVP[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (open) {
      fetchRSVPs();
    }
  }, [open, eventId]);

  const fetchRSVPs = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("rsvps")
        .select("*")
        .eq("event_id", eventId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setRsvps((data || []) as RSVP[]);
    } catch (error) {
      console.error("Failed to fetch RSVPs:", error);
    } finally {
      setLoading(false);
    }
  };

  const getResponseIcon = (response: string) => {
    switch (response) {
      case "yes":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "no":
        return <XCircle className="w-5 h-5 text-red-600" />;
      case "maybe":
        return <HelpCircle className="w-5 h-5 text-yellow-600" />;
      default:
        return null;
    }
  };

  const counts = {
    yes: rsvps.filter((r) => r.response === "yes").length,
    no: rsvps.filter((r) => r.response === "no").length,
    maybe: rsvps.filter((r) => r.response === "maybe").length,
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>RSVPs for {eventTitle}</DialogTitle>
        </DialogHeader>

        {loading ? (
          <p className="text-center text-muted-foreground py-8">Loading...</p>
        ) : rsvps.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">No RSVPs yet</p>
        ) : (
          <div className="space-y-6">
            {/* Summary */}
            <div className="grid grid-cols-3 gap-4 pb-4 border-b">
              <div className="text-center">
                <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold">{counts.yes}</p>
                <p className="text-sm text-muted-foreground">Going</p>
              </div>
              <div className="text-center">
                <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                <p className="text-2xl font-bold">{counts.no}</p>
                <p className="text-sm text-muted-foreground">Not Going</p>
              </div>
              <div className="text-center">
                <HelpCircle className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                <p className="text-2xl font-bold">{counts.maybe}</p>
                <p className="text-sm text-muted-foreground">Maybe</p>
              </div>
            </div>

            {/* RSVPs List */}
            <div className="space-y-3">
              {rsvps.map((rsvp) => (
                <div
                  key={rsvp.id}
                  className="flex items-center justify-between p-4 bg-secondary/20 rounded-lg"
                >
                  <div>
                    <p className="font-medium">{rsvp.user_name}</p>
                    <p className="text-sm text-muted-foreground">{rsvp.user_email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {getResponseIcon(rsvp.response)}
                    <span className="text-sm font-medium capitalize">{rsvp.response}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ViewRSVPsDialog;
