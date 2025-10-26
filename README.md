# Meserias - Platformă pentru Cereri de Renovări

O platformă modernă și responsive pentru conectarea clienților cu meseriași calificați pentru proiecte de renovare.

## 🚀 Caracteristici

- **Formular Multi-Step**: Proces simplu și intuitiv pentru crearea cererilor de renovare
- **Panou Admin**: Gestionare completă a cererilor și ofertelor
- **Design Responsive**: Optimizat pentru desktop și mobile
- **Tipuri de Renovări**: Suport pentru 16+ categorii de renovări
- **Sistem de Oferte**: Gestionare oferte cu prețuri, cronograme și garanții
- **Interfață Modernă**: Design curat cu Tailwind CSS

## 🛠️ Tehnologii

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React (SVG icons)
- **Database**: PostgreSQL/MySQL/SQLite (schema inclusă)
- **Deployment**: Vercel Ready

## 📋 Funcționalități

### Pentru Clienți
- ✅ Creare cereri de renovare cu detalii complete
- ✅ Specificare buget, cronogramă și locație
- ✅ Urmărire status cereri
- ✅ Vizualizare oferte primite
- ✅ Interfață responsive pentru mobile

### Pentru Admin
- ✅ Panou de control pentru toate cererile
- ✅ Gestionare status cereri
- ✅ Creare și gestionare oferte
- ✅ Statistici și analytics
- ✅ Sistem de notificări

### Categorii de Renovări Suportate
- 🛁 Baie
- 🍳 Bucătărie  
- 🛋️ Living
- 🛏️ Dormitor
- 🏠 Subsol/Mansardă
- 🏡 Exterior
- 🔧 Instalații sanitare/electrice
- 🏗️ Pardoseală
- 🎨 Vopsitorie
- 🏠 Acoperiș
- 🪟 Ferestre/Uși
- 🏠 Renovare completă

## 🚀 Instalare și Configurare

### Cerințe
- Node.js 18+ 
- npm sau yarn
- Baza de date (PostgreSQL/MySQL/SQLite)

### Pași de instalare

1. **Clonează repository-ul**
```bash
git clone <repository-url>
cd meserias
```

2. **Instalează dependențele**
```bash
npm install
# sau
yarn install
```

3. **Configurează baza de date**
```bash
# Creează baza de date și rulează schema
psql -U username -d database_name -f database/schema.sql
```

4. **Configurează variabilele de mediu**
```bash
cp .env.example .env.local
# Editează .env.local cu configurațiile tale
```

5. **Rulează aplicația în development**
```bash
npm run dev
# sau
yarn dev
```

6. **Deschide în browser**
```
http://localhost:3000
```

## 📁 Structura Proiectului

```
meserias/
├── app/                    # Next.js App Router
│   ├── admin/             # Panou admin
│   ├── request/           # Formular cereri
│   ├── requests/          # Lista cereri
│   ├── globals.css        # Stiluri globale
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Pagina principală
├── components/            # Componente React
│   ├── Navigation.tsx     # Navigația principală
│   └── Footer.tsx         # Footer
├── lib/                   # Utilitare și constante
│   ├── constants.ts       # Constante aplicație
│   └── utils.ts           # Funcții utilitare
├── types/                 # Tipuri TypeScript
│   └── index.ts          # Interfețe și tipuri
├── database/              # Schema bazei de date
│   └── schema.sql         # Schema SQL completă
└── public/               # Fișiere statice
```

## 🎨 Design și UX

### Principii de Design
- **Simplitate**: Interfață curată și intuitivă
- **Accesibilitate**: Suport pentru screen readers și navigare cu tastatura
- **Responsive**: Optimizat pentru toate dimensiunile de ecran
- **Performanță**: Încărcare rapidă și animații fluide

### Paleta de Culori
- **Primary**: Blue (#2563eb)
- **Secondary**: Gray (#6b7280)
- **Success**: Green (#059669)
- **Warning**: Yellow (#d97706)
- **Error**: Red (#dc2626)

## 🔧 Configurare pentru Producție

### Variabile de Mediu
```env
# Database
DATABASE_URL=postgresql://username:password@localhost:5432/meserias

# Authentication (pentru viitor)
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=https://yourdomain.com

# Email (pentru notificări)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# File Upload (pentru atașamente)
UPLOAD_MAX_SIZE=10485760
UPLOAD_ALLOWED_TYPES=image/jpeg,image/png,application/pdf
```

### Deployment pe Vercel
1. Conectează repository-ul la Vercel
2. Configurează variabilele de mediu în Vercel Dashboard
3. Configurează baza de date (PostgreSQL pe Vercel)
4. Deploy automat la fiecare push

## 📊 Schema Bazei de Date

Aplicația folosește o schemă relațională cu următoarele tabele principale:

- **users**: Utilizatori (clienți, admini, contractori)
- **renovation_requests**: Cereri de renovare
- **offers**: Oferte de la contractori
- **attachments**: Atașamente (imagini, documente)
- **messages**: Mesaje între utilizatori
- **reviews**: Recenzii și evaluări
- **notifications**: Notificări sistem
- **analytics**: Statistici și tracking

## 🔮 Dezvoltări Viitoare

### Funcționalități Planificate
- [ ] Sistem de autentificare complet
- [ ] Chat în timp real între clienți și contractori
- [ ] Sistem de plăți integrate
- [ ] Aplicație mobile (React Native)
- [ ] API publică pentru integrări
- [ ] Sistem de rating și recenzii
- [ ] Geolocalizare pentru contractori aproape
- [ ] Notificări push
- [ ] Dashboard analytics avansat

### Îmbunătățiri UX
- [ ] Dark mode
- [ ] Internaționalizare (i18n)
- [ ] Optimizări SEO
- [ ] Progressive Web App (PWA)
- [ ] Offline support

## 🤝 Contribuție

1. Fork repository-ul
2. Creează o branch pentru feature (`git checkout -b feature/AmazingFeature`)
3. Commit modificările (`git commit -m 'Add some AmazingFeature'`)
4. Push la branch (`git push origin feature/AmazingFeature`)
5. Deschide un Pull Request

## 📝 Licență

Acest proiect este licențiat sub MIT License - vezi fișierul [LICENSE](LICENSE) pentru detalii.

## 📞 Contact

Pentru întrebări sau suport:
- Email: contact@meserias.ro
- Website: https://meserias.ro

---

**Meserias** - Renovează-ți casa cu încredere! 🏠✨
