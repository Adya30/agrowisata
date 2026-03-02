import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { signOut } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Leaf, LogOut, LayoutDashboard, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { user, role } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2">
          <Leaf className="h-7 w-7 text-primary" />
          <span className="font-display text-xl font-bold text-foreground">AgroWisata</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Beranda
          </Link>
          <Link to="/destinations" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Destinasi
          </Link>
          {user ? (
            <>
              {role === "admin" && (
                <Link to="/admin" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                  <LayoutDashboard className="h-4 w-4" /> Dashboard
                </Link>
              )}
              {role === "customer" && (
                <Link to="/my-bookings" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  Booking Saya
                </Link>
              )}
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-1" /> Keluar
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="outline" size="sm">Masuk</Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Daftar</Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background border-b px-4 pb-4 space-y-3">
          <Link to="/" className="block text-sm py-1" onClick={() => setOpen(false)}>Beranda</Link>
          <Link to="/destinations" className="block text-sm py-1" onClick={() => setOpen(false)}>Destinasi</Link>
          {user ? (
            <>
              {role === "admin" && <Link to="/admin" className="block text-sm py-1" onClick={() => setOpen(false)}>Dashboard</Link>}
              {role === "customer" && <Link to="/my-bookings" className="block text-sm py-1" onClick={() => setOpen(false)}>Booking Saya</Link>}
              <Button variant="outline" size="sm" className="w-full" onClick={() => { handleLogout(); setOpen(false); }}>Keluar</Button>
            </>
          ) : (
            <div className="flex gap-2">
              <Link to="/login" className="flex-1" onClick={() => setOpen(false)}><Button variant="outline" size="sm" className="w-full">Masuk</Button></Link>
              <Link to="/register" className="flex-1" onClick={() => setOpen(false)}><Button size="sm" className="w-full">Daftar</Button></Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
