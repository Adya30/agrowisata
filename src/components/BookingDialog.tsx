import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

interface Props {
  destination: { id: string; name: string; price: number };
  onClose: () => void;
}

export default function BookingDialog({ destination, onClose }: Props) {
  const [date, setDate] = useState("");
  const [visitors, setVisitors] = useState(1);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const total = destination.price * visitors;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    const { error } = await supabase.from("bookings").insert({
      user_id: user.id,
      destination_id: destination.id,
      visit_date: date,
      num_visitors: visitors,
      total_price: total,
    });
    setLoading(false);
    if (error) {
      toast({ title: "Gagal booking", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Booking berhasil!", description: `Anda telah memesan ${destination.name}` });
      onClose();
    }
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-display">Booking: {destination.name}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Tanggal Kunjungan</Label>
            <Input type="date" required value={date} onChange={e => setDate(e.target.value)} min={new Date().toISOString().split("T")[0]} />
          </div>
          <div className="space-y-2">
            <Label>Jumlah Pengunjung</Label>
            <Input type="number" min={1} max={100} required value={visitors} onChange={e => setVisitors(Number(e.target.value))} />
          </div>
          <div className="bg-secondary rounded-lg p-4">
            <div className="flex justify-between text-sm">
              <span>Harga per orang</span>
              <span>Rp {destination.price.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between font-bold mt-1">
              <span>Total</span>
              <span className="text-primary">Rp {total.toLocaleString("id-ID")}</span>
            </div>
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Memproses..." : "Konfirmasi Booking"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
