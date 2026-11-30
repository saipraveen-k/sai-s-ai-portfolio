# Sai's AI Portfolio

![Demo](docs/demo.gif)

A modern, interactive portfolio website built with React, TypeScript, and Tailwind CSS, showcasing my work in full-stack development, AI/ML, and competitive programming.

## Features

- **Modern Design**: Built with React and shadcn/ui components with smooth animations
- **Responsive Layout**: Fully responsive design that works on all devices
- **Dark Mode Support**: Built-in theme support for dark and light modes
- **Interactive Sections**:
  - Hero section with animated background
  - Education timeline display
  - Experience showcase
  - Projects gallery
  - Skills categorization
  - Achievements and certifications
  - Contact section

## Tech Stack

- **Frontend**: React 18+ with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + Custom CSS
- **UI Components**: shadcn/ui
- **Icons**: lucide-react
- **Animations**: CSS transitions and keyframes

## Project Structure

```
src/
├── components/
│   ├── HeroSection.tsx
│   ├── EducationSection.tsx
│   ├── ExperienceSection.tsx
│   ├── ProjectsSection.tsx
│   ├── SkillsSection.tsx
│   ├── AchievementsSection.tsx
│   ├── AboutSection.tsx
│   ├── Navbar.tsx
│   ├── NavLink.tsx
│   ├── Footer.tsx
│   └── ui/
│       └── [shadcn components]
├── hooks/
│   ├── use-mobile.ts
│   └── use-toast.ts
├── lib/
│   └── utils.ts
├── pages/
│   └── Index.tsx
├── App.tsx
└── main.tsx
```

## Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/saipraveen-k/sai-s-ai-portfolio.git
cd sai-s-ai-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

The portfolio will be available at `http://localhost:5173`

## Component Details

### EducationSection
Displays educational background in a timeline format:
- **B.Tech in AI & Machine Learning** - Aditya University (2025-2028)
- **Diploma in Computer Engineering (SBTET)** - Aditya Polytechnic Colleges (2022-2025)

Includes status badges, CGPA, location, duration, and specialization highlights.

### ExperienceSection
Showcases professional experience and internships with roles and responsibilities.

### ProjectsSection
Highlights key projects with descriptions, technologies, and links.

### SkillsSection
Organizes skills by categories:
- Programming Languages (Python, C, C++, JavaScript)
- Frontend (React, TypeScript, Tailwind CSS)
- Backend (FastAPI, Node.js, Express)
- Databases (PostgreSQL, MySQL, MongoDB)
- AI/ML Tools (TensorFlow, scikit-learn, Pinecone)
- Cloud & DevOps (Google Cloud, Docker)

### AchievementsSection
Displays awards, certifications, and recognitions.

## Customization

To customize the portfolio:

1. **Education Info**: Edit `src/components/EducationSection.tsx`
2. **Experience**: Edit `src/components/ExperienceSection.tsx`
3. **Projects**: Edit `src/components/ProjectsSection.tsx`
4. **Skills**: Edit `src/components/SkillsSection.tsx`
5. **Achievements**: Edit `src/components/AchievementsSection.tsx`
6. **Profile**: Update `src/components/HeroSection.tsx`

Each component contains data objects that can be easily modified.

## Styling

- **Colors**: Customizable via Tailwind CSS
- **Fonts**: System fonts with fallbacks
- **Responsive**: Mobile-first design with breakpoints
- **Animations**: Smooth transitions throughout

## Build & Deployment

### Production Build
```bash
npm run build
```

Creates optimized output in `dist/` directory.

### Preview Production Build
```bash
npm run preview
```

## Scripts

- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Dependencies

- `react` - UI framework
- `typescript` - Type safety
- `tailwindcss` - Styling
- `lucide-react` - Icons
- `@radix-ui/*` - UI primitives

## License

MIT License - Feel free to use this for your own portfolio!

## Author

**Sai Praveen K**
- GitHub: [@saipraveen-k](https://github.com/saipraveen-k)
- LinkedIn: [Sai Praveen K](https://linkedin.com/in/saipraveen-k)

## Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for UI components
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Lovable](https://lovable.dev/) for development platform
- [Lucide](https://lucide.dev/) for icons

---

**Last Updated**: December 29, 2025
