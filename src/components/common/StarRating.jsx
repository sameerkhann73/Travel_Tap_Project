import { Star, StarHalf } from "lucide-react";

export default function StarRating({ rating, count, size = "sm" }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  const sizes = {
    sm: "w-3.5 h-3.5",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star
            key={`full-${i}`}
            className={`${sizes[size]} text-accent-400 fill-accent-400`}
          />
        ))}
        {hasHalf && (
          <StarHalf
            className={`${sizes[size]} text-accent-400 fill-accent-400`}
          />
        )}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <Star
            key={`empty-${i}`}
            className={`${sizes[size]} text-navy-600`}
          />
        ))}
      </div>
      <span className="text-sm text-navy-400">
        {rating?.toFixed(1)}
        {count !== undefined && (
          <span className="ml-1">({count})</span>
        )}
      </span>
    </div>
  );
}
