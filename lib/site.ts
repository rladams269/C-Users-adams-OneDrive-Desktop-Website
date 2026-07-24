import type { LucideIcon } from "lucide-react";
import {
  Cpu,
  TrendingUp,
  CalendarClock,
  LayoutDashboard,
  ClipboardCheck,
  Users,
  Search,
  PencilRuler,
  Rocket,
  LineChart,
} from "lucide-react";

/**
 * ============================================================================
 *  SINGLE SOURCE OF TRUTH FOR ALL SITE COPY & BRAND CONTENT
 * ============================================================================
 *  Edit this file to customize the site. Colors live in tailwind.config.ts and
 *  app/globals.css. Everything below is placeholder content — swap in the real
 *  company name, contact details, services, stats, and testimonials.
 */

export const site = {
  // ---- Identity -----------------------------------------------------------
  name: "ProcessIQ Consulting",
  tagline: "AI-driven efficiency for food manufacturing",
  description:
    "ProcessIQ Consulting helps food and produce processing operations implement AI and automation that eliminate wasted time and cost — led by decades of hands-on plant leadership.",

  // ---- Contact ------------------------------------------------------------
  email: "processiqconsulting@yahoo.com",
  phone: "770-317-8424", // set to "" to hide
  location: "Atlanta, GA", // set to "" to hide

  // ---- Booking / primary CTA ---------------------------------------------
  // Point this at a Calendly/Cal.com link, or leave "#contact" to scroll to form.
  bookingUrl: "#contact",

  // ---- Trust line ---------------------------------------------------------
  trustLine: "30+ years in value-added food manufacturing",

  // ---- Social placeholders ------------------------------------------------
  social: {
    linkedin: "#",
    x: "#",
    email: "mailto:processiqconsulting@yahoo.com",
  },
} as const;

// ---------------------------------------------------------------------------
//  Navigation
// ---------------------------------------------------------------------------
export const navLinks: { label: string; href: string }[] = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Results", href: "#results" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

// ---------------------------------------------------------------------------
//  Credibility marquee
// ---------------------------------------------------------------------------
export const marqueeItems: string[] = [
  "Fruit & Vegetable Processors",
  "Convenience Stores",
  "School Lunch Programs",
  "Retail & Grocery",
  "Value-Added Manufacturing",
  "Fresh-Cut & Packaging",
  "Co-Packers",
  "Distribution",
];

// ---------------------------------------------------------------------------
//  Services
// ---------------------------------------------------------------------------
export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    icon: Cpu,
    title: "AI Process Implementation",
    description:
      "Deploy practical AI where it earns its keep — vision inspection, forecasting, and copilots wired into the way your plant already runs.",
  },
  {
    icon: TrendingUp,
    title: "Yield & Cost Optimization",
    description:
      "Find the give-away, shrink, and rework hiding in your lines, then lock in the gains with measurable, repeatable process controls.",
  },
  {
    icon: CalendarClock,
    title: "Throughput & Scheduling",
    description:
      "Balance lines, sequence changeovers, and smooth labor so more product ships per shift without adding headcount or overtime.",
  },
  {
    icon: LayoutDashboard,
    title: "KPI & Dashboards",
    description:
      "Turn scattered spreadsheets into live dashboards your team actually trusts — one version of the truth, updated automatically.",
  },
  {
    icon: ClipboardCheck,
    title: "Operational Assessments",
    description:
      "A clear-eyed walk of your operation with a scored roadmap of the highest-ROI automation and process wins, ranked by payback.",
  },
  {
    icon: Users,
    title: "Fractional Ops Leadership",
    description:
      "Seasoned plant leadership on demand — hands-on guidance through implementation, hiring, and the messy middle of change.",
  },
];

// ---------------------------------------------------------------------------
//  Process steps
// ---------------------------------------------------------------------------
export type ProcessStep = {
  icon: LucideIcon;
  step: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    icon: Search,
    step: "01",
    title: "Assess",
    description:
      "We walk the floor, follow the product, and quantify where time and cost leak — from receiving to finished pallet.",
  },
  {
    icon: PencilRuler,
    step: "02",
    title: "Design",
    description:
      "Together we shape a right-sized plan: the automation, AI, and process changes with the fastest, most durable payback.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Implement",
    description:
      "Boots-on-the-ground rollout with your team — piloted on one line, hardened, then scaled across the operation.",
  },
  {
    icon: LineChart,
    step: "04",
    title: "Measure",
    description:
      "Baseline vs. results in plain numbers. We hand you the dashboards and playbook so the gains stick after we leave.",
  },
];

// ---------------------------------------------------------------------------
//  Results / stats (animated counters)
// ---------------------------------------------------------------------------
export type Stat = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  decimals?: number;
};

export const stats: Stat[] = [
  { value: 18, suffix: "%", label: "Average yield gain on optimized lines" },
  { value: 40, suffix: "%", label: "Less time spent on manual reporting" },
  { value: 6, prefix: "", suffix: "-figure", label: "Annual cost savings identified" },
  { value: 30, suffix: "+", label: "Years of hands-on plant leadership" },
];

// ---------------------------------------------------------------------------
//  About — credibility bullets
// ---------------------------------------------------------------------------
export const aboutBullets: string[] = [
  "Decades leading fruit & vegetable processing operations end to end",
  "Built programs for processors, convenience stores, and school-lunch supply",
  "Hands-on with yield, food safety, labor, and throughput — not just theory",
  "Translates plant-floor reality into AI and automation that actually ships",
];

// ---------------------------------------------------------------------------
//  Testimonials
// ---------------------------------------------------------------------------
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "They cut through the buzzwords and showed us exactly where automation would pay off. We saw yield gains on the first line within a quarter.",
    name: "Operations Director",
    role: "Regional Produce Processor",
  },
  {
    quote:
      "Finally, dashboards our supervisors trust. Manual reporting that ate an afternoon a week now runs itself.",
    name: "Plant Manager",
    role: "Value-Added Manufacturer",
  },
  {
    quote:
      "Real plant experience, not a slide deck. The roadmap was practical, ranked by payback, and we're still working the list.",
    name: "VP of Supply Chain",
    role: "School Lunch Program",
  },
];
