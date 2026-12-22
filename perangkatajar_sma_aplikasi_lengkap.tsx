import React, { useState, useEffect, useMemo } from 'react';
import {
  LayoutDashboard,
  User,
  CalendarDays,
  Table2,
  GitBranch,
  BookOpen,
  FileText,
  HelpCircle,
  ClipboardCheck,
  GraduationCap,
  Settings,
  ShieldCheck,
  Sun,
  Moon,
  Globe,
  Plus,
  Trash2,
  Sparkles,
  Download,
  Printer,
  Copy,
  Check,
  Menu,
  X,
  Search,
  ChevronRight,
  LogOut,
  FileSpreadsheet,
  Save,
  RotateCcw
} from 'lucide-react';

// ============================================================================
// KONFIGURASI APLIKASI (Nama aplikasi mudah diganti di sini)
// ============================================================================
const APP_CONFIG = {
  name: 'PerangkatAjar SMA',
  taglineId: 'Generator Perangkat Pembelajaran Kurikulum Merdeka',
  taglineEn: 'Merdeka Curriculum Teaching Document Generator',
  version: '1.0.0',
  defaultLang: 'id',
};

// ============================================================================
// KAMUS BAHASA (Indonesia & Inggris)
// ============================================================================
const I18N = {
  id: {
    dashboard: 'Dashboard',
    profil: 'Profil Guru',
    kalender: 'Kalender & Minggu Efektif',
    prota: 'Program Tahunan (Prota)',
    promes: 'Program Semester (Promes)',
    atp: 'Alur Tujuan Pembelajaran',
    modulAjar: 'Modul Ajar',
    bahanAjar: 'Bahan Ajar',
    bankSoal: 'Bank Soal',
    asesmen: 'Asesmen',
    daftarNilai: 'Daftar Nilai',
    adminCp: 'Admin Data CP',
    pengaturan: 'Pengaturan',
    logout: 'Keluar',
    welcome: 'Selamat Datang',
    savedDocs: 'Dokumen Tersimpan',
    effectiveWeeks: 'Minggu Efektif',
    totalQuestions: 'Total Bank Soal',
    totalStudents: 'Total Siswa',
    quickShortcuts: 'Pintasan Modul',
    recentDocs: 'Dokumen Terakhir Diedit',
    generateAI: 'Buat Otomatis (AI)',
    printPdf: 'Cetak / PDF',
    exportCsv: 'Unduh Excel (CSV)',
    save: 'Simpan Perubahan',
    saved: 'Tersimpan!',
    add: 'Tambah Baris',
    delete: 'Hapus',
    search: 'Cari...',
    previewTitle: 'Pratinjau Dokumen Resmi',
    lightMode: 'Mode Terang',
    darkMode: 'Mode Gelap',
    language: 'Bahasa',
    schoolHeader: 'PEMERINTAH PROVINSI / DINAS PENDIDIKAN',
    principal: 'Kepala Sekolah',
    teacher: 'Guru Mata Pelajaran',
    nip: 'NIP',
    exampleBadge: 'CONTOH',
    phase: 'Fase',
    subject: 'Mata Pelajaran',
    semester: 'Semester',
    academicYear: 'Tahun Ajaran',
    editMode: 'Edit',
    previewMode: 'Pratinjau',
  },
  en: {
    dashboard: 'Dashboard',
    profil: 'Teacher Profile',
    kalender: 'Academic Calendar',
    prota: 'Annual Program (Prota)',
    promes: 'Semester Program (Promes)',
    atp: 'Learning Objectives Flow',
    modulAjar: 'Teaching Module',
    bahanAjar: 'Teaching Materials',
    bankSoal: 'Question Bank',
    asesmen: 'Assessment',
    daftarNilai: 'Gradebook',
    adminCp: 'Admin CP Data',
    pengaturan: 'Settings',
    logout: 'Sign Out',
    welcome: 'Welcome Back',
    savedDocs: 'Saved Documents',
    effectiveWeeks: 'Effective Weeks',
    totalQuestions: 'Question Bank',
    totalStudents: 'Total Students',
    quickShortcuts: 'Module Shortcuts',
    recentDocs: 'Recently Edited',
    generateAI: 'Auto Generate (AI)',
    printPdf: 'Print / PDF',
    exportCsv: 'Download Excel (CSV)',
    save: 'Save Changes',
    saved: 'Saved!',
    add: 'Add Row',
    delete: 'Delete',
    search: 'Search...',
    previewTitle: 'Official Document Preview',
    lightMode: 'Light Mode',
    darkMode: 'Dark Mode',
    language: 'Language',
    schoolHeader: 'PROVINCIAL GOVERNMENT / EDUCATION OFFICE',
    principal: 'Principal',
    teacher: 'Subject Teacher',
    nip: 'NIP',
    exampleBadge: 'SAMPLE',
    phase: 'Phase',
    subject: 'Subject',
    semester: 'Semester',
    academicYear: 'Academic Year',
    editMode: 'Edit',
    previewMode: 'Preview',
  },
};

// ============================================================================
// DATA AWAL (CONTOH)
// ============================================================================
const INITIAL_PROFILE = {
  fullName: 'Budi Santoso, S.Pd., M.Pd.',
  nip: '19870512 201201 1 004',
  schoolName: 'SMA Negeri 1 Ambon',
  city: 'Ambon',
  principalName: 'Drs. Hendra Wijaya, M.Si.',
  principalNip: '19690820 199512 1 002',
  subject: 'Matematika',
  phaseClass: 'Fase E / Kelas X',
  academicYear: '2025/2026',
};

