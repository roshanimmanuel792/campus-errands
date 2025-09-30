import { ArrowRight, MapPin, Zap, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import TaskCard from "@/components/TaskCard";
import CreateTaskModal from "@/components/CreateTaskModal";
import heroImage from "@/assets/hero-campus.jpg";

const Index = () => {
  const mockTasks = [
    {
      title: "Buy me coffee from CCD",
      description: "I'm in class right now, need a regular cappuccino. I'll pay you back + commission!",
      location: "Central Cafe",
      commission: 30,
      timeAgo: "5 min ago",
      distance: "0.3 km",
      category: "Food & Drinks"
    },
    {
      title: "Fetch my notebook from room",
      description: "Left my CS notebook in Room 204, Hostel A. Need it urgently for next class.",
      location: "Hostel A, Room 204",
      commission: 50,
      timeAgo: "12 min ago",
      distance: "0.5 km",
      category: "Fetch Items"
    },
    {
      title: "Get printouts from library",
      description: "Need 10 pages printed. Files already uploaded to library system. Queue #247",
      location: "Main Library",
      commission: 25,
      timeAgo: "18 min ago",
      distance: "0.8 km",
      category: "Delivery"
    },
    {
      title: "Pick up lunch from canteen",
      description: "Already ordered meal, just need someone to pick it up. Token #145",
      location: "North Canteen",
      commission: 40,
      timeAgo: "25 min ago",
      distance: "1.2 km",
      category: "Food & Drinks"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background" />
        
        <div className="relative container mx-auto px-4 py-20 md:py-28">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
              Campus Task Marketplace
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary to-accent">
              Students Helping Students
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Need something done on campus? Post a task. Want to earn quick cash? Complete tasks near you. 
              It's that simple.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <CreateTaskModal />
              <Button size="lg" variant="outline" className="gap-2 group">
                Browse Tasks
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Geo-Based</h3>
              <p className="text-sm text-muted-foreground">
                Find tasks near you. Distance-based matching for quick fulfillment.
              </p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold text-lg">Earn Commission</h3>
              <p className="text-sm text-muted-foreground">
                Get paid instantly for helping out. Student-to-student payments.
              </p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Campus Safe</h3>
              <p className="text-sm text-muted-foreground">
                Verified students only. Built for the campus community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Task Feed */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">Active Tasks Near You</h2>
                <p className="text-muted-foreground">Browse and accept tasks to start earning</p>
              </div>
              <Button variant="outline">View All</Button>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
              {mockTasks.map((task, index) => (
                <TaskCard key={index} {...task} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join hundreds of students already earning and getting help on campus
          </p>
          <CreateTaskModal />
        </div>
      </section>
    </div>
  );
};

export default Index;
