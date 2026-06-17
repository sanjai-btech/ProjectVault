import smvecLogo from "@/assets/smvec-logo.jpg";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  size?: number;
  showText?: boolean;
  textClassName?: string;
  subtitle?: string;
};

export function Logo({
  className,
  size = 40,
  showText = true,
  textClassName,
  subtitle = "Department Project Repository",
}: Props) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className="relative flex items-center justify-center rounded-xl bg-white shadow-elegant ring-1 ring-border"
        style={{ width: size + 8, height: size + 8 }}
      >
        <img
          src={smvecLogo}
          alt="SMVEC College Logo"
          width={size}
          height={size}
          className="object-contain"
          style={{ width: size, height: size }}
        />
      </div>

      {showText && (
        <div className="flex flex-col leading-tight">
          <span
            className={cn(
              "font-display text-lg font-bold tracking-tight text-gradient-brand",
              textClassName,
            )}
          >
            ProjectVault
          </span>
          <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            {subtitle}
          </span>
        </div>
      )}
    </div>
  );
}
