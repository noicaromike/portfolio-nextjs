interface TagProps {
  children: string;
}

export default function Tag({ children }: TagProps) {
  return (
    <span className="border-border text-text-secondary inline-block rounded-full border px-3 py-1 text-xs font-medium">
      {children}
    </span>
  );
}