const INITIAL_CP_LIST = [
  {
    id: 'cp-1',
    code: 'MAT-E-01',
    subject: 'Matematika',
    phase: 'E',
    element: 'Bilangan',
    text: '[CONTOH] Peserta didik dapat menggeneralisasi sifat-sifat bilangan berpangkat (termasuk bilangan pangkat pecahan) serta menerapkannya dalam penyelesaian masalah.',
    source: 'contoh',
  },
  {
    id: 'cp-2',
    code: 'MAT-F-01',
    subject: 'Matematika',
    phase: 'F',
    element: 'Aljabar dan Fungsi',
    text: '[CONTOH] Peserta didik dapat menentukan fungsi invers, komposisi fungsi, dan transformasi fungsi untuk memodelkan situasi dunia nyata.',
    source: 'contoh',
  },
  {
    id: 'cp-3',
    code: 'IND-E-01',
    subject: 'Bahasa Indonesia',
    phase: 'E',
    element: 'Menyimak',
    text: '[CONTOH] Peserta didik mampu mengevaluasi dan mengkreasi informasi berupa gagasan, pikiran, perasaan, atau pandangan dari berbagai jenis teks yang disimak.',
    source: 'contoh',
  },
  {
    id: 'cp-4',
    code: 'INF-E-01',
    subject: 'Informatika',
    phase: 'E',
    element: 'Berpikir Komputasional',
    text: '[CONTOH] Peserta didik mampu menerapkan strategi algoritmik standar untuk menghasilkan beberapa solusi persoalan dengan data diskrit bervolume tidak kecil.',
    source: 'contoh',
  },
];

const INITIAL_PROTA = [
  { id: 1, semester: 1, element: 'Bilangan', tp: 'Menerapkan sifat-sifat eksponen dan logaritma', jp: 16 },
  { id: 2, semester: 1, element: 'Aljabar & Fungsi', tp: 'Menyelesaikan sistem persamaan linear tiga variabel', jp: 14 },
  { id: 3, semester: 1, element: 'Geometri', tp: 'Menerapkan perbandingan trigonometri pada segitiga siku-siku', jp: 18 },
  { id: 4, semester: 2, element: 'Analisis Data', tp: 'Menyajikan dan menginterpretasi data statistik', jp: 16 },
  { id: 5, semester: 2, element: 'Peluang', tp: 'Menentukan peluang kejadian majemuk dan bersyarat', jp: 14 },
];

const INITIAL_CALENDAR_MONTHS = [
  { month: 'Juli', totalWeeks: 4, nonEffective: 2, note: 'Libur Semester & MPLS' },
  { month: 'Agustus', totalWeeks: 4, nonEffective: 0, note: '' },
  { month: 'September', totalWeeks: 5, nonEffective: 1, note: 'Asesmen Tengah Semester (PTS)' },
  { month: 'Oktober', totalWeeks: 4, nonEffective: 0, note: '' },
  { month: 'November', totalWeeks: 4, nonEffective: 0, note: '' },
  { month: 'Desember', totalWeeks: 5, nonEffective: 3, note: 'PAS, Pengolahan Nilai & Libur' },
];

const INITIAL_QUESTIONS = [
  {
    id: 'q1',
    subject: 'Matematika',
    phase: 'E',
    tp: 'Eksponen',
    level: 'C2',
    type: 'pg',
    text: 'Hasil dari 2^3 × 2^4 adalah ...',
    options: ['2^7', '2^12', '4^7', '4^12'],
    key: 'A (2^7)',
  },
  {
    id: 'q2',
    subject: 'Matematika',
    phase: 'E',
    tp: 'SPLTV',
    level: 'C4',
    type: 'uraian',
    text: 'Sebuah toko menjual 2 buku dan 1 pena seharga Rp15.000. Jika harga 1 buku Rp5.000, tentukan harga 1 pena!',
    options: [],
    key: 'Rp5.000',
  },
];

const INITIAL_STUDENTS = [
  { id: 's1', nis: '25001', name: 'Aulia Rahman', formatif: 85, sumatif: 88, pts: 82, pas: 86 },
  { id: 's2', nis: '25002', name: 'Clara Pattinasarany', formatif: 92, sumatif: 90, pts: 94, pas: 91 },
  { id: 's3', nis: '25003', name: 'Dimas Prasetyo', formatif: 74, sumatif: 76, pts: 70, pas: 75 },
  { id: 's4', nis: '25004', name: 'Fajar Hidayat', formatif: 80, sumatif: 84, pts: 78, pas: 82 },
];

