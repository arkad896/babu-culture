# Heritage Background Art Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Integrate the traditional 19th Century Calcutta line art asset as a full-bleed, stylized background layer for the initial hero landing panels.

**Architecture:** We will load the asset in the background of the Landing panels. To ensure it complements both the deep mahogany and Basanti yellow split themes, it will be injected as a high-contrast absolute overlay with targeted opacity.

**Tech Stack:** Next.js, Framer Motion, Tailwind CSS

---

### Task 1: Save Image Asset
**Files:**
- Create: `public/images/hero-line-art.png`

**Step 1: Save the line art**
Save the attached visual template directly into the public directory at `/public/images/hero-line-art.png`.

---

### Task 2: Inject Image Into Hero Panels
**Files:**
- Modify: `components/sections/landing.tsx`

**Step 1: Add image wrappers inside the Left and Right panels.**
Update the absolute panels inside `landing.tsx` so the line art stretches comfortably.

```tsx
// For Left Panel (Line 72)
<div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay pointer-events-none">
  <img src="/images/hero-line-art.png" alt="" className="w-full h-full object-cover" />
</div>

// For Right Panel (Line 86)
<div className="absolute inset-0 z-0 opacity-15 mix-blend-multiply pointer-events-none">
  <img src="/images/hero-line-art.png" alt="" className="w-full h-full object-cover object-right" />
</div>
```

**Step 2: Re-verify layout flows**
Confirm text stays readable on higher DPI geometries.
