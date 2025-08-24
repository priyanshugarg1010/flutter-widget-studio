import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ComponentCard from "@/components/ComponentCard";
import ComponentSidebar from "@/components/ComponentSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { categories, widgets } from "@/data/flutter_widgets_exports";

const Components = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Redirect to first component by default
  useEffect(() => {
    if (widgets.length > 0) {
      navigate(`/components/${widgets[0].id}`, { replace: true });
    }
  }, [navigate]);

  const filteredWidgets = useMemo(() => {
    return widgets.filter(widget => {
      const matchesSearch = widget.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           widget.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedCategory || widget.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <ComponentSidebar />
        <main className="flex-1 container max-w-6xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Flutter Components
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse our collection of Flutter widgets with live previews and ready-to-use code.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="space-y-6 mb-8">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search components..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(null)}
            >
              All
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            {filteredWidgets.length} component{filteredWidgets.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Component Grid */}
        <div className="space-y-8">
          {filteredWidgets.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center mx-auto mb-4">
                <Search className="h-6 w-6 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No components found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          ) : (
            filteredWidgets.map((widget) => (
              <ComponentCard key={widget.id} widget={widget} />
            ))
          )}
        </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Components;