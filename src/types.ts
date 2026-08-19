export interface Tier {
  id: string;
  name: string;
  badge: string;
  salesVolume: string;
  isDefault?: boolean;
  sellerPct: number;
  l1Pct: number;
  l2Pct: number;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  name: string;
  handle: string;
  role: string;
  quote: string;
  metric: string;
  avatarBg: string;
}

export interface StepItem {
  number: number;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
}

export interface TrustPoint {
  id: string;
  title: string;
  description: string;
}
