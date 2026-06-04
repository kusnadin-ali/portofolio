# PRD — Personal Website Revamp
**Muhammad Ali Kusnadin — Personal Portfolio**
**Date:** 4 Juni 2026
**Status:** Draft

---

## 1. Latar Belakang

Website portofolio saat ini sudah ada fondasinya (Next.js 15 + HeroUI + Tailwind CSS), namun landing page-nya masih sangat dasar — hanya menampilkan nama dan tombol TypeIt tanpa foto yang valid, tanpa informasi portofolio yang lengkap, dan belum memiliki toggle dark/light theme yang mudah diakses.

Revamp ini bertujuan membangun ulang seluruh landing page dari nol dengan tampilan modern, profesional, dan informatif — sepenuhnya mencerminkan profil Muhammad Ali Kusnadin sebagai **Backend-Focused Software Engineer** dengan 2+ tahun pengalaman.

---

## 2. Tujuan

| # | Tujuan | Ukuran Keberhasilan |
|---|--------|---------------------|
| 1 | Tampilan profesional & modern | Desain bersih, hierarki visual jelas, responsif di semua ukuran layar |
| 2 | Informasi akurat dari CV | Semua section menampilkan data real dari CV (experience, skills) |
| 3 | Dark / Light theme toggle | Tombol switch muncul di navbar, berfungsi di semua section |
| 4 | Foto pribadi ditampilkan | Foto `pas_photo-Photoroom.png` muncul di hero section dengan baik |
| 5 | Navigasi lancar (smooth scroll) | Anchor link ke setiap section berjalan mulus |
| 6 | Performance tinggi | Tidak ada gambar rusak, tidak ada error di console |

---

## 3. Target Pengguna

- **Rekruter / HR Tech** yang mencari profil kandidat backend engineer
- **Tech Lead / Hiring Manager** yang mengevaluasi technical background
- **Kolega / Koneksi profesional** yang ingin tahu lebih tentang profil Ali

---

## 4. Sumber Data (dari CV)

### 4.1 Identitas
| Field | Value |
|-------|-------|
| Nama | Muhammad Ali Kusnadin |
| Lokasi | Bandung, Indonesia |
| Email | kusnadin.ali.12@gmail.com |
| Telepon | +62-896-6816-1113 |
| LinkedIn | linkedin.com/in/kusnadin-ali |

### 4.2 Ringkasan Profil
> "Backend-focused engineer with 2+ years of experience building data-intensive backend systems, batch processing, and API-based integrations. Experienced in handling reporting pipelines, background jobs, message queues, and production issue resolution across enterprise-scale systems."

### 4.3 Pengalaman Kerja
| Periode | Perusahaan | Posisi | Tech Stack |
|---------|-----------|--------|------------|
| Apr 2025 – Apr 2026 | SMBC Indonesia | Backend Software Engineer | Java Spring Boot, Kafka, Angular |
| Jul 2024 – Feb 2025 | Victoria Life Insurance | Backend Software Engineer | NestJS, BullMQ, Angular |
| Jan 2024 – May 2024 | IST - Hibank | Backend Software Engineer | Java Spring Boot, Redis, PostgreSQL |
| Sep 2023 – Des 2023 | IST - CIMB Speedsend | Backend Software Engineer | Java Spring Boot, Spring Batch, ActiveMQ |
| Jul 2022 – Sep 2022 | BKAD Pemkab Bandung | Backend Developer (Project) | Laravel, PostgreSQL |

### 4.4 Skills
**Backend & Data:**
- Java (Spring Boot, Spring Batch)
- NestJS
- Kafka, ActiveMQ, BullMQ
- PostgreSQL, Oracle, MySQL, MongoDB
- Redis
- REST API, Batch Processing, Background Jobs, Scheduler
- Reporting & Data Processing

**Frontend:**
- Angular, React.js, Laravel
- API Consumption

---

## 5. Arsitektur & Struktur Section

Landing page akan terdiri dari **5 section utama** dalam satu halaman (single-page):

