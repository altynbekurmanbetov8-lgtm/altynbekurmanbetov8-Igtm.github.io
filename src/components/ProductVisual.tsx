import { useState } from 'react';
import { Package } from 'lucide-react';
import type { Product } from '../types/store';
import { MaterialIllustration } from './MaterialIllustration';

interface ProductVisualProps {
  product: Product;
  className?: string;
}

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.imageUrl && !imgFailed) {
    return (
      <img
        src={product.imageUrl}
        alt={product.name}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] ${className}`}
      />
    );
  }

  if (product.visualKind) {
    return (
      <div className={`w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.02] ${className}`}>
        <MaterialIllustration kind={product.visualKind} />
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full bg-[#F4F5F4] flex flex-col items-center justify-center p-6 text-center ${className}`}
    >
      <Package className="w-8 h-8 text-[#1B5E3F]/60 mb-2" strokeWidth={1.5} />
      <span className="text-xs text-[#6B7280] font-medium line-clamp-2 max-w-[18ch]">
        {product.brand} · {product.departmentLabel}
      </span>
    </div>
  );
}
