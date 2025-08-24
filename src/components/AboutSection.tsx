import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Smartphone, Code2, Zap } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Smartphone,
      title: "Live Flutter Previews",
      description: "Experience widgets in action with real Flutter Web rendering, giving you instant visual feedback."
    },
    {
      icon: Code2,
      title: "Copy-Paste Ready Code",
      description: "Clean, well-formatted Dart code snippets that you can immediately use in your Flutter projects."
    },
    {
      icon: Zap,
      title: "Beautiful UI Examples",
      description: "Carefully curated selection of the most useful and aesthetically pleasing Flutter widgets."
    }
  ];

  return (
    <section className="py-16 lg:py-20 bg-muted/30">
      <div className="container max-w-6xl mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            About This Showcase
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A curated collection of Flutter UI components with live rendering in web and clean code snippets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 p-8 bg-background rounded-lg border border-border">
          <div className="text-center space-y-4">
            <h3 className="text-2xl font-semibold">Built for Developers</h3>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              Whether you're building your first Flutter app or you're an experienced developer looking for 
              inspiration, this showcase provides practical examples with clean, readable code that follows 
              Flutter best practices. Each widget is carefully documented with real-world use cases.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;