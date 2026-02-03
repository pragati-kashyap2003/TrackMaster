
'use client';

import { useData } from '@/contexts/data-context';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type Currency = 'INR' | 'USD' | 'EUR' | 'GBP';

export function CurrencySwitcher() {
  const { currency, setCurrency } = useData();

  const handleCurrencyChange = (value: string) => {
    setCurrency(value as Currency);
  };

  return (
    <Select value={currency} onValueChange={handleCurrencyChange}>
      <SelectTrigger className="w-28 text-xs h-9">
        <SelectValue placeholder="Currency" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="INR">₹ INR</SelectItem>
        <SelectItem value="USD">$ USD</SelectItem>
        <SelectItem value="EUR">€ EUR</SelectItem>
        <SelectItem value="GBP">£ GBP</SelectItem>
      </SelectContent>
    </Select>
  );
}
