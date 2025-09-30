import { MapPin, DollarSign, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface TaskCardProps {
  title: string;
  description: string;
  location: string;
  commission: number;
  timeAgo: string;
  distance: string;
  category: string;
}

const TaskCard = ({ title, description, location, commission, timeAgo, distance, category }: TaskCardProps) => {
  return (
    <Card className="p-5 hover:shadow-[var(--shadow-hover)] transition-all duration-300 border-border bg-card">
      <div className="flex justify-between items-start mb-3">
        <Badge variant="secondary" className="text-xs font-medium">
          {category}
        </Badge>
        <span className="text-xs text-muted-foreground flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {timeAgo}
        </span>
      </div>
      
      <h3 className="font-semibold text-lg mb-2 text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{description}</p>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-foreground">
          <MapPin className="w-4 h-4 text-primary" />
          <span>{location}</span>
          <span className="text-xs text-muted-foreground">• {distance}</span>
        </div>
        
        <div className="flex items-center gap-2 text-sm font-semibold text-accent">
          <DollarSign className="w-4 h-4" />
          <span>₹{commission} commission</span>
        </div>
      </div>
      
      <Button className="w-full" size="sm">
        Accept Task
      </Button>
    </Card>
  );
};

export default TaskCard;
