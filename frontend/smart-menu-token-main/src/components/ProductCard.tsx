import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useCart } from '@/contexts/CartContext';

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  isAlcoholic?: boolean;
}

export const ProductCard = ({ id, name, description, price, image, isAlcoholic }: ProductCardProps) => {
  const { addItem } = useCart();

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 active:scale-95">
      <div className="aspect-square overflow-hidden relative">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        {isAlcoholic && (
          <div className="absolute top-2 right-2 bg-destructive text-destructive-foreground px-2 py-1 rounded-md text-xs font-bold">
            +18
          </div>
        )}
      </div>
      <div className="p-3 sm:p-4">
        <h3 className="font-bold text-base sm:text-lg mb-1">{name}</h3>
        <p className="text-muted-foreground text-xs sm:text-sm mb-3 line-clamp-2">{description}</p>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xl sm:text-2xl font-bold text-primary">
            R$ {price.toFixed(2)}
          </span>
          <Button
            size="icon"
            onClick={() => addItem({ id, name, price, image, isAlcoholic })}
            className="rounded-full h-10 w-10 sm:h-11 sm:w-11 flex-shrink-0"
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};
