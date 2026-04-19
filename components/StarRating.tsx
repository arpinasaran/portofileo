'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  label: string;
  hint?: string;
  value: number;
  onChange: (v: number) => void;
}

export default function StarRating({ label, hint, value, onChange }: StarRatingProps) {
  const [hovered, setHovered] = useState(0);

  return (
    <div className="flex items-center justify-between">
      <div>
        <span className="text-sm text-brown-600">{label}</span>
        {hint && <p className="text-xs text-brown-300">{hint}</p>}
      </div>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onMouseEnter={() => setHovered(n)}
            onMouseLeave={() => setHovered(0)}
            onClick={() => onChange(n === value ? 0 : n)}
            className="focus:outline-none"
          >
            <Star
              className={`w-5 h-5 transition-colors ${
                n <= (hovered || value)
                  ? 'fill-green-400 text-green-400'
                  : 'text-cream-200'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
