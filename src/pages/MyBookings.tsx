import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { id } from "date-fns/locale";

interface Booking {
  id: string;
  visit_date: string;
  num_visitors: number;
  total_price: number;
  status: string;
  created_at: string;
  destinations: { name: string; location: string | null } | null;
}

export default function MyBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    supabase
      .from("bookings")
      .select("*, destinations(name, location)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setBookings((data as any) || []);
        setLoading(false);
      });
  }, [user]);

  const statusColor = (s: string) => {
    if (s === "confirmed") return "default";
    if (s === "cancelled") return "destructive";
    return "secondary";
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 container mx-auto px-4">
        <h1 className="font-display text-3xl font-bold mb-8">Booking Saya</h1>
        {loading ? (
          <p className="text-muted-foreground">Memuat...</p>
        ) : bookings.length === 0 ? (
          <p className="text-muted-foreground">Anda belum memiliki booking.</p>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b.id} className="bg-card rounded-xl p-5 shadow-sm border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-semibold text-lg">{b.destinations?.name || "Destinasi"}</h3>
                  <p className="text-sm text-muted-foreground">
                    {format(new Date(b.visit_date), "dd MMMM yyyy", { locale: id })} · {b.num_visitors} pengunjung
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-display font-bold text-primary">Rp {b.total_price.toLocaleString("id-ID")}</span>
                  <Badge variant={statusColor(b.status) as any}>{b.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
