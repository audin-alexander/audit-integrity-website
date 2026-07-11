export type NavItem = {
  key: "home" | "about" | "services" | "industries" | "insights" | "careers" | "contact";
  kind: "anchor" | "page";
  target: string;
};

export const navItems: NavItem[] = [
  { key: "home", kind: "anchor", target: "home" },
  { key: "about", kind: "anchor", target: "about" },
  { key: "services", kind: "anchor", target: "services" },
  { key: "industries", kind: "anchor", target: "industries" },
  { key: "insights", kind: "page", target: "insights" },
  { key: "careers", kind: "page", target: "careers" },
  { key: "contact", kind: "anchor", target: "contact" },
];
