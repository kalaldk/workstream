import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = 'Search projects...' }: SearchBarProps) {
  return (
    <div className="relative w-full">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-teal-600 dark:text-teal-400 pointer-events-none" />
      <Input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="pl-10 h-11 transition-all duration-300 focus:shadow-lg focus:ring-2 focus:ring-teal-500/20 border-border/50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm"
        aria-label="Search projects"
        aria-live="polite"
      />
    </div>
  );
}
