# Locanda La Costanza Trattoria

Sito web per trattoria piemontese. Next.js 14, CSS Modules, Framer Motion.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: CSS Modules + CSS custom properties
- **Animazioni**: Framer Motion
- **Form**: Formspree
- **Deploy**: Vercel

## Avvio rapido

```bash
npm install
cp .env.example .env.local
# Modifica .env.local con il tuo endpoint Formspree
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000).

## Configurazione Formspree

1. Crea account su [formspree.io](https://formspree.io)
2. Crea nuovo form → copia l'ID
3. In `.env.local`:
   ```
   NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/IL_TUO_ID
   ```

## Struttura

```
app/
  layout.js          # Root layout + metadata SEO
  page.js            # Homepage (assembla le sezioni)
  globals.css        # Reset + CSS custom properties
components/
  Navbar/            # Sticky navbar con menu mobile
  HeroSection/       # Hero parallax full-viewport
  MenuSection/       # Menù con tab mobile + grid desktop
  MenuCard/          # Singola voce menù
  GalleryGrid/       # Griglia foto con lightbox
  ContactForm/       # Form Formspree
  MapEmbed/          # Google Maps embed + info contatti
  SocialLinks/       # Instagram / Facebook
  Footer/            # Footer completo
data/
  restaurant.json    # Tutti i dati (menù, galleria, info)
```

## Personalizzazione rapida

- **Dati ristorante**: modifica `data/restaurant.json`
- **Colori**: cambia variabili in `app/globals.css` → `:root`
- **Immagini**: sostituisci URL in `data/restaurant.json` → `gallery` con path locali in `public/images/`

## Deploy su Vercel

```bash
# Prima installazione Vercel CLI (opzionale)
npm i -g vercel
vercel

# Oppure: push su GitHub → importa progetto su vercel.com
```

Aggiungi `NEXT_PUBLIC_FORMSPREE_ENDPOINT` nelle variabili d'ambiente Vercel.
