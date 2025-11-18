# Peak Designs

A modern, clean freelance service website for Peak Designs by Rithwik Kothapalli.

## Features

- 🎨 Modern, minimalist design with artistic flair
- 📱 Fully responsive across all devices
- ✨ Smooth animations with Framer Motion
- 📧 Functional contact form with email integration
- 🚀 Built with Next.js 14 and TailwindCSS

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd peakdesign/my-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory with your Resend API key:

```env
# Email Configuration (using Resend - recommended)
RESEND_API_KEY=re_your_api_key_here
RESEND_FROM_EMAIL=Peak Designs <noreply@yourdomain.com>
```

**Getting your Resend API Key:**
1. Sign up at https://resend.com (free tier available)
2. Go to https://resend.com/api-keys
3. Create a new API key
4. Copy it to your `.env.local` file

**Note:** For the free tier, you can use `onboarding@resend.dev` as the from email initially. See `README-EMAIL-SETUP.md` for detailed setup instructions and Gmail SMTP alternative.

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the site.

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
peakdesign/my-app/
├── app/
│   ├── api/
│   │   └── contact/          # Contact form API route
│   ├── about/                # About Me page
│   ├── team/                 # Our Team page
│   ├── services/             # Services page
│   ├── work/                 # Our Work page
│   ├── start-project/        # Contact form page
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home page
│   └── globals.css           # Global styles
├── components/
│   ├── Header.tsx            # Navigation header
│   ├── Footer.tsx            # Site footer
│   └── ProfileInitials.tsx   # RK initials component
└── public/                   # Static assets
```

## Pages

- **Home** (`/`) - Landing page with hero section and service highlights
- **About Me** (`/about`) - Bio and information about Rithwik Kothapalli
- **Our Team** (`/team`) - Team member card
- **Services** (`/services`) - List of services offered
- **Our Work** (`/work`) - Portfolio placeholder projects
- **Start Your Project** (`/start-project`) - Contact form

## Customization

### Colors
Edit `tailwind.config.js` to customize the color palette:
- `primary` - Main brand color (blue)
- `accent` - Accent color (purple)

### Content
All page content can be edited in the respective page files in the `app/` directory.

## Email Configuration

The contact form uses **Resend** (recommended) for sending emails. It's much easier to set up than SMTP and more reliable.

**Quick Setup:**
1. Sign up at https://resend.com
2. Get your API key from the dashboard
3. Add it to `.env.local` as `RESEND_API_KEY`

For detailed setup instructions and Gmail SMTP alternative, see `README-EMAIL-SETUP.md`.

## License

© 2024 Peak Designs. All rights reserved.

