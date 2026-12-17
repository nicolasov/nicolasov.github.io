const byLabel: Record<string, string> = {
  Instagram: "social-instagram",
  LinkedIn: "social-linkedin",
};

export const socialIcon = (label: string) => byLabel[label] ?? "link";
