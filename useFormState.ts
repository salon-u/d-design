import {
  Home, ChefHat, Sofa, BedDouble, Building2, Store, Hammer, Palette, LayoutGrid, KeyRound,
  MessageSquare, Ruler, Lightbulb, Monitor, Layers, CheckCircle,
  Gem, IndianRupee, Users, Clock, Shield, HeartHandshake,
  Star, ArrowRight, Phone, Mail, MapPin, Calendar, Send, Loader2,
  ChevronDown, ChevronLeft, ChevronRight, X, Eye, Filter,
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Home, ChefHat, Sofa, Bed: BedDouble, BedDouble, Building2, Store, Hammer, Palette,
  Layout: LayoutGrid, LayoutGrid, Key: KeyRound, KeyRound,
  MessageSquare, Ruler, Lightbulb, Monitor, Layers, CheckCircle,
  Gem, IndianRupee, Users, Clock, Shield, HeartHandshake,
  Star, ArrowRight, Phone, Mail, MapPin, Calendar, Send, Loader2,
  ChevronDown, ChevronLeft, ChevronRight, X, Eye, Filter,
};

interface DynamicIconProps {
  name: string;
  className?: string;
}

export function DynamicIcon({ name, className = 'w-6 h-6' }: DynamicIconProps) {
  const Icon = iconMap[name];
  if (!Icon) return <div className={className} />;
  return <Icon className={className} />;
}
