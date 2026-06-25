import { cn } from "@/lib/utils";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
  light?: boolean;
}

export default function SectionTitle({ 
  title, 
  subtitle, 
  align = 'center', 
  className,
  light = false
}: SectionTitleProps) {
  return (
    <div className={cn(
      "mb-12",
      align === 'center' ? "text-center mx-auto" : "text-left",
      className
    )}>
      {subtitle && (
        <span className="text-brand-gold font-bold uppercase tracking-widest text-xs mb-3 block">
          {subtitle}
        </span>
      )}
      <h2 className={cn(
        "text-3xl md:text-5xl font-extrabold mb-4",
        light ? "text-brand-white" : "text-brand-black dark:text-brand-white"
      )}>
        {title}
      </h2>
      <div className={cn(
        "h-1.5 w-20 bg-brand-gold rounded-full",
        align === 'center' ? "mx-auto" : ""
      )} />
    </div>
  );
}
