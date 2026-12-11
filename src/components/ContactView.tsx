import {
  Clock,
  MapPin,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {
  buildCustomConsultationWhatsAppUrl,
  STORE_NAME,
} from '../utils/formatters';

export function ContactView() {
  const customWaUrl = buildCustomConsultationWhatsAppUrl();
  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=Jepara+Furniture+Showroom+Jawa+Tengah';

  return (
    <section className="space-y-6">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#8C6D59] mb-1">
          Workshop &amp; Layanan Pelanggan
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F2937] [text-wrap:balance]">
          Kontak &amp; Informasi {STORE_NAME}
        </h1>
        <p className="text-sm text-[#6B7280] mt-1.5 leading-relaxed">
          Semua produk dikerjakan langsung oleh pengrajin berpengalaman di
          Jepara dengan standar kayu legal SVLK, pengeringan oven kiln-dry, dan
          pengiriman aman ke seluruh Indonesia.
        </p>
      </div>

      {/* Main Info Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Showroom & Operational Card */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#5C4033]/10 p-5 sm:p-6 space-y-5 shadow-[0_2px_12px_rgba(92,64,51,0.04)]">
          <h2 className="font-serif text-xl font-semibold text-[#5C4033]">
            Workshop &amp; Showroom
          </h2>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#5C4033]/12 text-[#5C4033] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </span>
              <div>
                <p className="font-semibold text-[#1F2937]">
                  Workshop Produksi Jepara
                </p>
                <p className="text-[#6B7280] mt-0.5 leading-relaxed">
                  Jl. Raya Soekarno-Hatta KM 5, Tahunan, Kabupaten Jepara, Jawa
                  Tengah 59427
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#5C4033]/12 text-[#5C4033] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </span>
              <div>
                <p className="font-semibold text-[#1F2937]">
                  Showroom &amp; Konsultasi Jakarta
                </p>
                <p className="text-[#6B7280] mt-0.5 leading-relaxed">
                  Jl. Kemang Selatan VIII No. 28, Cilandak, Jakarta Selatan
                  12730 (Dengan Janji Temu)
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#5C4033]/12 text-[#5C4033] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </span>
              <div>
                <p className="font-semibold text-[#1F2937]">Jam Operasional</p>
                <p className="text-[#6B7280] mt-0.5 tabular-nums">
                  Senin – Sabtu: 08.30 – 17.30 WIB
                </p>
                <p className="text-[#6B7280] tabular-nums">
                  Minggu &amp; Hari Libur: Konsultasi WhatsApp 10.00 – 16.00 WIB
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#5C4033]/10 flex flex-col sm:flex-row gap-2.5">
            <a
              href={customWaUrl}
              rel="noopener noreferrer"
              className="flex-1 min-h-[48px] px-4 rounded-xl bg-[#1E7E4C] hover:bg-[#17643C] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-[18px] h-[18px]" />
              <span>Hubungi WhatsApp</span>
            </a>
            <a
              href={mapsUrl}
              rel="noopener noreferrer"
              className="flex-1 min-h-[48px] px-4 rounded-xl border border-[#5C4033]/20 text-[#5C4033] hover:bg-[#5C4033]/6 text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <MapPin className="w-[18px] h-[18px]" />
              <span>Buka Lokasi di Maps</span>
            </a>
          </div>
        </div>

        {/* Custom Furniture Service Card */}
        <div className="lg:col-span-5 bg-[#5C4033] text-[#FAF9F6] rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-5 shadow-[0_8px_28px_rgba(92,64,51,0.16)]">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8C19A]">
              <Ruler className="w-4 h-4" />
              Layanan Custom Mebel
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold leading-snug">
              Pesan Ukuran &amp; Desain Sesuai Ruangan Anda
            </h2>
            <p className="text-sm text-white/82 leading-relaxed">
              Butuh dimensi khusus untuk hunian, vila, kafe, atau proyek kantor?
              Kirim sketsa atau foto inspirasi Anda—tim kami bantu hitung
              estimasi bahan, pilihan finishing, dan waktu pengerjaan transparan.
            </p>
          </div>

          <div className="space-y-2.5 pt-3 border-t border-white/15 text-xs sm:text-sm text-white/90">
            <p className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#E8C19A] shrink-0" />
              <span>Garansi struktur kayu solid hingga 5 tahun</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-[#E8C19A] shrink-0" />
              <span>Ekspedisi khusus mebel dengan packing kardus &amp; foam</span>
            </p>
          </div>

          <a
            href={buildCustomConsultationWhatsAppUrl('pembuatan mebel custom')}
            rel="noopener noreferrer"
            className="min-h-[48px] px-5 rounded-xl bg-[#C88A55] hover:bg-[#B0723F] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-[18px] h-[18px]" />
            <span>Konsultasi Custom Mebel</span>
          </a>
        </div>
      </div>
    </section>
  );
}
