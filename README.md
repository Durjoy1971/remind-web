# Remora 📋

A modern, full-featured reminder and task management application built with **Next.js** and cutting-edge web technologies. Remora helps you organize your tasks into collections and manage reminders with an elegant, user-friendly interface.

## 🎯 Project Overview

Remora is a web-based task management application that allows users to:

- Create and manage task collections with custom colors
- Add tasks with optional expiration dates
- Track task completion status
- Secure authentication with Clerk
- Responsive design with dark mode support

## ✨ Key Features

### Task Management

- **Collections**: Organize tasks into color-coded collections
- **Task Creation**: Add tasks with optional due dates and expiration times
- **Task Completion**: Mark tasks as done with a single click
- **Task Deletion**: Remove tasks and collections when no longer needed
- **Personalized Dashboard**: Welcome message with user's first and last name

### User Experience

- **Authentication**: Secure sign-in/sign-up with Clerk
- **Dark Mode**: Built-in dark mode with theme switching
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time UI Updates**: Instant feedback with toast notifications (Sonner)
- **Loading States**: Skeleton loading for better perceived performance

### UI/UX Features

- **Rich Component Library**: Extensive shadcn/ui components
- **Smooth Animations**: Polished interactions with CSS animations
- **Form Validation**: Zod schema validation with React Hook Form
- **Date Picker**: Built-in calendar for selecting task expiration dates
- **Icons**: Comprehensive icon library with Lucide React

## 🛠️ Tech Stack

### Frontend Framework

- **Next.js 15.5.5** - React framework with App Router
- **React 19.1.0** - UI library
- **TypeScript 5** - Type safety

### Authentication & Database

- **Clerk** - User authentication and management (@clerk/nextjs ^6.33.5)
- **Prisma 6.17.1** - ORM for database operations
- **PostgreSQL** - Database (via Prisma)
- **Prisma Accelerate** - Query optimization for serverless environments

### UI & Styling

- **Tailwind CSS 4** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components built on Radix UI
- **Radix UI** - Headless component primitives
- **next-themes** - Next.js theme provider for dark mode
- **Lucide React** - Icon library (546+ icons)

### Form Management & Validation

- **React Hook Form 7.65.0** - Performant form handling
- **Zod 4.1.12** - TypeScript-first schema validation
- **@hookform/resolvers** - Integration between RHF and Zod

### Utilities & Components

- **date-fns 4.1.0** - Modern date utility library
- **Sonner 2.0.7** - Toast notifications
- **embla-carousel-react** - Carousel component
- **recharts** - Charting library
- **react-resizable-panels** - Resizable UI panels
- **class-variance-authority** - CSS class management
- **clsx** - Conditional class names

### Development Tools

- **ESLint 9** - Code linting
- **Tailwind CSS PostCSS** - PostCSS plugin for Tailwind
- **tsx** - TypeScript execution

## 📦 Project Structure

```
remora/
├── app/
│   ├── (auth)/
│   │   ├── sign-in/          # Clerk sign-in page
│   │   └── sign-up/          # Clerk sign-up page
│   ├── (dashboard)/
│   │   ├── layout.tsx        # Dashboard layout
│   │   └── page.tsx          # Main dashboard with collections
│   ├── generated/
│   │   └── prisma/           # Generated Prisma client
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── actions/
│   ├── collection.ts         # Server actions for collections
│   └── task.ts               # Server actions for tasks
├── components/
│   ├── CollectionCard.tsx    # Collection display component
│   ├── CreateCollectionBtn.tsx
│   ├── CreateCollectionSheet.tsx
│   ├── CreateTaskDialog.tsx
│   ├── TaskCard.tsx
│   ├── NavBar.tsx
│   ├── Logo.tsx
│   ├── ThemeSwitcher.tsx
│   ├── icons/                # Custom icons
│   └── ui/                   # shadcn/ui components
├── hooks/
│   └── use-mobile.ts         # Mobile detection hook
├── lib/
│   ├── prisma.ts             # Prisma client instance
│   ├── utils.ts              # Utility functions
│   └── constants.ts          # App constants
├── providers/
│   └── ThemeProvider.tsx     # Theme context provider
├── prisma/
│   ├── schema.prisma         # Database schema
│   └── migrations/           # Database migrations
├── schema/
│   ├── createCollection.ts   # Zod schema for collections
│   └── createTask.ts         # Zod schema for tasks
├── public/                   # Static assets
├── middleware.ts             # Next.js middleware
├── next.config.ts            # Next.js configuration
├── tsconfig.json             # TypeScript configuration
├── postcss.config.mjs        # PostCSS configuration
├── components.json           # shadcn/ui configuration
└── eslint.config.mjs         # ESLint configuration
```

