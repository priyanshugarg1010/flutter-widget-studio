import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { categories, widgets } from "@/data/flutter_widgets_exports";

interface ComponentSidebarProps {
  currentComponentId?: string;
}

const ComponentSidebar = ({ currentComponentId }: ComponentSidebarProps) => {
  const groupedWidgets = categories.reduce((acc, category) => {
    acc[category] = widgets.filter(widget => widget.category === category);
    return acc;
  }, {} as Record<string, typeof widgets>);

  return (
    <aside className="w-64 border-r bg-card/50 sticky top-0 h-screen">
      <div className="p-4 border-b">
        <h2 className="text-lg font-semibold">Components</h2>
        <p className="text-sm text-muted-foreground">
          {widgets.length} total components
        </p>
      </div>
      
      <ScrollArea className="h-[calc(100vh-80px)]">
        <div className="p-4 space-y-6">
          {categories.map((category) => (
            <div key={category}>
              <div className="flex items-center gap-2 mb-3">
                <h3 className="font-medium text-sm uppercase tracking-wide text-muted-foreground">
                  {category}
                </h3>
                <Badge variant="secondary" className="text-xs">
                  {groupedWidgets[category]?.length || 0}
                </Badge>
              </div>
              <div className="space-y-1">
                {groupedWidgets[category]?.map((widget) => (
                  <Link
                    key={widget.id}
                    to={`/components/${widget.id}`}
                    className={`block p-2 rounded-md text-sm transition-colors hover:bg-muted/50 ${
                      currentComponentId === widget.id 
                        ? "bg-muted text-foreground font-medium" 
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {widget.name}
                  </Link>
                ))}
              </div>
              {category !== categories[categories.length - 1] && (
                <Separator className="mt-4" />
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
};

export default ComponentSidebar;