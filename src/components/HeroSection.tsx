import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Eye, Copy } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-hero-gradient-from to-hero-gradient-to opacity-50" />
      
      {/* Abstract shapes */}
      <div className="absolute top-20 left-10 w-20 h-20 border-2 border-primary/20 rounded-lg rotate-12 hidden lg:block" />
      <div className="absolute top-40 right-20 w-16 h-16 border-2 border-primary/30 rounded-full hidden lg:block" />
      <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-primary/10 rounded-lg rotate-45 hidden lg:block" />
      
      <div className="container max-w-6xl mx-auto px-4 relative">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Flutter Widget{" "}
              <span className="text-primary">Studio</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              See Flutter widgets in action with live previews and ready-to-copy code
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="text-base px-8">
              <Link to="/components">
                Explore Components
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="text-base px-8" asChild>
              <Link to="/about">
                Learn More
              </Link>
            </Button>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-8 border-t border-border/50">
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                <Eye className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Live Flutter Previews</h3>
              <p className="text-sm text-muted-foreground">
                See widgets rendered in real-time with Flutter Web
              </p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                <Copy className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Copy-Paste Ready Code</h3>
              <p className="text-sm text-muted-foreground">
                Clean, formatted Dart code ready to use in your projects
              </p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                <Code className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Beautiful UI Examples</h3>
              <p className="text-sm text-muted-foreground">
                Curated collection of the most useful Flutter widgets
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
