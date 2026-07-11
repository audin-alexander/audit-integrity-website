import {
  ShieldCheck,
  BookOpenCheck,
  Receipt,
  FileBarChart,
  ShieldAlert,
  LineChart,
  Scale,
  GraduationCap,
  Users,
  Compass,
  BadgeCheck,
  Headset,
  Handshake,
  Building2,
  Store,
  Cpu,
  Briefcase,
  Hotel,
  HardHat,
  TrendingUp,
  Factory,
  HeartPulse,
  Landmark,
  type LucideIcon,
} from "lucide-react";

/**
 * Icons are language-agnostic and keyed by the same `key` used in the
 * dictionaries (src/i18n/dictionaries/*.ts), so a section component can
 * zip translated text together with its icon: `icons.services[group.key]`.
 */

export const trustIcons: Record<string, LucideIcon> = {
  audit: ShieldCheck,
  tax: Receipt,
  ifrs: FileBarChart,
  internalAudit: ShieldAlert,
  advisory: LineChart,
};

export const aboutValueIcons: Record<string, LucideIcon> = {
  integrity: Scale,
  technicalExcellence: GraduationCap,
  clientFocused: Users,
};

export const serviceGroupIcons: Record<string, LucideIcon> = {
  auditAssurance: ShieldCheck,
  tax: Receipt,
  accounting: BookOpenCheck,
  advisory: LineChart,
};

export const industryIcons: Record<string, LucideIcon> = {
  realEstate: Building2,
  construction: HardHat,
  retail: Store,
  technology: Cpu,
  manufacturing: Factory,
  hospitality: Hotel,
  healthcare: HeartPulse,
  government: Landmark,
  financialServices: TrendingUp,
  smes: Briefcase,
};

export const whyUsIcons: Record<string, LucideIcon> = {
  integrity: Scale,
  technicalExcellence: GraduationCap,
  businessUnderstanding: Compass,
  professionalStandards: BadgeCheck,
  clientFocus: Headset,
  longTermRelationships: Handshake,
};