```
┌─────────────────────────┐
│      NAVBAR             │  ← Logo + Nav links + Dark/Light Toggle
├─────────────────────────┤
│  HERO / LANDING         │  ← Foto, nama, typing animation, CTA
├─────────────────────────┤
│  ABOUT                  │  ← Ringkasan profil + stats
├─────────────────────────┤
│  EXPERIENCE             │  ← Timeline pengalaman kerja
├─────────────────────────┤
│  SKILLS                 │  ← Badge/card skill per kategori
├─────────────────────────┤
│  CONTACT                │  ← Form kontak + info kontak
├─────────────────────────┤
│  FOOTER                 │  ← Copyright + social links
└─────────────────────────┘
```

---

## 6. Spesifikasi per Section

### 6.1 Navbar
- **Konten:** Logo "AK" atau nama singkat | Links: Home, About, Experience, Skills, Contact
- **Fitur:** Dark/Light theme toggle button (icon matahari/bulan) di kanan
- **Behavior:** Sticky di atas saat scroll, background blur saat di-scroll
- **Responsif:** Hamburger menu di mobile

### 6.2 Hero Section
- **Layout:** Split 60/40 (teks kiri, foto kanan) di desktop; stack vertikal di mobile
- **Konten kiri:**
  - Tag "👋 Available for work" (badge kecil)
  - Heading: "Hi, I'm **Ali Kusnadin**"
  - TypeIt animation: Backend Engineer | Fullstack Engineer | Frontend Developer
  - Paragraf singkat profil dari CV
  - 2 CTA buttons: "View My Work →" (filled) dan "Get in Touch" (outlined)
  - Social icons: LinkedIn, GitHub, Email
- **Konten kanan:**
  - Foto `pas_photo-Photoroom.png` dengan styling modern (rounded, shadow, border accent)
- **Background:** Gradient subtle dari color palette (prussian-blue ke arah accent)
- **Dark mode:** Background gelap, teks terang | **Light mode:** Background putih/abu muda, teks gelap

### 6.3 About Section
- **Layout:** 2 kolom — teks kiri, stats kanan
- **Konten teks:**
  - Heading "About Me"
  - Paragraf dari ringkasan CV
  - Highlight: Backend-focused, enterprise-scale systems
- **Stats cards:**
  - 2+ Years Experience
  - 5 Companies
  - 10+ Technologies
- **Tema:** Menyesuaikan dark/light

### 6.4 Experience Section
- **Layout:** Vertical timeline di kiri, card detail di kanan
- **Setiap card berisi:**
  - Nama perusahaan + logo placeholder
  - Periode (formatted: "Apr 2025 – Apr 2026")
  - Posisi
  - Tech stack sebagai badge
  - 2-3 bullet points highlight (dari CV)
- **Animasi:** Fade-in saat scroll masuk viewport

### 6.5 Skills Section
- **Layout:** Grid card per kategori
- **Kategori:**
  - Backend & Core: Java Spring Boot, Spring Batch, NestJS
  - Message Queue: Kafka, ActiveMQ, BullMQ
  - Database: PostgreSQL, Oracle, MySQL, MongoDB, Redis
  - API & Processing: REST API, Batch Processing, Background Jobs
  - Frontend: Angular, React.js, Laravel
- **Tampilan:** Icon atau emoji + nama teknologi + badge level (familiar / proficient / expert)
- **Animasi:** Stagger animation saat scroll

### 6.6 Contact Section
- **Layout:** 2 kolom — form kiri, info kontak kanan
- **Form:** Nama, Email, Pesan, tombol "Send Message"
- **Info kontak:**
  - 📧 kusnadin.ali.12@gmail.com
  - 📱 +62-896-6816-1113
  - 📍 Bandung, Indonesia
  - 🔗 LinkedIn link

### 6.7 Footer
- Copyright © 2026 Muhammad Ali Kusnadin
- Social links: LinkedIn, GitHub, Email

---

## 7. Desain Sistem

### 7.1 Color Palette

Palette ini menggunakan 4 warna utama dengan karakter kuat dan kontras tinggi:

