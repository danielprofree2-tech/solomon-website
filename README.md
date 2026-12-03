# SOLOMON — Professional Book Marketer Website

A premium, production-ready website for Solomon, a professional book marketing business.

## Brand

**Slogan:** Every Book Has a Story. Let's Help the World Discover Yours.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** (icons)
- Custom SVG logo

## Pages

- `/` — Homepage
- `/about` — About Solomon
- `/services` — Full services catalogue (4 categories)
- `/how-it-works` — Four-step process
- `/contact` — Contact form + email

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact Form

The contact form posts to `/api/contact`. 

**Important for production:**  
Currently the API route validates and logs submissions. To send real emails, integrate an email service such as:

- [Resend](https://resend.com)
- SendGrid
- Nodemailer + SMTP

Update `src/app/api/contact/route.ts` with your chosen provider and set the required environment variables.

## Brand Colours

| Name              | HEX       | Usage                          |
|-------------------|-----------|--------------------------------|
| Ivory             | `#FAF9F4` | Main background                |
| Cream             | `#FFFDF7` | Secondary backgrounds          |
| Midnight Forest   | `#143124` | Primary text, logo, footer     |
| Hunter Green      | `#2E5443` | Headings, primary buttons      |
| Forest Green      | `#5E9368` | Accents, secondary buttons     |
| Lemon Yellow      | `#FBDE68` | CTAs, highlights               |
| Sunshine Yellow   | `#FBD457` | Decorative                     |
| Lime / Pistachio / Sage | various | Light accents & sections |

## Deployment

Recommended platforms:

- Vercel (ideal for Next.js)
- Netlify
- Any Node.js host supporting Next.js

After deployment:

1. Point your domain
2. Configure email service API keys
3. Update any absolute URLs in metadata if needed

## Notes

- No invented testimonials, awards or client numbers
- No guaranteed placement or review promises
- Fully responsive
- SEO metadata included
- Accessible focus states and contrast considered

## Deploying to Netlify

1. Push the project to GitHub.
2. Go to [app.netlify.com](https://app.netlify.com) and sign up / log in.
3. Click **Add new site** → **Import an existing project**.
4. Connect your GitHub repository.
5. Netlify will detect the `netlify.toml` file.
6. Click **Deploy site**.

After deployment you will get a free URL like `https://random-name.netlify.app`.

### Custom Domain on Netlify
Site settings → Domain management → Add custom domain.

### Contact Form Options on Netlify
- Keep the current API route + Resend/SendGrid
- Or switch to Netlify Forms (simpler, no API key needed)
