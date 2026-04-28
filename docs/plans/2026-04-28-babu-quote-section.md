# Babu Quote Section Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add a high-fidelity transitional "2nd page" section with a deep red background, vintage borders, and the brand quote "Come as a guest, leave as a Babu."

**Architecture:** A standalone React functional component using Tailwind CSS for full-viewport styling and absolute positioning for decorative borders, integrated into the main Next.js page flow.

**Tech Stack:** Next.js, React, Tailwind CSS, Framer Motion.

---

### Task 1: Create Component
**Files:**
- Create: `components/sections/babu-quote.tsx`

**Step 1: Write minimal implementation**
Implement a full-screen layout (`min-h-screen`) using the brand red background (`bg-[#991B1B]`) and absolute borders.

### Task 2: Page Integration
**Files:**
- Modify: `app/page.tsx`

**Step 1: Import the Component**
Add `import BabuQuote from "@/components/sections/babu-quote";`

**Step 2: Inject into tree**
Place `<BabuQuote />` immediately under `<LandingSection />`.

### Task 3: Local Verification
**Files:**
- View: `app/page.tsx`

**Step 1: Scroll Testing**
Verify smooth visual sequencing down to the red transition.
