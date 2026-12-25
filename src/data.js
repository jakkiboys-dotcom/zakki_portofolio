export const profile = {
  name: 'Zakki',
  role: 'Web Developer',
  email: 'halo@zakki.dev',
  location: 'Jakarta, Indonesia',
}

export const projects = [
  {
    id: 'kasa',
    title: 'Kasa',
    category: 'Aplikasi web',
    year: '2025',
    summary:
      'Marketplace barang preloved dengan katalog, filter, dan checkout yang singkat.',
    description:
      'Kasa adalah marketplace preloved yang dibuat agar transaksi terasa ringan. Saya merancang katalog dengan filter yang intuitif, merapikan halaman produk, lalu menyusun ulang checkout menjadi tiga langkah yang jelas. Fokusnya memberi kepercayaan kepada pembeli tanpa membebani penjual.',
    highlights: [
      'Katalog dan pencarian yang cepat dipakai',
      'Alur checkout tiga langkah yang mudah dipahami',
      'Tampilan nyaman di mobile dan desktop',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    visual: 'kasa',
  },
  {
    id: 'pintar',
    title: 'Pintar',
    category: 'Dashboard',
    year: '2025',
    summary:
      'Dashboard manajemen proyek untuk tim kreatif yang butuh satu tempat melihat progres.',
    description:
      'Dashboard untuk tim kreatif yang butuh satu tempat melihat progres proyek. Saya merancang struktur informasinya dulu, lalu membangun tampilan ringkas dengan status tugas, ringkasan singkat, dan filter yang bisa dipakai sehari-hari.',
    highlights: [
      'Ringkasan progres dalam satu layar',
      'Status tugas yang cepat diperbarui',
      'Filter dan pencarian tanpa reload',
    ],
    stack: ['React', 'TypeScript', 'CSS modern'],
    visual: 'pintar',
  },
  {
    id: 'warung-kita',
    title: 'Warung Kita',
    category: 'Landing page',
    year: '2024',
    summary:
      'Landing page dan pesan online untuk warung makan yang lebih mudah ditemukan.',
    description:
      'Landing page untuk warung makan yang ingin lebih mudah ditemukan dan dipesan. Saya menyusun menu, harga, dan tombol pesan secara jelas, dengan perhatian pada kecepatan dan keterbacaan di telepon.',
    highlights: [
      'Menu dan harga yang terbaca jelas',
      'Pesan langsung lewat WhatsApp',
      'Optimal untuk layar mobile',
    ],
    stack: ['React', 'Vite', 'CSS'],
    visual: 'warung',
  },
  {
    id: 'kopi-nusa',
    title: 'Kopi Nusa',
    category: 'Landing page',
    year: '2024',
    summary:
      'Situs pemasaran untuk kopi spesialitas dengan cerita yang hangat dan tampilan berani.',
    description:
      'Situs pemasaran untuk kopi spesialitas dengan cerita yang hangat dan tampilan yang berani. Saya merancang identitas visualnya, menyusun halaman produk, dan memastikan gambar tetap tampil bagus tanpa membuat situs jadi lambat.',
    highlights: [
      'Cerita dan produk tersusun rapi',
      'Kartu produk dengan harga yang jelas',
      'Optimasi gambar dan aset',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    visual: 'kopi',
  },
]

export const filters = ['Semua', 'Aplikasi web', 'Dashboard', 'Landing page']

export const marqueeItems = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'Figma',
  'Vercel',
  'Git',
]

export const services = [
  {
    title: 'Situs & landing page',
    text: 'Konten, struktur, dan tampilan yang komunikatif, plus bagian yang membuat orang tahu apa yang harus dilakukan selanjutnya.',
  },
  {
    title: 'Aplikasi web',
    text: 'Alat kerja atau marketplace dengan fitur yang benar-benar dipakai pengguna sehari-hari, bukan sekadar tampilan.',
  },
  {
    title: 'Perbaikan & optimasi',
    text: 'Situs yang lambat, sulit dirawat, atau tampilannya kurang rapi — saya rapikan dari halaman sampai kodenya.',
  },
]

export const skillGroups = [
  {
    title: 'Front-end',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'HTML & CSS'],
  },
  {
    title: 'Tooling',
    items: ['Git', 'GitHub', 'Figma', 'Vite', 'Framer Motion', 'REST API'],
  },
  {
    title: 'Dasar',
    items: ['Responsive design', 'Aksesibilitas', 'SEO dasar', 'Performance', 'Node.js'],
  },
]