## 🗄️ Database Schema

### Collections Table

```prisma
model Collection {
  id        Int     @id @default(autoincrement())
  name      String
  userId    String  // Clerk user ID
  color     String  // Custom color for collection
  createdAt DateTime @default(now())

  tasks     Task[]
  @@unique([name, userId])  // Unique collection name per user
}
```

### Tasks Table

```prisma
model Task {
  id           Int      @id @default(autoincrement())
  content      String   // Task description
  userId       String   // Clerk user ID
  done         Boolean  @default(false)  // Completion status
  expiresAt    DateTime?  // Optional expiration date
  createdAt    DateTime @default(now())
  collectionId Int
  Collection   Collection @relation(fields: [collectionId], references: [id], onDelete: Cascade)
}
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- PostgreSQL database
- Clerk account for authentication

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd remora
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/remora_web"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_key
CLERK_SECRET_KEY=your_clerk_secret
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/
```

4. **Set up the database**

```bash
npx prisma migrate dev --name init
```

5. **Generate Prisma Client**

```bash
npx prisma generate
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Build & Production

Build the application:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## 📝 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build the application for production
- `npm start` - Start the production server
- `npm run lint` - Run ESLint to check code quality
- `postinstall` - Automatically runs `prisma generate` after npm install

## 🔐 Authentication Flow

The application uses **Clerk** for secure authentication:

1. Users can sign up with email, Google, or other social providers
2. After authentication, users are redirected to the dashboard
3. Clerk provides the `currentUser()` function in server actions to get authenticated user info
4. All user data is associated with the Clerk user ID

## 🎨 Styling & Theming

- **Tailwind CSS 4** with dark mode enabled by default
- **Dark theme** applied to the entire application (see `layout.tsx`)
- **Theme Switcher** component for manual theme toggles
- **Custom colors** for collections stored in the database
- **Responsive design** with mobile-first approach using Tailwind breakpoints

## 🔗 Server Actions

### Collection Actions (`actions/collection.ts`)

- `createCollection(form)` - Create a new collection
- `deleteCollection(id)` - Delete a collection and its tasks

### Task Actions (`actions/task.ts`)

- `createTask(data)` - Create a new task in a collection
- `setTaskToDone(id)` - Mark a task as complete

All server actions verify the user is authenticated and only allow operations on their own data.

## 📚 Key Libraries & Usage

| Library         | Purpose                        |
| --------------- | ------------------------------ |
| Clerk           | Authentication management      |
| Prisma          | Database ORM & type safety     |
| Zod             | Runtime schema validation      |
| React Hook Form | Form state management          |
| shadcn/ui       | Pre-built React components     |
| Tailwind CSS    | Responsive styling             |
| date-fns        | Date formatting & manipulation |
| Sonner          | Toast notifications            |
| Lucide React    | SVG icons                      |

## 🌐 Deployment

The application can be deployed to **Vercel** (recommended for Next.js):

1. Push your code to a Git repository (GitHub, GitLab, etc.)
2. Connect your repository to [Vercel](https://vercel.com)
3. Set up environment variables in Vercel dashboard
4. Deploy with a single click

Alternatively, deploy to any platform that supports Node.js:

- AWS
- Google Cloud
- Railway
- Heroku
- DigitalOcean

## 📖 Documentation & Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Clerk Documentation](https://clerk.com/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Hook Form](https://react-hook-form.com)
- [Zod Validation](https://zod.dev)

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Durjoy1971** - [GitHub Profile](https://github.com/Durjoy1971)

---

**Made with ❤️ using Next.js and modern web technologies | Remora - Task Management Made Simple**