| Token | Hex | HSL | Kegunaan |
|-------|-----|-----|----------|
| `prussian-blue` | `#09122C` | `hsla(225, 66%, 10%, 1)` | Background utama dark mode, navbar, hero bg |
| `tiger-flame` | `#F46036` | `hsla(13, 90%, 58%, 1)` | Accent utama, CTA button, highlight heading, TypeIt cursor |
| `verdigris` | `#1B998B` | `hsla(173, 70%, 35%, 1)` | Accent sekunder, badge skill, border card aktif |
| `punch-red` | `#E71D36` | `hsla(353, 81%, 51%, 1)` | Hover state, error/alert, highlight khusus |

#### Penggunaan per Mode

| Konteks | Dark Mode | Light Mode |
|---------|-----------|------------|
| Background utama | `#09122C` (prussian-blue) | `#FFFFFF` |
| Background card/section | `#0D1A3A` (prussian-blue gelap) | `#F5F5F5` |
| Teks utama | `#F7F7F7` | `#09122C` (prussian-blue) |
| Teks sekunder / muted | `#A0AEC0` | `#4A5568` |
| Accent / CTA | `#F46036` (tiger-flame) | `#F46036` (tiger-flame) |
| Accent kedua / badge | `#1B998B` (verdigris) | `#1B998B` (verdigris) |
| Hover / highlight | `#E71D36` (punch-red) | `#E71D36` (punch-red) |
| Border card | `#1E2D5A` | `#E0E0E0` |

#### Gradient yang Tersedia
```css
/* Gradient diagonal (untuk hero background accent) */
linear-gradient(135deg, #09122C, #F46036, #1B998B, #E71D36)

/* Gradient radial (untuk glow effect) */
radial-gradient(#09122C, #F46036, #1B998B, #E71D36)
```

### 7.2 Typography
- **Font heading:** Inter atau Space Grotesk (modern, tegas)
- **Font body:** Inter
- **Ukuran heading hero:** 4xl – 6xl responsive
- **Line height:** relaxed untuk readability

### 7.3 Spacing & Layout
- **Max-width container:** 1200px, centered
- **Section padding:** py-20 (desktop), py-12 (mobile)
- **Grid gap:** gap-6 – gap-10
- **Border radius:** rounded-xl untuk card, rounded-full untuk badge

---

## 8. Fitur Dark/Light Theme

### 8.1 Implementasi
- Menggunakan `next-themes` (sudah terpasang)
- Toggle button di Navbar menggunakan `useTheme()` hook
- Icon: ☀️ (Sun) untuk switch ke light, 🌙 (Moon) untuk switch ke dark
- Default theme: **dark** (sesuai konfigurasi existing)

### 8.2 Behavior
- Theme tersimpan di `localStorage` via next-themes
- Tidak ada flash saat load (SSR safe dengan `suppressHydrationWarning`)
- Semua warna section responsif terhadap class `dark` di `<html>`
- Transisi smooth: `transition-colors duration-300`

---

## 9. Responsivitas

| Breakpoint | Layout |
|-----------|--------|
| Mobile (`< 640px`) | Stack vertikal, foto di atas teks, hamburger nav |
| Tablet (`640px – 1024px`) | Semi-split, font lebih kecil |
| Desktop (`> 1024px`) | Full split layout, full typography |

---

## 10. Tech Stack Proyek

### 10.1 Framework & Runtime

| Teknologi | Versi | Peran | Alasan Dipilih |
|-----------|-------|-------|----------------|
| **Next.js** | 15.x (App Router) | Framework utama | SSR/SSG built-in, routing berbasis file, Image optimization otomatis |
| **React** | 18.x | UI library | Component-based, hooks modern, Concurrent Mode |
| **TypeScript** | 5.x | Bahasa | Type safety, autocompletion, maintainability jangka panjang |

### 10.2 Styling & UI

| Teknologi | Versi | Peran | Alasan Dipilih |
|-----------|-------|-------|----------------|
| **Tailwind CSS** | 4.x | Utility-first styling | Cepat, konsisten, tidak perlu file CSS terpisah untuk komponen |
| **HeroUI** | v2 | Komponen UI siap pakai | Terintegrasi dengan Tailwind, accessible, sudah ada di project |
| **Framer Motion** | latest | Animasi komponen | Declarative, smooth, mudah dikombinasikan dengan React |

### 10.3 Theming

| Teknologi | Versi | Peran | Alasan Dipilih |
|-----------|-------|-------|----------------|
| **next-themes** | latest | Dark/Light mode manager | SSR-safe, tanpa flash, integrasi sempurna dengan Next.js |

