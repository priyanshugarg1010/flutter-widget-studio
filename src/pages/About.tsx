import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const About = () => {
  const technologies = [
    { name: "React", description: "UI library for building user interfaces" },
    { name: "TypeScript", description: "Type-safe JavaScript development" },
    { name: "Tailwind CSS", description: "Utility-first CSS framework" },
    { name: "Flutter Web", description: "For live widget previews" },
    { name: "Prism.js", description: "Syntax highlighting for code blocks" },
    { name: "IBM Plex Mono", description: "Developer-friendly monospace font" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container max-w-4xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            About This Project
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn more about the Flutter Widget Showcase and the technologies behind it.
          </p>
        </div>

        <div className="space-y-8">
          {/* Mission Statement */}
          <Card>
            <CardHeader>
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                The Flutter Widget Showcase was created to bridge the gap between Flutter documentation 
                and real-world implementation. We believe that seeing widgets in action, combined with 
                clean, copy-paste ready code, accelerates the learning process for Flutter developers 
                at all skill levels.
              </p>
              <p className="text-muted-foreground">
                Our goal is to provide a comprehensive, visually appealing reference that demonstrates 
                best practices in Flutter UI development while maintaining code quality and readability.
              </p>
            </CardContent>
          </Card>

          {/* Features */}
          <Card>
            <CardHeader>
              <CardTitle>Key Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold">Live Previews</h4>
                  <p className="text-sm text-muted-foreground">
                    See Flutter widgets rendered in real-time using Flutter Web technology.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Clean Code</h4>
                  <p className="text-sm text-muted-foreground">
                    Well-formatted, readable Dart code following Flutter best practices.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Easy Search</h4>
                  <p className="text-sm text-muted-foreground">
                    Find widgets quickly with search and category filtering.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Copy & Paste</h4>
                  <p className="text-sm text-muted-foreground">
                    One-click copying for immediate use in your Flutter projects.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Technology Stack */}
          <Card>
            <CardHeader>
              <CardTitle>Built With</CardTitle>
              <CardDescription>
                This project leverages modern web technologies to deliver a smooth developer experience.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {technologies.map((tech) => (
                  <div key={tech.name} className="flex items-start space-x-3 p-3 rounded-lg border">
                    <Badge variant="secondary" className="mt-0.5">
                      {tech.name}
                    </Badge>
                    <p className="text-sm text-muted-foreground flex-1">
                      {tech.description}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Contributing */}
          <Card>
            <CardHeader>
              <CardTitle>Contributing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                This project is open source and we welcome contributions from the Flutter community. 
                Whether you want to add new widgets, improve existing examples, or enhance the user 
                experience, your contributions are valuable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="outline" className="flex items-center">
                  <Github className="mr-2 h-4 w-4" />
                  View on GitHub
                </Button>
                <Button variant="outline" className="flex items-center">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Documentation
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;