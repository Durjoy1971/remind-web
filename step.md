# Remora - Development Setup Guide

A comprehensive guide for setting up and developing the Remora task management application. This document outlines all the technologies, frameworks, and tools used in the project, along with their respective documentation links.

---

## 📦 Project Setup Stack

### 1. **Next.js Framework Setup**

Initialize a new Next.js project with modern tooling and best practices.

**Documentation**: [Next.js Installation Guide](https://nextjs.org/docs/app/getting-started/installation)

```bash
npx create-next-app@latest remora
cd remora
npm run dev
```

**Why Next.js?**

- Full-stack React framework with built-in optimization
- App Router for modern file-based routing
- Server components for better performance
- Automatic code splitting and image optimization

---

### 2. **Authentication with Clerk**

Implement secure user authentication and management using Clerk's pre-built components.

**Documentation**: [Clerk Next.js Quickstart](https://clerk.com/docs/nextjs/getting-started/quickstart)

```bash
npm install @clerk/nextjs
```

**Setup Steps:**

1. Create a [Clerk account](https://clerk.com)
2. Get your API keys from Clerk dashboard
3. Add keys to `.env.local`:
   ```env
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=<your-key>
   CLERK_SECRET_KEY=<your-secret>
   ```
4. Wrap your app with `ClerkProvider`

**Custom Authentication Pages**: [Clerk Custom Sign-In/Sign-Up](https://clerk.com/docs/nextjs/guides/development/custom-sign-in-or-up-page)

---

### 3. **UI Component Library - shadcn/ui**

Build a professional interface using pre-built, customizable React components.

**Documentation**: [shadcn/ui Installation](https://ui.shadcn.com/docs/installation/next)

```bash
npx shadcn-ui@latest init
npx shadcn-ui@latest add button
npx shadcn-ui@latest add dialog
# Add more components as needed
```

**View Available Components:**

```bash
npx shadcn@latest add
```

**Benefits:**

- Accessible components built on Radix UI
- Fully customizable with Tailwind CSS
- Copy-paste components (not npm packages)
- Consistent design system

---

### 4. **Theme Management - next-themes**

Enable dark mode and theme switching across the application.

**Documentation**: [next-themes GitHub](https://github.com/pacocoursey/next-themes?tab=readme-ov-file)

```bash
npm install next-themes
```

**Usage:**

- Wrap app with `ThemeProvider`
- Use `useTheme()` hook for theme switching
- Automatic persistence to localStorage

---

### 5. **Database & ORM - Prisma**

Manage your PostgreSQL database with type-safe ORM.

**Documentation**: [Prisma with Next.js](https://www.prisma.io/docs/guides/nextjs)

```bash
npm install @prisma/client
npm install -D prisma
npx prisma init
```

**Essential Commands:**

```bash
# Create database schema
npx prisma migrate dev --name init

# Generate Prisma Client
npx prisma generate

# Open Prisma Studio
npx prisma studio
```

**Key Features:**

- Type-safe database access
- Automatic client generation
- Migration management
- Database studio for data visualization

---

### 6. **Form Handling & Validation**

Implement performant forms with validation using React Hook Form and Zod.

**Documentation:**

- [React Hook Form](https://react-hook-form.com/get-started)
- [Zod Validation](https://zod.dev/)

```bash
npm install react-hook-form zod @hookform/resolvers
```

**Why This Stack?**

- **React Hook Form**: Minimal re-renders, easy integration
- **Zod**: TypeScript-first schema validation with great error messages
- **@hookform/resolvers**: Seamless integration between RHF and Zod

**Example:**

```typescript
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(1, 'Required'),
})

export function MyForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  })
  // ... rest of component
}
```

---

## 🎯 Quick Reference

| Tool            | Purpose         | Command                               |
| --------------- | --------------- | ------------------------------------- |
| Next.js         | React framework | `npx create-next-app@latest remora`   |
| Clerk           | Authentication  | `npm install @clerk/nextjs`           |
| shadcn/ui       | UI Components   | `npx shadcn-ui@latest init`           |
| next-themes     | Dark mode       | `npm install next-themes`             |
| Prisma          | Database ORM    | `npm install @prisma/client prisma`   |
| React Hook Form | Form handling   | `npm install react-hook-form`         |
| Zod             | Validation      | `npm install zod @hookform/resolvers` |

---

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Radix UI Components](https://www.radix-ui.com/docs/primitives/overview/introduction)

---

## 🚀 Development Workflow

1. Start development server: `npm run dev`
2. Open [http://localhost:3000](http://localhost:3000)
3. Make changes - hot reload happens automatically
4. Check code quality: `npm run lint`
5. Build for production: `npm run build`

---

**Last Updated**: October 22, 2025
**Project**: Remora - Task Management Application
