# TaskFlow - Modern To-Do List Application

A high-performance, production-ready To-Do List application built with **Astro**, **React**, **Tailwind CSS**, and **Zustand**. Designed for speed, scalability, and excellent user experience.

![TaskFlow Header](https://via.placeholder.com/1200x600.png?text=TaskFlow+Dashboard)

## 🚀 Features

- **Standard Features**: Create, edit (inline), delete tasks.
- **Organization**: Categories, Priorities (Low, Medium, High), Due Dates.
- **Interactivity**: Drag & Drop reordering (using `@dnd-kit/core`).
- **Stats**: Real-time progress tracking and statistics.
- **Filters**: Filter by Active/Completed, Sort by Date/Priority.
- **Design**: Beautiful Slate + Indigo dark/light mode SaaS aesthetic.
- **Performance**: Astro Island Architecture with minimal client-side hydration.
- **Persistence**: LocalStorage with Zustand Persist (ready for database migration).

## 🛠 Tech Stack

- **Framework**: [Astro](https://astro.build/) (Server-First)
- **UI Library**: [React](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Drag & Drop**: [@dnd-kit](https://dndkit.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Vercel](https://vercel.com/) (Serverless Adapter)

## 📂 Project Structure

```bash
src/
 ├─ components/
 │   ├─ landing/        # Landing page components
 │   └─ task/           # Task management components (React)
 ├─ layouts/            # Astro layouts (BaseLayout)
 ├─ pages/
 │   ├─ index.astro     # Landing Page
 │   └─ dashboard.astro # Main App Dashboard
 ├─ store/              # Zustand Store
 ├─ lib/                # Utilities
 └─ types/              # TypeScript Definitions
```

## ⚡ Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/taskflow.git
   cd taskflow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run local server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🌍 Deployment to Vercel

This project is pre-configured for Vercel with `@astrojs/vercel` adapter.

1. Push your code to GitHub/GitLab.
2. Login to [Vercel](https://vercel.com).
3. Click **"Add New..."** -> **Project**.
4. Import your repository.
5. Vercel will auto-detect Astro framework.
6. Click **Deploy**.

## 🔮 Future Roadmap

- [ ] Supabase Interface Integration (Auth & DB)
- [ ] Collaborative Tasks
- [ ] Push Notifications
- [ ] Native Mobile App (Capacitor/React Native)

## 📄 License

MIT © 2024 Your Name
