interface SectionHeaderProps {
  badge?: string;
  title: string;
  description?: string;
}

export function SectionHeader({ badge, title, description }: SectionHeaderProps) {
  return (
    <div className="text-center mb-10 sm:mb-12 px-2">
      {badge && (
        <span className="inline-block px-4 py-1.5 mb-4 text-xs sm:text-sm font-medium rounded-full bg-accent/10 text-accent">
          {badge}
        </span>
      )}
      <h2 className="text-[1.75rem] leading-tight sm:text-3xl md:text-4xl font-bold text-foreground">{title}</h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">{description}</p>
      )}
    </div>
  );
}
