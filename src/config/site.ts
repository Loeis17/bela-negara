// Site configuration - centralized editable values
export const SITE = {
  name: 'BELA NEGARA',
  tagline: 'Indonesia. Berawal dari kita.',
  campaignTagline: 'Lima tulisan. Lima perspektif. Satu Indonesia.',
  year: 2026,
  language: 'id',
  editionTitle: 'Memaknai Kembali Indonesia',
  
  // Author - editable by project owner
  author: {
    name: 'Loeis',
    npm: '', // Add NPM here
    program: 'Informatika',
    institution: 'UPN Veteran Jawa Timur',
    instagram: '', // Add Instagram handle here (without @)
  },
  
  // Deployment - production domain configuration
  url: process.env.SITE_URL || 'https://bela-negara.vercel.app', // Override with SITE_URL env var
  
  // Publication dates - configure as needed
  publicationDates: {
    article1: '', // Format: YYYY-MM-DD
    article2: '',
    article3: '',
    article4: '',
    article5: '',
  },
} as const;

export const NAVIGATION = [
  { label: 'Beranda', href: '/' },
  { label: 'Artikel', href: '/artikel/' },
  { label: 'Tentang', href: '/tentang/' },
] as const;

export const BELA_NEGARA_VALUES = [
  { number: 1, value: 'Cinta Tanah Air', slug: 'pangan-dan-pendidikan' },
  { number: 2, value: 'Sadar Berbangsa dan Bernegara', slug: 'belajar-dari-tragedi-1998' },
  { number: 3, value: 'Cinta Tanah Air', slug: 'negeri-yang-perlahan-menjadi-abu' },
  { number: 4, value: 'Cinta Tanah Air', slug: 'atas-nama-konservasi' },
  { number: 5, value: 'Sadar Berbangsa dan Bernegara', slug: 'ketika-kepedulian-menjadi-kemewahan' },
] as const;