// Helper untuk ekspor CSV (Excel)
function exportToCSV(filename, headers, rows) {
  const csvContent = [
    headers.join(','),
    ...rows.map((r) => r.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(',')),
  ].join('\n');
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// ============================================================================
// KOMPONEN UTAMA
// ============================================================================
export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState(APP_CONFIG.defaultLang);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // State Data Utama
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [cpList, setCpList] = useState(INITIAL_CP_LIST);
  const [prota, setProta] = useState(INITIAL_PROTA);
  const [jpPerWeek, setJpPerWeek] = useState(4);
  const [calendarMonths, setCalendarMonths] = useState(INITIAL_CALENDAR_MONTHS);
  const [questions, setQuestions] = useState(INITIAL_QUESTIONS);
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [weights, setWeights] = useState({ formatif: 30, sumatif: 40, pts: 15, pas: 15 });

  // State Modul Ajar
  const [modulFormat, setModulFormat] = useState('inti'); // 'inti' | 'deep_learning' | 'kustom'
  const [modulData, setModulData] = useState({
    topik: 'Sifat-Sifat Eksponen & Aplikasinya',
    alokasi: '4 JP (2 Pertemuan)',
    model: 'Problem Based Learning (PBL)',
    profilLulusan: 'Bernalar Kritis, Mandiri, Gotong Royong',
    kompetensiAwal: 'Peserta didik memahami operasi perkalian bilangan bulat.',
    pemahamanBermakna: 'Eksponen membantu memodelkan pertumbuhan populasi dan bunga majemuk dalam kehidupan nyata.',
    pertanyaanPemantik: 'Jika selembar kertas dilipat 42 kali, kira-kira setinggi apakah lipatan tersebut?',
    pembuka: 'Salam, doa, apersepsi dengan masalah pelipatan kertas, dan penyampaian tujuan pembelajaran.',
    inti: 'Orientasi masalah, pengorganisasian kelompok, diskusi LKPD sifat eksponen, presentasi hasil, dan konfirmasi guru.',
    penutup: 'Refleksi bersama, kesimpulan, umpan balik, dan informasi pertemuan berikutnya.',
    asesmen: 'Asesmen formatif (observasi & kuis singkat) serta sumatif (soal uraian kontekstual).',
  });

  // State Bahan Ajar
  const [bahanAjar, setBahanAjar] = useState({
    judul: 'Ringkasan Materi & LKPD Eksponen',
    ringkasan: 'Bilangan berpangkat (eksponen) adalah bentuk perkalian berulang suatu bilangan dengan dirinya sendiri sebanyak n kali.\nSifat utama:\n1. a^m × a^n = a^(m+n)\n2. a^m / a^n = a^(m-n)\n3. (a^m)^n = a^(m×n)',
    lkpd: 'Tugas Kelompok:\n1. Lipat kertas menjadi 2 bagian, catat jumlah bidang yang terbentuk.\n2. Lakukan hingga lipatan ke-5 dan buat tabel.\n3. Rumuskan pola umumnya dalam bentuk eksponen!',
    bacaan: 'Referensi: Buku Matematika SMA Kelas X Kemendikdasmen & Artikel Pertumbuhan Eksponensial.',
  });

  // State Asesmen
  const [asesmenList, setAsesmenList] = useState([
    { id: 1, jenis: 'Formatif', tp: 'Menerapkan sifat eksponen', instrumen: 'Lembar Observasi Diskusi & Kuis 5 Soal', kriteria: 'Ketepatan langkah & kerja sama kelompok' },
    { id: 2, jenis: 'Sumatif', tp: 'Menyelesaikan masalah kontekstual eksponen', instrumen: 'Tes Tertulis Uraian (4 Soal)', kriteria: 'Skor minimal KKTP 75' },
  ]);

  const t = I18N[lang];

  // Notifikasi singkat
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  // Perhitungan Kalender & Minggu Efektif
  const calendarStats = useMemo(() => {
    const totalWeeks = calendarMonths.reduce((acc, m) => acc + Number(m.totalWeeks || 0), 0);
    const nonEffective = calendarMonths.reduce((acc, m) => acc + Number(m.nonEffective || 0), 0);
    const effectiveWeeks = Math.max(0, totalWeeks - nonEffective);
    return {
      totalWeeks,
      nonEffective,
      effectiveWeeks,
      totalJp: effectiveWeeks * Number(jpPerWeek || 0),
    };
  }, [calendarMonths, jpPerWeek]);

  // Menu Navigasi
  const menuItems = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'profil', label: t.profil, icon: User },
    { id: 'kalender', label: t.kalender, icon: CalendarDays },
    { id: 'prota', label: t.prota, icon: Table2 },
    { id: 'promes', label: t.promes, icon: CalendarDays },
    { id: 'atp', label: t.atp, icon: GitBranch },
    { id: 'modul-ajar', label: t.modulAjar, icon: BookOpen },
    { id: 'bahan-ajar', label: t.bahanAjar, icon: FileText },
    { id: 'bank-soal', label: t.bankSoal, icon: HelpCircle },
    { id: 'asesmen', label: t.asesmen, icon: ClipboardCheck },
    { id: 'daftar-nilai', label: t.daftarNilai, icon: GraduationCap },
    { id: 'admin-cp', label: t.adminCp, icon: ShieldCheck },
    { id: 'pengaturan', label: t.pengaturan, icon: Settings },
  ];

  // Gaya Gradasi Latar & Kartu Glassmorphism
  const bgStyle = darkMode
    ? 'linear-gradient(135deg, #0F1B33 0%, #2A1B3D 50%, #4A1E3F 100%)'
    : 'linear-gradient(135deg, #BFE3FF 0%, #E3D4FF 50%, #FFC7DC 100%)';

  const glassCard = darkMode
    ? 'bg-slate-900/55 backdrop-blur-xl border border-white/15 text-slate-100 shadow-xl'
    : 'bg-white/65 backdrop-blur-xl border border-white/70 text-slate-800 shadow-lg shadow-blue-900/5';

  const primaryBtn =
    'bg-gradient-to-r from-[#5BB5F0] to-[#FF7BAC] hover:opacity-95 text-white font-medium shadow-md transition-all active:scale-95';

  const inputClass = darkMode
    ? 'w-full rounded-xl bg-slate-800/70 border border-white/15 px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#5BB5F0]'
    : 'w-full rounded-xl bg-white/80 border border-slate-200 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#5BB5F0]';

  // Komponen Kop Sekolah & Tanda Tangan Otomatis
  const DocumentHeader = ({ title, subtitle }) => (
    <div className="border-b-2 border-slate-700/60 pb-3 mb-4 text-center print:text-black">
      <p className="text-xs font-semibold tracking-wider uppercase opacity-75">{t.schoolHeader}</p>
      <h3 className="text-lg font-bold uppercase tracking-wide">{profile.schoolName}</h3>
      <p className="text-xs opacity-75">{profile.city} • {profile.subject} • {profile.phaseClass} • TA {profile.academicYear}</p>
      <div className="mt-3 pt-2 border-t border-slate-400/40">
        <h4 className="text-base font-bold uppercase">{title}</h4>
        {subtitle && <p className="text-xs opacity-80">{subtitle}</p>}
      </div>
    </div>
  );

  const DocumentSignature = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8 pt-4 text-xs sm:text-sm">
      <div className="text-center">
        <p>Mengetahui,</p>
        <p>{t.principal}</p>
        <div className="h-14" />
        <p className="font-bold underline">{profile.principalName}</p>
        <p className="opacity-75">{t.nip}. {profile.principalNip || '-'}</p>
      </div>
      <div className="text-center">
        <p>{profile.city}, {new Date().toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
        <p>{t.teacher}</p>
        <div className="h-14" />
        <p className="font-bold underline">{profile.fullName}</p>
        <p className="opacity-75">{t.nip}. {profile.nip || '-'}</p>
      </div>
    </div>
  );

  // Fungsi Generator AI Simulasi (di produksi terhubung ke /api/ai/generate dengan Gemini API)
  const handleGenerateModulAI = () => {
    setModulData((prev) => ({
      ...prev,
      pemahamanBermakna:
        modulFormat === 'deep_learning'
          ? '[Deep Learning - Meaningful] Siswa tidak hanya menghafal rumus eksponen, tetapi mengalami langsung pemodelan pertumbuhan eksponensial melalui eksplorasi data nyata.'
          : 'Memahami konsep eksponen memudahkan penyelesaian masalah pertumbuhan, peluruhan, dan notasi ilmiah secara efisien.',
      pertanyaanPemantik:
        modulFormat === 'deep_learning'
          ? 'Bagaimana cara memprediksi jumlah pengguna media sosial 5 tahun mendatang jika pertumbuhannya berlipat ganda setiap tahun?'
          : 'Mengapa ilmuwan menggunakan notasi pangkat untuk menuliskan jarak bumi ke matahari?',
      inti:
        modulFormat === 'deep_learning'
          ? '1. Mindful: Siswa melakukan eksperimen pelipatan kertas & mencatat pola.\n2. Meaningful: Diskusi kelompok menghubungkan pola ke masalah bunga majemuk.\n3. Joyful: Tantangan gamifikasi kartu pasangan sifat eksponen & presentasi interaktif.'
          : '1. Orientasi masalah kontekstual.\n2. Diskusi kelompok mengerjakan LKPD.\n3. Presentasi dan umpan balik sejawat.\n4. Penguatan konsep oleh guru.',
    }));
    showToast('Konten Modul Ajar berhasil disusun otomatis!');
  };

  // ==========================================================================
  // RENDER KONTEN TIAP HALAMAN
  // ==========================================================================
  const renderContent = () => {
    switch (activeMenu) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className={`rounded-3xl p-6 ${glassCard} flex flex-col md:flex-row md:items-center justify-between gap-4`}>
              <div>
                <p className="text-sm opacity-75">{t.welcome},</p>
                <h1 className="text-2xl sm:text-3xl font-bold mt-1">{profile.fullName}</h1>
                <p className="text-sm opacity-80 mt-1">
                  {profile.schoolName} • {profile.subject} ({profile.phaseClass})
                </p>
              </div>
              <button
                onClick={() => setActiveMenu('modul-ajar')}
                className={`px-5 py-3 rounded-2xl flex items-center gap-2 self-start ${primaryBtn}`}
              >
                <Sparkles className="w-4 h-4" />
                Buat Modul Ajar
              </button>
            </div>

            {/* Statistik Ringkas */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: t.savedDocs, val: prota.length + asesmenList.length + 2, icon: FileText, color: 'text-sky-500' },
                { label: t.effectiveWeeks, val: `${calendarStats.effectiveWeeks} mgg`, icon: CalendarDays, color: 'text-purple-500' },
                { label: t.totalQuestions, val: questions.length, icon: HelpCircle, color: 'text-pink-500' },
                { label: t.totalStudents, val: students.length, icon: GraduationCap, color: 'text-emerald-500' },
              ].map((stat, i) => (
                <div key={i} className={`rounded-2xl p-4 sm:p-5 ${glassCard}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm opacity-75">{stat.label}</span>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold mt-2">{stat.val}</p>
                </div>
              ))}
            </div>

            {/* Pintasan Modul */}
            <div className={`rounded-3xl p-6 ${glassCard}`}>
              <h2 className="text-lg font-bold mb-4">{t.quickShortcuts}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {menuItems.filter((m) => !['dashboard', 'pengaturan'].includes(m.id)).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveMenu(item.id)}
                    className={`p-4 rounded-2xl text-left transition-all hover:scale-[1.02] flex flex-col gap-2 ${
                      darkMode ? 'bg-white/5 hover:bg-white/10' : 'bg-white/60 hover:bg-white/90'
                    } border border-white/30`}
                  >
                    <item.icon className="w-5 h-5 text-[#5BB5F0]" />
                    <span className="text-sm font-semibold">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 'profil':
        return (
          <div className={`rounded-3xl p-6 ${glassCard} max-w-3xl`}>
            <h2 className="text-xl font-bold mb-1">{t.profil}</h2>
            <p className="text-sm opacity-75 mb-5">
              Data ini otomatis masuk ke kop sekolah dan blok tanda tangan seluruh dokumen ekspor.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { key: 'fullName', label: 'Nama Lengkap Guru' },
                { key: 'nip', label: 'NIP (Opsional)' },
                { key: 'schoolName', label: 'Nama Sekolah' },
                { key: 'city', label: 'Kota / Kabupaten' },
                { key: 'principalName', label: 'Nama Kepala Sekolah' },
                { key: 'principalNip', label: 'NIP Kepala Sekolah' },
                { key: 'subject', label: 'Mata Pelajaran' },
                { key: 'phaseClass', label: 'Fase / Kelas' },
                { key: 'academicYear', label: 'Tahun Ajaran' },
              ].map((field) => (
                <div key={field.key}>
                  <label className="block text-xs font-medium mb-1 opacity-80">{field.label}</label>
                  <input
                    type="text"
                    value={profile[field.key]}
                    onChange={(e) => setProfile({ ...profile, [field.key]: e.target.value })}
                    className={inputClass}
                  />
                </div>
              ))}
            </div>
            <button onClick={() => showToast(t.saved)} className={`mt-6 px-5 py-2.5 rounded-xl flex items-center gap-2 ${primaryBtn}`}>
              <Save className="w-4 h-4" />
              {t.save}
            </button>
          </div>
        );

      case 'kalender':
        return (
          <div className="space-y-5">
            <div className={`rounded-3xl p-6 ${glassCard}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                <div>
                  <h2 className="text-xl font-bold">{t.kalender}</h2>
                  <p className="text-sm opacity-75">Terhubung otomatis dengan perhitungan Promes.</p>
                </div>
                <div className="flex items-center gap-3">
                  <label className="text-xs font-medium">JP per Minggu:</label>
                  <input
                    type="number"
                    min="1"
                    max="12"
                    value={jpPerWeek}
                    onChange={(e) => setJpPerWeek(Number(e.target.value))}
                    className={`${inputClass} w-20 text-center font-bold`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-5">
                <div className="rounded-2xl p-4 bg-sky-500/15 border border-sky-400/30 text-center">
                  <p className="text-xs opacity-80">Total Minggu</p>
                  <p className="text-2xl font-bold">{calendarStats.totalWeeks}</p>
                </div>
                <div className="rounded-2xl p-4 bg-pink-500/15 border border-pink-400/30 text-center">
                  <p className="text-xs opacity-80">Tidak Efektif</p>
                  <p className="text-2xl font-bold">{calendarStats.nonEffective}</p>
                </div>
                <div className="rounded-2xl p-4 bg-emerald-500/15 border border-emerald-400/30 text-center">
                  <p className="text-xs opacity-80">Efektif / Total JP</p>
                  <p className="text-2xl font-bold">{calendarStats.effectiveWeeks} / {calendarStats.totalJp} JP</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse min-w-[600px]">
                  <thead>
                    <tr className="border-b border-slate-400/30 text-left">
                      <th className="py-2 px-3">Bulan</th>
                      <th className="py-2 px-3 text-center">Jml Minggu</th>
                      <th className="py-2 px-3 text-center">Tidak Efektif</th>
                      <th className="py-2 px-3 text-center">Efektif</th>
                      <th className="py-2 px-3">Keterangan (Libur / PTS / PAS)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {calendarMonths.map((m, idx) => (
                      <tr key={m.month} className="border-b border-slate-400/15">
                        <td className="py-2 px-3 font-medium">{m.month}</td>
                        <td className="py-2 px-3 text-center">
                          <input
                            type="number"
                            value={m.totalWeeks}
                            onChange={(e) => {
                              const copy = [...calendarMonths];
                              copy[idx].totalWeeks = Number(e.target.value);
                              setCalendarMonths(copy);
                            }}
                            className={`${inputClass} w-16 text-center mx-auto`}
                          />
                        </td>
                        <td className="py-2 px-3 text-center">
                          <input
                            type="number"
                            value={m.nonEffective}
                            onChange={(e) => {
                              const copy = [...calendarMonths];
                              copy[idx].nonEffective = Number(e.target.value);
                              setCalendarMonths(copy);
                            }}
                            className={`${inputClass} w-16 text-center mx-auto`}
                          />
                        </td>
                        <td className="py-2 px-3 text-center font-bold text-emerald-600 dark:text-emerald-400">
                          {Math.max(0, m.totalWeeks - m.nonEffective)}
                        </td>
                        <td className="py-2 px-3">
                          <input
                            type="text"
                            value={m.note}
                            onChange={(e) => {
                              const copy = [...calendarMonths];
                              copy[idx].note = e.target.value;
                              setCalendarMonths(copy);
                            }}
                            className={inputClass}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'prota':
        return (
          <div className={`rounded-3xl p-6 ${glassCard}`}>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h2 className="text-xl font-bold">{t.prota}</h2>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() =>
                    setProta([
                      ...prota,
                      { id: Date.now(), semester: 1, element: 'Elemen Baru', tp: 'Tujuan pembelajaran baru', jp: 8 },
                    ])
                  }
                  className={`px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 ${primaryBtn}`}
                >
                  <Plus className="w-4 h-4" /> {t.add}
                </button>
                <button
                  onClick={() =>
                    exportToCSV(
                      'Prota_PerangkatAjar.csv',
                      ['Semester', 'Elemen', 'Tujuan Pembelajaran', 'Alokasi JP'],
                      prota.map((p) => [p.semester, p.element, p.tp, p.jp])
                    )
                  }
                  className="px-3 py-2 rounded-xl text-xs bg-emerald-500 text-white flex items-center gap-1.5"
                >
                  <FileSpreadsheet className="w-4 h-4" /> {t.exportCsv}
                </button>
                <button onClick={() => window.print()} className="px-3 py-2 rounded-xl text-xs bg-slate-700 text-white flex items-center gap-1.5">
                  <Printer className="w-4 h-4" /> {t.printPdf}
                </button>
              </div>
            </div>

            <DocumentHeader title="PROGRAM TAHUNAN (PROTA)" />

            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-slate-400/30 text-left">
                    <th className="py-2 px-2 w-20">Semester</th>
                    <th className="py-2 px-2 w-40">Elemen / Materi</th>
                    <th className="py-2 px-2">Tujuan Pembelajaran (TP)</th>
                    <th className="py-2 px-2 w-20 text-center">JP</th>
                    <th className="py-2 px-2 w-12"></th>
                  </tr>
                </thead>
                <tbody>
                  {prota.map((row, idx) => (
                    <tr key={row.id} className="border-b border-slate-400/15">
                      <td className="py-2 px-2">
                        <select
                          value={row.semester}
                          onChange={(e) => {
                            const copy = [...prota];
                            copy[idx].semester = Number(e.target.value);
                            setProta(copy);
                          }}
                          className={inputClass}
                        >
                          <option value={1}>1</option>
                          <option value={2}>2</option>
                        </select>
                      </td>
                      <td className="py-2 px-2">
                        <input
                          value={row.element}
                          onChange={(e) => {
                            const copy = [...prota];
                            copy[idx].element = e.target.value;
                            setProta(copy);
                          }}
                          className={inputClass}
                        />
                      </td>
                      <td className="py-2 px-2">
                        <input
                          value={row.tp}
                          onChange={(e) => {
                            const copy = [...prota];
                            copy[idx].tp = e.target.value;
                            setProta(copy);
                          }}
                          className={inputClass}
                        />
                      </td>
                      <td className="py-2 px-2">
                        <input
                          type="number"
                          value={row.jp}
                          onChange={(e) => {
                            const copy = [...prota];
                            copy[idx].jp = Number(e.target.value);
                            setProta(copy);
                          }}
                          className={`${inputClass} text-center`}
                        />
                      </td>
                      <td className="py-2 px-2 text-center">
                        <button
                          onClick={() => setProta(prota.filter((p) => p.id !== row.id))}
                          className="text-rose-500 hover:bg-rose-500/10 p-1.5 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="font-bold border-t-2 border-slate-400/40">
                    <td colSpan={3} className="py-3 px-2 text-right">Total Alokasi Waktu Tahunan:</td>
                    <td className="py-3 px-2 text-center">{prota.reduce((a, b) => a + Number(b.jp || 0), 0)} JP</td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <DocumentSignature />
          </div>
        );

      case 'promes':
        return (
          <div className={`rounded-3xl p-6 ${glassCard}`}>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-xl font-bold">{t.promes}</h2>
                <p className="text-xs opacity-75">
                  Otomatis merujuk Kalender Pendidikan ({calendarStats.effectiveWeeks} minggu efektif × {jpPerWeek} JP = {calendarStats.totalJp} JP)
                </p>
              </div>
              <button onClick={() => window.print()} className="px-3 py-2 rounded-xl text-xs bg-slate-700 text-white flex items-center gap-1.5">
                <Printer className="w-4 h-4" /> {t.printPdf}
              </button>
            </div>
            <DocumentHeader title="PROGRAM SEMESTER (PROMES) - SEMESTER 1" />
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-slate-400/30">
                    <th className="py-2 px-2 text-left">Tujuan Pembelajaran (TP)</th>
                    <th className="py-2 px-2 text-center w-14">JP</th>
                    {calendarMonths.map((m) => (
                      <th key={m.month} className="py-2 px-2 text-center border-l border-slate-400/20">
                        {m.month} ({Math.max(0, m.totalWeeks - m.nonEffective)} mgg)
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {prota.filter((p) => p.semester === 1).map((row, idx) => (
                    <tr key={row.id} className="border-b border-slate-400/15">
                      <td className="py-2.5 px-2 font-medium">{row.tp}</td>
                      <td className="py-2.5 px-2 text-center font-bold">{row.jp}</td>
                      {calendarMonths.map((m, mIdx) => {
                        const isAssigned = (idx === 0 && mIdx <= 1) || (idx === 1 && (mIdx === 2 || mIdx === 3)) || (idx === 2 && mIdx >= 4);
                        return (
                          <td key={m.month} className="py-2 px-2 text-center border-l border-slate-400/20">
                            {isAssigned ? (
                              <span className="inline-block px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-700 dark:text-sky-300 font-semibold">
                                {Math.ceil(row.jp / 2)} JP
                              </span>
                            ) : (
                              <span className="opacity-25">-</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <DocumentSignature />
          </div>
        );

      case 'atp':
        return (
          <div className={`rounded-3xl p-6 ${glassCard}`}>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="text-xl font-bold">{t.atp}</h2>
              <button onClick={() => window.print()} className="px-3 py-2 rounded-xl text-xs bg-slate-700 text-white flex items-center gap-1.5">
                <Printer className="w-4 h-4" /> {t.printPdf}
              </button>
            </div>
            <DocumentHeader title="PEMETAAN ALUR TUJUAN PEMBELAJARAN (ATP)" />
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-slate-400/30 text-left">
                    <th className="py-2 px-3">Kode</th>
                    <th className="py-2 px-3">Elemen</th>
                    <th className="py-2 px-3">Capaian Pembelajaran (CP)</th>
                    <th className="py-2 px-3">Status Sumber</th>
                  </tr>
                </thead>
                <tbody>
                  {cpList.map((cp) => (
                    <tr key={cp.id} className="border-b border-slate-400/15">
                      <td className="py-3 px-3 font-mono text-xs font-bold">{cp.code}</td>
                      <td className="py-3 px-3 font-medium">{cp.element}</td>
                      <td className="py-3 px-3 text-xs leading-relaxed">{cp.text}</td>
                      <td className="py-3 px-3">
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/20 text-amber-700 dark:text-amber-300 uppercase">
                          {cp.source}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <DocumentSignature />
          </div>
        );

      case 'modul-ajar':
        return (
          <div className="space-y-5">
            <div className={`rounded-3xl p-6 ${glassCard}`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <h2 className="text-xl font-bold">{t.modulAjar}</h2>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {[
                      { id: 'inti', label: 'Komponen Inti' },
                      { id: 'deep_learning', label: 'Pembelajaran Mendalam (Deep Learning)' },
                      { id: 'kustom', label: 'Template Kustom' },
                    ].map((fmt) => (
                      <button
                        key={fmt.id}
                        onClick={() => setModulFormat(fmt.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                          modulFormat === fmt.id
                            ? 'bg-[#5BB5F0] text-white border-transparent'
                            : 'border-slate-400/30 opacity-80 hover:opacity-100'
                        }`}
                      >
                        {fmt.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={handleGenerateModulAI} className={`px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 ${primaryBtn}`}>
                    <Sparkles className="w-4 h-4" /> {t.generateAI}
                  </button>
                  <button onClick={() => window.print()} className="px-3 py-2 rounded-xl text-xs bg-slate-700 text-white flex items-center gap-1.5">
                    <Printer className="w-4 h-4" /> {t.printPdf}
                  </button>
                </div>
              </div>

              <DocumentHeader title={`MODUL AJAR (${modulFormat === 'deep_learning' ? 'DEEP LEARNING' : modulFormat.toUpperCase()})`} subtitle={modulData.topik} />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { key: 'topik', label: 'Topik / Materi Pokok' },
                  { key: 'alokasi', label: 'Alokasi Waktu' },
                  { key: 'model', label: 'Model Pembelajaran' },
                  { key: 'profilLulusan', label: 'Dimensi Profil Lulusan / Pancasila' },
                  { key: 'kompetensiAwal', label: 'Kompetensi Awal' },
                  { key: 'pemahamanBermakna', label: 'Pemahaman Bermakna' },
                  { key: 'pertanyaanPemantik', label: 'Pertanyaan Pemantik' },
                  { key: 'pembuka', label: 'Kegiatan Pendahuluan' },
                  { key: 'inti', label: 'Kegiatan Inti' },
                  { key: 'penutup', label: 'Kegiatan Penutup & Refleksi' },
                  { key: 'asesmen', label: 'Rancangan Asesmen' },
                ].map((f) => (
                  <div key={f.key} className={f.key === 'inti' || f.key === 'asesmen' ? 'md:col-span-2' : ''}>
                    <label className="block text-xs font-semibold mb-1 opacity-80">{f.label}</label>
                    <textarea
                      rows={f.key === 'inti' ? 4 : 2}
                      value={modulData[f.key]}
                      onChange={(e) => setModulData({ ...modulData, [f.key]: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>
              <DocumentSignature />
            </div>
          </div>
        );

      case 'bahan-ajar':
        return (
          <div className={`rounded-3xl p-6 ${glassCard}`}>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="text-xl font-bold">{t.bahanAjar}</h2>
              <button onClick={() => window.print()} className="px-3 py-2 rounded-xl text-xs bg-slate-700 text-white flex items-center gap-1.5">
                <Printer className="w-4 h-4" /> {t.printPdf}
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Judul Bahan Ajar</label>
                <input value={bahanAjar.judul} onChange={(e) => setBahanAjar({ ...bahanAjar, judul: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Ringkasan Materi</label>
                <textarea rows={5} value={bahanAjar.ringkasan} onChange={(e) => setBahanAjar({ ...bahanAjar, ringkasan: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">LKPD (Lembar Kerja Peserta Didik)</label>
                <textarea rows={4} value={bahanAjar.lkpd} onChange={(e) => setBahanAjar({ ...bahanAjar, lkpd: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Bahan Bacaan / Referensi</label>
                <input value={bahanAjar.bacaan} onChange={(e) => setBahanAjar({ ...bahanAjar, bacaan: e.target.value })} className={inputClass} />
              </div>
            </div>
          </div>
        );

      case 'bank-soal':
        return (
          <div className={`rounded-3xl p-6 ${glassCard}`}>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h2 className="text-xl font-bold">{t.bankSoal}</h2>
              <button
                onClick={() =>
                  setQuestions([
                    ...questions,
                    {
                      id: `q-${Date.now()}`,
                      subject: profile.subject,
                      phase: 'E',
                      tp: 'Umum',
                      level: 'C3',
                      type: 'pg',
                      text: 'Tulis pertanyaan baru di sini...',
                      options: ['Opsi A', 'Opsi B', 'Opsi C', 'Opsi D'],
                      key: 'A',
                    },
                  ])
                }
                className={`px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 ${primaryBtn}`}
              >
                <Plus className="w-4 h-4" /> Tambah Soal
              </button>
            </div>
            <div className="space-y-4">
              {questions.map((q, idx) => (
                <div key={q.id} className="p-4 rounded-2xl bg-white/40 dark:bg-slate-800/50 border border-white/30">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex gap-2">
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-sky-500/20 text-sky-700 dark:text-sky-300 uppercase">{q.type}</span>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-purple-500/20 text-purple-700 dark:text-purple-300">{q.level}</span>
                    </div>
                    <button onClick={() => setQuestions(questions.filter((item) => item.id !== q.id))} className="text-rose-500">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={q.text}
                    onChange={(e) => {
                      const copy = [...questions];
                      copy[idx].text = e.target.value;
                      setQuestions(copy);
                    }}
                    className={inputClass}
                  />
                  <div className="mt-2 flex items-center gap-2 text-xs">
                    <span className="font-semibold">Kunci Jawaban:</span>
                    <input
                      value={q.key}
                      onChange={(e) => {
                        const copy = [...questions];
                        copy[idx].key = e.target.value;
                        setQuestions(copy);
                      }}
                      className={`${inputClass} py-1 max-w-xs`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'asesmen':
        return (
          <div className={`rounded-3xl p-6 ${glassCard}`}>
            <h2 className="text-xl font-bold mb-4">{t.asesmen}</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-slate-400/30 text-left">
                    <th className="py-2 px-3">Jenis</th>
                    <th className="py-2 px-3">Tujuan Pembelajaran</th>
                    <th className="py-2 px-3">Instrumen</th>
                    <th className="py-2 px-3">Kriteria / Rubrik</th>
                  </tr>
                </thead>
                <tbody>
                  {asesmenList.map((a) => (
                    <tr key={a.id} className="border-b border-slate-400/15">
                      <td className="py-3 px-3 font-semibold">{a.jenis}</td>
                      <td className="py-3 px-3">{a.tp}</td>
                      <td className="py-3 px-3">{a.instrumen}</td>
                      <td className="py-3 px-3">{a.kriteria}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'daftar-nilai':
        return (
          <div className={`rounded-3xl p-6 ${glassCard}`}>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-xl font-bold">{t.daftarNilai}</h2>
                <p className="text-xs opacity-75">
                  Bobot: Formatif {weights.formatif}% • Sumatif {weights.sumatif}% • PTS {weights.pts}% • PAS {weights.pas}%
                </p>
              </div>
              <button
                onClick={() =>
                  exportToCSV(
                    'Daftar_Nilai_SMA.csv',
                    ['NIS', 'Nama Siswa', 'Formatif', 'Sumatif', 'PTS', 'PAS', 'Nilai Akhir'],
                    students.map((s) => {
                      const na = ((s.formatif * weights.formatif + s.sumatif * weights.sumatif + s.pts * weights.pts + s.pas * weights.pas) / 100).toFixed(1);
                      return [s.nis, s.name, s.formatif, s.sumatif, s.pts, s.pas, na];
                    })
                  )
                }
                className="px-3 py-2 rounded-xl text-xs bg-emerald-500 text-white flex items-center gap-1.5"
              >
                <FileSpreadsheet className="w-4 h-4" /> {t.exportCsv}
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse min-w-[650px]">
                <thead>
                  <tr className="border-b border-slate-400/30 text-left">
                    <th className="py-2 px-2">NIS</th>
                    <th className="py-2 px-2">Nama Siswa</th>
                    <th className="py-2 px-2 text-center">Formatif</th>
                    <th className="py-2 px-2 text-center">Sumatif</th>
                    <th className="py-2 px-2 text-center">PTS</th>
                    <th className="py-2 px-2 text-center">PAS</th>
                    <th className="py-2 px-2 text-center">Nilai Akhir</th>
                    <th className="py-2 px-2 text-center">Status TP</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s, idx) => {
                    const na = (
                      (s.formatif * weights.formatif +
                        s.sumatif * weights.sumatif +
                        s.pts * weights.pts +
                        s.pas * weights.pas) /
                      100
                    ).toFixed(1);
                    const tuntas = Number(na) >= 75;
                    return (
                      <tr key={s.id} className="border-b border-slate-400/15">
                        <td className="py-2 px-2 font-mono text-xs">{s.nis}</td>
                        <td className="py-2 px-2 font-medium">{s.name}</td>
                        {['formatif', 'sumatif', 'pts', 'pas'].map((k) => (
                          <td key={k} className="py-2 px-2 text-center">
                            <input
                              type="number"
                              value={s[k]}
                              onChange={(e) => {
                                const copy = [...students];
                                copy[idx][k] = Number(e.target.value);
                                setStudents(copy);
                              }}
                              className={`${inputClass} w-16 text-center mx-auto`}
                            />
                          </td>
                        ))}
                        <td className="py-2 px-2 text-center font-bold">{na}</td>
                        <td className="py-2 px-2 text-center">
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                              tuntas ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' : 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
                            }`}
                          >
                            {tuntas ? 'Tercapai' : 'Remedial'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'admin-cp':
        return (
          <div className={`rounded-3xl p-6 ${glassCard}`}>
            <h2 className="text-xl font-bold mb-1">{t.adminCp}</h2>
            <p className="text-sm opacity-75 mb-4">
              Semua data awal diberi penanda <strong>contoh</strong>. Admin dapat memperbarui atau mengimpor CP resmi dari Kemendikdasmen/BSKAP.
            </p>
            <div className="space-y-3">
              {cpList.map((cp) => (
                <div key={cp.id} className="p-4 rounded-2xl bg-white/40 dark:bg-slate-800/50 border border-white/30">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm">{cp.code} — {cp.subject} (Fase {cp.phase})</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300 uppercase font-semibold">
                      {cp.source}
                    </span>
                  </div>
                  <p className="text-xs opacity-90">{cp.text}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'pengaturan':
        return (
          <div className={`rounded-3xl p-6 ${glassCard} max-w-xl space-y-5`}>
            <h2 className="text-xl font-bold">{t.pengaturan}</h2>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-sm">{t.language}</p>
                <p className="text-xs opacity-75">Indonesia / English</p>
              </div>
              <button
                onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
                className={`px-4 py-2 rounded-xl text-sm flex items-center gap-2 ${primaryBtn}`}
              >
                <Globe className="w-4 h-4" />
                {lang === 'id' ? 'Bahasa Indonesia' : 'English'}
              </button>
            </div>
            <div className="flex items-center justify-between border-t border-slate-400/20 pt-4">
              <div>
                <p className="font-semibold text-sm">{darkMode ? t.darkMode : t.lightMode}</p>
                <p className="text-xs opacity-75">Gradasi biru muda ↔ merah muda</p>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="px-4 py-2 rounded-xl text-sm bg-slate-800 text-white dark:bg-white dark:text-slate-900 flex items-center gap-2"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                {darkMode ? t.lightMode : t.darkMode}
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col lg:flex-row transition-colors duration-300 ${
        darkMode ? 'dark text-slate-100' : 'text-slate-800'
      }`}
      style={{ background: bgStyle, fontFamily: "'Inter', 'Poppins', sans-serif" }}
    >
      {/* SIDEBAR DESKTOP */}
      <aside className={`hidden lg:flex flex-col w-64 shrink-0 p-4 m-4 rounded-3xl ${glassCard} h-[calc(100vh-2rem)] sticky top-4`}>
        <div className="flex items-center gap-2.5 px-2 pb-4 border-b border-slate-400/20">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#5BB5F0] to-[#FF7BAC] flex items-center justify-center text-white font-bold shadow">
            P
          </div>
          <div>
            <h1 className="font-bold text-sm leading-tight">{APP_CONFIG.name}</h1>
            <p className="text-[11px] opacity-70">Kurikulum Merdeka</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 space-y-1">
          {menuItems.map((item) => {
            const active = activeMenu === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#5BB5F0] to-[#FF7BAC] text-white font-semibold shadow-sm'
                    : 'hover:bg-white/25 dark:hover:bg-white/10 opacity-85'
                }`}
              >
                <item.icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="pt-3 border-t border-slate-400/20 flex gap-2">
          <button
            onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
            className="flex-1 py-2 rounded-xl text-xs font-semibold bg-white/30 dark:bg-white/10 hover:bg-white/50 flex items-center justify-center gap-1"
          >
            <Globe className="w-3.5 h-3.5" /> {lang.toUpperCase()}
          </button>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex-1 py-2 rounded-xl text-xs font-semibold bg-white/30 dark:bg-white/10 hover:bg-white/50 flex items-center justify-center gap-1"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            {darkMode ? 'Light' : 'Dark'}
          </button>
        </div>
      </aside>

      {/* HEADER MOBILE */}
      <header className={`lg:hidden flex items-center justify-between p-4 m-3 mb-0 rounded-2xl ${glassCard} sticky top-3 z-40`}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#5BB5F0] to-[#FF7BAC] flex items-center justify-center text-white font-bold">
            P
          </div>
          <span className="font-bold text-sm">{APP_CONFIG.name}</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setLang(lang === 'id' ? 'en' : 'id')} className="p-2 rounded-xl bg-white/30 dark:bg-white/10 text-xs font-bold">
            {lang.toUpperCase()}
          </button>
          <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-xl bg-white/30 dark:bg-white/10">
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 rounded-xl bg-white/30 dark:bg-white/10">
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* DRAWER MENU MOBILE */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/40 backdrop-blur-sm p-4" onClick={() => setMobileMenuOpen(false)}>
          <div className={`w-72 max-h-[85vh] overflow-y-auto rounded-3xl p-4 ${glassCard}`} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-400/20">
              <span className="font-bold">{APP_CONFIG.name}</span>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveMenu(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm ${
                    activeMenu === item.id ? 'bg-gradient-to-r from-[#5BB5F0] to-[#FF7BAC] text-white font-semibold' : ''
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* KONTEN UTAMA */}
      <main className="flex-1 p-4 lg:p-6 overflow-x-hidden pb-20 lg:pb-6">
        {renderContent()}
      </main>

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-2xl bg-slate-900 text-white text-sm font-medium shadow-xl flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-400" />
          {toast}
        </div>
      )}
    </div>
  );
}