### 10.4 Animasi & Visual

| Teknologi | Versi | Peran | Alasan Dipilih |
|-----------|-------|-------|----------------|
| **TypeIt** | latest | Typing animation di hero | Ringan, customizable, loop support |

### 10.5 Icons

| Teknologi | Versi | Peran | Alasan Dipilih |
|-----------|-------|-------|----------------|
| **Lucide React** | latest | Icon SVG utama | Tree-shakeable, konsisten, modern flat style |
| **Remix Icon** | latest | Icon tambahan | Koleksi besar, cocok untuk social & UI icons |

### 10.6 Utilities

| Teknologi | Versi | Peran | Alasan Dipilih |
|-----------|-------|-------|----------------|
| **clsx** | latest | Class name conditional | Menggabungkan class Tailwind secara kondisional |
| **tailwind-variants** | latest | Variant styling | Membuat varian komponen (size, color) tanpa boilerplate |

### 10.7 Dependency Map

```
Next.js 15 (App Router)
├── React 18 + TypeScript
├── Tailwind CSS 4
│   ├── HeroUI v2 (komponen)
│   └── tailwind-variants (varian)
├── next-themes (dark/light)
├── Framer Motion (animasi)
├── TypeIt (typing hero)
└── Lucide React + Remix Icon (icons)
```

> **Catatan:** Semua teknologi di atas **sudah terpasang** di `package.json` proyek. Tidak ada instalasi dependency baru yang diperlukan.

---

## 11. File yang Akan Dimodifikasi / Dibuat

| File | Aksi | Keterangan |
|------|------|-----------|
| `components/landing.tsx` | ✏️ Revamp total | Hero section baru |
| `styles/landing.css` | ✏️ Update | Tambah CSS dark/light support |
| `components/navbar.tsx` | ✏️ Update | Tambah dark/light toggle, update nav links |
| `components/About/about.tsx` | ✏️ Revamp | Update konten dari CV |
| `components/Experience/experience.tsx` | ✏️ Revamp | Timeline dari CV |
| `components/Experience/card-experience.tsx` | ✏️ Update | Styling modernisasi |
| `components/Experience/list-experience.tsx` | ✏️ Update | Data real dari CV |
| `components/Contact/contact.tsx` | ✏️ Revamp | Info kontak real |
| `app/page.tsx` | ✏️ Minor update | Tambah Skills section |
| `components/Skills/skills.tsx` | ➕ Buat baru | Section skills |
| `config/site.ts` | ✏️ Update | Update metadata site |

---

## 12. Rencana Pengerjaan

### Fase 1 — Foundation & Theme Toggle
- [ ] Update `config/site.ts` dengan data Ali
- [ ] Update `navbar.tsx` — tambah dark/light toggle fungsional
- [ ] Update `styles/landing.css` — CSS variables untuk dark/light

### Fase 2 — Hero Section (Landing)
- [ ] Revamp `components/landing.tsx`
- [ ] Pasang foto `pas_photo-Photoroom.png`
- [ ] TypeIt animation dengan judul yang tepat
- [ ] Social links (LinkedIn, Email)
- [ ] Responsive layout

### Fase 3 — Content Sections
- [ ] Revamp `components/About/about.tsx`
- [ ] Revamp `components/Experience/` (timeline + data CV)
- [ ] Buat `components/Skills/skills.tsx` (section baru)
- [ ] Revamp `components/Contact/contact.tsx`
- [ ] Update `app/page.tsx` — tambah `<Skills />`, hapus `<Education />`

### Fase 4 — Polish & QA
- [ ] Cek responsivitas semua breakpoint
- [ ] Cek dark/light theme di semua section
- [ ] Cek tidak ada error/warning di console
- [ ] Optimasi gambar

---

## 13. Out of Scope

- Backend form submission (contact form hanya UI, tanpa logic submit real)
- CMS / admin panel
- Halaman tambahan (hanya single-page)
- Animasi kompleks 3D / WebGL
- Internasionalisasi (i18n)

---

*Dokumen ini akan diupdate seiring pengerjaan. Versi implementasi mengacu pada PRD ini.*
