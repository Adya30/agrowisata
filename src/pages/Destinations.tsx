import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
import BookingDialog from "@/components/BookingDialog";

interface Destination {
  id: string;
  name: string;
  description: string | null;
  location: string | null;
  price: number;
  image_url: string | null;
}

export default function Destinations() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    supabase
      .from("destinations")
      .select("*")
      .eq("is_active", true)
      .then(({ data }) => {
        setDestinations(data || []);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 container mx-auto px-4">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-center mb-2">Destinasi Agrowisata</h1>
        <p className="text-muted-foreground text-center mb-10">Pilih destinasi dan booking kunjungan Anda</p>

        {loading ? (
          <div className="text-center text-muted-foreground py-20">Memuat destinasi...</div>
        ) : destinations.length === 0 ? (
          <div className="text-center text-muted-foreground py-20">Belum ada destinasi tersedia.</div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((d) => (
              <div key={d.id} className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all group">
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  {d.image_url ? (
                    <img src={d.image_url} alt={d.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground">Tidak ada gambar</div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold mb-1">{d.name}</h3>
                  {d.location && (
                    <p className="text-muted-foreground text-sm flex items-center gap-1 mb-2">
                      <MapPin className="h-3.5 w-3.5" /> {d.location}
                    </p>
                  )}
                  {d.description && <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{d.description}</p>}
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-primary text-lg">
                      Rp {d.price.toLocaleString("id-ID")}
                    </span>
                    {user && (
                      <Button size="sm" onClick={() => setSelectedDest(d)}>Booking</Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedDest && (
        <BookingDialog destination={selectedDest} onClose={() => setSelectedDest(null)} />
      )}
    </div>
  );
}
