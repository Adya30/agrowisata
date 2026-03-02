import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Navigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";

interface Destination {
  id: string;
  name: string;
  description: string | null;
  location: string | null;
  price: number;
  image_url: string | null;
  is_active: boolean;
}

interface Booking {
  id: string;
  visit_date: string;
  num_visitors: number;
  total_price: number;
  status: string;
  created_at: string;
  profiles: { full_name: string | null } | null;
  destinations: { name: string } | null;
}

export default function AdminDashboard() {
  const { role, loading: authLoading } = useAuth();
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Destination | null>(null);
  const { toast } = useToast();

  const fetchDestinations = async () => {
    const { data } = await supabase.from("destinations").select("*").order("created_at", { ascending: false });
    setDestinations(data || []);
  };

  const fetchBookings = async () => {
    const { data } = await supabase
      .from("bookings")
      .select("*, profiles(full_name), destinations(name)")
      .order("created_at", { ascending: false });
    setBookings((data as any) || []);
  };

  useEffect(() => {
    fetchDestinations();
    fetchBookings();
  }, []);

  if (authLoading) return null;
  if (role !== "admin") return <Navigate to="/" />;

  const handleDelete = async (id: string) => {
    await supabase.from("destinations").delete().eq("id", id);
    toast({ title: "Destinasi dihapus" });
    fetchDestinations();
  };

  const updateBookingStatus = async (id: string, status: string) => {
    await supabase.from("bookings").update({ status }).eq("id", id);
    toast({ title: `Booking ${status}` });
    fetchBookings();
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 container mx-auto px-4">
        <h1 className="font-display text-3xl font-bold mb-8">Admin Dashboard</h1>

        <Tabs defaultValue="destinations">
          <TabsList>
            <TabsTrigger value="destinations">Destinasi</TabsTrigger>
            <TabsTrigger value="bookings">Booking</TabsTrigger>
          </TabsList>

          <TabsContent value="destinations" className="mt-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-display text-xl font-semibold">Kelola Destinasi</h2>
              <Button onClick={() => { setEditing(null); setShowForm(true); }}>
                <Plus className="h-4 w-4 mr-1" /> Tambah
              </Button>
            </div>
            <div className="space-y-3">
              {destinations.map((d) => (
                <div key={d.id} className="bg-card rounded-xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-4">
                    {d.image_url && <img src={d.image_url} alt={d.name} className="w-16 h-12 rounded object-cover" />}
                    <div>
                      <h3 className="font-semibold">{d.name}</h3>
                      <p className="text-sm text-muted-foreground">{d.location} · Rp {d.price.toLocaleString("id-ID")}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={d.is_active ? "default" : "secondary"}>{d.is_active ? "Aktif" : "Nonaktif"}</Badge>
                    <Button variant="outline" size="icon" onClick={() => { setEditing(d); setShowForm(true); }}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={() => handleDelete(d.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="bookings" className="mt-6">
            <h2 className="font-display text-xl font-semibold mb-4">Semua Booking</h2>
            <div className="space-y-3">
              {bookings.map((b) => (
                <div key={b.id} className="bg-card rounded-xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">{b.destinations?.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {b.profiles?.full_name || "Customer"} · {format(new Date(b.visit_date), "dd MMM yyyy", { locale: idLocale })} · {b.num_visitors} orang
                    </p>
                    <p className="text-sm font-medium text-primary">Rp {b.total_price.toLocaleString("id-ID")}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={b.status === "confirmed" ? "default" : b.status === "cancelled" ? "destructive" : "secondary"}>
                      {b.status}
                    </Badge>
                    {b.status === "pending" && (
                      <>
                        <Button size="sm" onClick={() => updateBookingStatus(b.id, "confirmed")}>Konfirmasi</Button>
                        <Button size="sm" variant="outline" onClick={() => updateBookingStatus(b.id, "cancelled")}>Tolak</Button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {showForm && (
        <DestinationForm
          destination={editing}
          onClose={() => setShowForm(false)}
          onSaved={() => { setShowForm(false); fetchDestinations(); }}
        />
      )}
    </div>
  );
}

function DestinationForm({ destination, onClose, onSaved }: { destination: Destination | null; onClose: () => void; onSaved: () => void }) {
  const [name, setName] = useState(destination?.name || "");
  const [description, setDescription] = useState(destination?.description || "");
  const [location, setLocation] = useState(destination?.location || "");
  const [price, setPrice] = useState(destination?.price || 0);
  const [imageUrl, setImageUrl] = useState(destination?.image_url || "");
  const [isActive, setIsActive] = useState(destination?.is_active ?? true);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const payload = { name, description, location, price, image_url: imageUrl, is_active: isActive };

    if (destination) {
      const { error } = await supabase.from("destinations").update(payload).eq("id", destination.id);
      if (error) toast({ title: "Gagal update", description: error.message, variant: "destructive" });
      else toast({ title: "Destinasi diperbarui" });
    } else {
      const { error } = await supabase.from("destinations").insert(payload);
      if (error) toast({ title: "Gagal menambah", description: error.message, variant: "destructive" });
      else toast({ title: "Destinasi ditambahkan" });
    }
    setLoading(false);
    onSaved();
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-display">{destination ? "Edit Destinasi" : "Tambah Destinasi"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Nama</Label>
            <Input required value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Lokasi</Label>
            <Input value={location} onChange={e => setLocation(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Deskripsi</Label>
            <Textarea value={description} onChange={e => setDescription(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Harga per Orang (Rp)</Label>
            <Input type="number" min={0} required value={price} onChange={e => setPrice(Number(e.target.value))} />
          </div>
          <div className="space-y-2">
            <Label>URL Gambar</Label>
            <Input value={imageUrl} onChange={e => setImageUrl(e.target.value)} placeholder="https://..." />
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" checked={isActive} onChange={e => setIsActive(e.target.checked)} id="active" />
            <Label htmlFor="active">Aktif</Label>
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Menyimpan..." : "Simpan"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
