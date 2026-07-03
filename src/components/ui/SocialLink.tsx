interface SocialLinkProps {
  href: string;
  label: string;
  children: React.ReactNode;
}

export default function SocialLink({ href, label, children }: SocialLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-text-secondary hover:text-accent transition-colors"
    >
      {children}
    </a>
  );
}
