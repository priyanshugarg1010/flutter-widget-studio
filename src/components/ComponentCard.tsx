import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CodeBlock from "./CodeBlock";
import { FlutterWidget } from "@/data/widgets";
import { baseUrl } from "@/lib/utils";

interface ComponentCardProps {
  widget: FlutterWidget;
  showTitle?: boolean;
}

const ComponentCard = ({ widget, showTitle = true }: ComponentCardProps) => {
  // Map widget IDs to their preview HTML files
  const getPreviewUrl = (widgetId: string): string | null => {
    const previewMap: Record<string, string> = {
      'elevated-button': `${baseUrl}/widgets/index.html`,
      'outlined-button': `${baseUrl}/widgets/index.html`,
      // Add more mappings as you create more Flutter widget previews
    };
    return previewMap[widgetId] || null;
  };

  const previewUrl = widget.previewUrl || getPreviewUrl(widget.id);

  return (
    <Card className="w-full">
      {showTitle && (
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold">{widget.name}</CardTitle>
            <Badge variant="secondary" className="text-xs">
              {widget.category}
            </Badge>
          </div>
          <CardDescription className="text-sm text-muted-foreground">
            {widget.description}
          </CardDescription>
        </CardHeader>
      )}
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Preview Section */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium pt-4 text-muted-foreground">Preview</h4>
            <div className="bg-muted rounded-lg p-6 min-h-[200px] flex items-center justify-center">
              {previewUrl ? (
                <iframe
                  src={previewUrl}
                  className="w-full h-full min-h-[200px] border-0 rounded"
                  title={`${widget.name} Preview`}
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                ></iframe>
              ) : (
                <div className="text-center text-muted-foreground">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <span className="text-primary text-xl">📱</span>
                  </div>
                  <p className="text-sm">Live preview coming soon</p>
                </div>
              )}
            </div>
          </div>

          {/* Code Section */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium pt-4 text-muted-foreground">Code</h4>
            <CodeBlock code={widget.code} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ComponentCard;