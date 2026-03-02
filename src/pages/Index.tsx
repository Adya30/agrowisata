import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Leaf, MapPin, Calendar, Users } from "lucide-react";
import Navbar from "@/components/Navbar";

const features = [
  { icon: MapPin, title: "Destinasi Terbaik", desc: "Jelajahi kebun, sawah, dan perkebunan terbaik di Indonesia" },
  { icon: Calendar, title: "Booking Mudah", desc: "Pesan kunjungan Anda secara online dengan mudah dan cepat" },
  { icon: Users, title: "Pengalaman Seru", desc: "Nikmati aktivitas pertanian bersama keluarga & teman" },
];

const destinations = [
  { name: "Kebun Stroberi Lembang", location: "Bandung, Jawa Barat", image: "/images/dest-1.jpg" },
  { name: "Perkebunan Teh Puncak", location: "Bogor, Jawa Barat", image: "/images/dest-2.jpg" },
  { name: "Sawah Terasering Jatiluwih", location: "Tabanan, Bali", image: "/images/dest-3.jpg" },
];

export default function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src="/images/hero-agrowisata.jpg"
          alt="Pemandangan agrowisata Indonesia yang indah"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full px-4 py-1.5 mb-6">
            <Leaf className="h-4 w-4 text-leaf" />
            <span className="text-sm font-medium text-primary-foreground">Wisata Pertanian Indonesia</span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Jelajahi Keindahan<br />
            <span className="text-leaf">Agrowisata</span> Nusantara
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-xl mx-auto font-body">
            Temukan pengalaman wisata pertanian terbaik. Dari kebun stroberi hingga sawah terasering yang memukau.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/destinations">
              <Button size="lg" className="text-base px-8 bg-primary hover:bg-primary/90">
                Jelajahi Destinasi
              </Button>
            </Link>
            <Link to="/register">
              <Button size="lg" className="text-base px-8 border-primary-foreground text-primary-foreground">
                Daftar Sekarang
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4">Mengapa AgroWisata?</h2>
          <p className="text-muted-foreground text-center mb-12 max-w-lg mx-auto">Platform agrowisata terlengkap untuk pengalaman wisata pertanian yang tak terlupakan</p>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f) => (
              <div key={f.title} className="bg-card rounded-xl p-8 text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-5">
                  <f.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{f.title}</h3>
                <p className="text-muted-foreground text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    {/* About Section */}
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          
          {/* Image */}
          <div className="relative">
            <img
              src="/images/hero-agrowisata.jpg"
              alt="Aktivitas wisata pertanian Indonesia"
              className="rounded-2xl shadow-lg w-full h-[400px] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground px-6 py-3 rounded-xl shadow-md">
              <p className="font-semibold">Pengalaman Edukatif & Seru</p>
            </div>
          </div>

          {/* Text */}
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Tentang AgroWisata
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              AgroWisata adalah platform digital yang membantu Anda menemukan
              destinasi wisata pertanian terbaik di Indonesia. Kami menghubungkan
              wisatawan dengan kebun, sawah, dan perkebunan pilihan untuk menghadirkan
              pengalaman edukatif, menyenangkan, dan berkesan.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Dengan sistem booking online yang mudah, Anda dapat merencanakan
              perjalanan agrowisata bersama keluarga dan teman tanpa ribet.
            </p>

          </div>

        </div>
      </div>
    </section>

      {/* Destinations preview */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4">Destinasi Populer</h2>
          <p className="text-muted-foreground text-center mb-12 max-w-lg mx-auto">Destinasi favorit yang paling banyak dikunjungi oleh wisatawan</p>
          <div className="grid md:grid-cols-3 gap-6">
            {destinations.map((d) => (
              <div key={d.name} className="group rounded-xl overflow-hidden bg-card shadow-sm hover:shadow-lg transition-all">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold mb-1">{d.name}</h3>
                  <p className="text-muted-foreground text-sm flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {d.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/destinations">
              <Button size="lg">Lihat Semua Destinasi</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4">
            Lokasi Kami
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-lg mx-auto">
            Temukan lokasi pusat informasi AgroWisata melalui Google Maps
          </p>

          <div className="rounded-xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3949.3420831157066!2d113.717865!3d-8.167993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd695c2c6f3e6f1%3A0x3f2e1b4b1a6b2c5!2sUniversitas%20Jember!5e0!3m2!1sid!2sid!4v1700000000000"
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi AgroWisata"
              className="w-full"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            
            {/* About */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="h-6 w-6" />
                <span className="font-display text-xl font-bold">AgroWisata</span>
              </div>
              <p className="text-sm text-primary-foreground/70 leading-relaxed">
                AgroWisata adalah platform wisata pertanian modern yang 
                menghubungkan pengunjung dengan destinasi edukatif dan 
                pengalaman alam terbaik.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                <li><Link to="/destinations" className="hover:text-white transition">Destinasi</Link></li>
                <li><Link to="/login" className="hover:text-white transition">Masuk</Link></li>
                <li><Link to="/register" className="hover:text-white transition">Daftar</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-semibold mb-4">Layanan</h3>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                <li>Booking Online</li>
                <li>Event Edukasi</li>
                <li>Paket Wisata</li>
                <li>Kunjungan Sekolah</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold mb-4">Kontak</h3>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                <li>Email: info@agrowisata.com</li>
                <li>Telp: +62 812-3456-7890</li>
                <li>Jember, Indonesia</li>
              </ul>
            </div>

          </div>

          {/* Divider */}
          <div className="border-t border-primary-foreground/20 mt-12 pt-6 text-center text-sm text-primary-foreground/60">
            © 2026 AgroWisata. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
