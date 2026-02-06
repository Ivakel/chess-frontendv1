import { cn } from "@/app/lib/utils";

interface ChessBoardProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function ChessBoard({ className, size = "md" }: ChessBoardProps) {
  const sizeClasses = {
    sm: "w-32 h-32",
    md: "w-48 h-48",
    lg: "w-64 h-64",
  };

  const squares = Array.from({ length: 64 }, (_, i) => {
    const row = Math.floor(i / 8);
    const col = i % 8;
    const isLight = (row + col) % 2 === 0;
    return isLight;
  });

  return (
    <div
      className={cn(
        "grid grid-cols-8 rounded-sm overflow-hidden shadow-lg",
        sizeClasses[size],
        className,
      )}
    >
      {squares.map((isLight, i) => (
        <div
          key={i}
          className={cn(
            "aspect-square transition-colors",
            isLight ? "bg-chess-light" : "bg-chess-dark",
          )}
        />
      ))}
    </div>
  );
}
