export interface MotorcycleModel {
  id: string;
  name: string;
  description: string;
  tag: string;
  features: string[];
  image: string;
  whatsappMessage: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  iconName: string;
}