import { CartItem, Product } from '../types/catalog';

export const WHATSAPP_NUMBER = '6281234567890';
export const STORE_NAME = 'Furniture & Mebel';
export const STORE_SUBTITLE = 'Koleksi Kayu Jati & Interior Pilihan';

export function formatRupiah(amount: number): string {
  const formatted = new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 0,
  }).format(amount);
  return `Rp ${formatted}`;
}

export function calculateDiscountPercent(
  price: number,
  originalPrice?: number,
): number | null {
  if (!originalPrice || originalPrice <= price) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function buildSingleProductWhatsAppUrl(
  product: Product,
  finishing: string,
): string {
  const lines = [
    `Halo *${STORE_NAME}*, saya tertarik memesan produk berikut:`,
    '',
    `• *Produk:* ${product.name}`,
    `• *Kategori:* ${product.category}`,
    `• *Warna Finishing:* ${finishing}`,
    `• *Harga:* ${formatRupiah(product.price)}`,
    `• *Status:* ${product.stockStatus}`,
    '',
    'Mohon informasi ketersediaan dan estimasi ongkos kirim ke alamat saya. Terima kasih.',
  ];
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildCartWhatsAppMessage(
  items: CartItem[],
  products: Product[],
  customerName: string,
  customerAddress: string,
  customerNote: string,
): string {
  let grandTotal = 0;
  const itemLines: string[] = [];

  items.forEach((item, index) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) return;
    const subtotal = product.price * item.quantity;
    grandTotal += subtotal;
    itemLines.push(
      `${index + 1}. *${product.name}*\n   Finishing: ${item.finishing}\n   Jumlah: ${item.quantity} × ${formatRupiah(product.price)} = *${formatRupiah(subtotal)}*`,
    );
  });

  const lines = [
    `Halo *${STORE_NAME}*, saya ingin mengajukan pesanan katalog berikut:`,
    '',
    '*Daftar Pesanan:*',
    ...itemLines,
    '',
    `*Estimasi Total:* ${formatRupiah(grandTotal)}`,
    '',
    '*Data Pemesan:*',
    `• Nama: ${customerName.trim() || '(Belum diisi)'}`,
    `• Alamat / Kota: ${customerAddress.trim() || '(Belum diisi)'}`,
  ];

  if (customerNote.trim()) {
    lines.push(`• Catatan: ${customerNote.trim()}`);
  }

  lines.push(
    '',
    'Mohon konfirmasi total akhir beserta estimasi pengiriman. Terima kasih.',
  );

  return lines.join('\n');
}

export function buildCartWhatsAppUrl(
  items: CartItem[],
  products: Product[],
  customerName: string,
  customerAddress: string,
  customerNote: string,
): string {
  const message = buildCartWhatsAppMessage(
    items,
    products,
    customerName,
    customerAddress,
    customerNote,
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildCustomConsultationWhatsAppUrl(topic?: string): string {
  const text = topic
    ? `Halo *${STORE_NAME}*, saya ingin konsultasi terkait ${topic}.`
    : `Halo *${STORE_NAME}*, saya ingin konsultasi pesanan mebel custom (ukuran/warna/desain).`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
