import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ComponentCard from "@/components/ComponentCard";
import ComponentSidebar from "@/components/ComponentSidebar";
import { widgets } from "@/data/flutter_widgets_exports";

const SingleComponent = () => {
  const { componentId } = useParams<{ componentId: string }>();
  const navigate = useNavigate();

  const widget = widgets.find(w => w.id === componentId);

  useEffect(() => {
    // If component not found, redirect to first component
    if (!widget && widgets.length > 0) {
      navigate(`/components/${widgets[0].id}`, { replace: true });
    }
  }, [widget, navigate]);

  if (!widget) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <ComponentSidebar currentComponentId={componentId} />
        <main className="flex-1 container max-w-4xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              {widget.name}
            </h1>
            <p className="text-lg text-muted-foreground">
              {widget.description}
            </p>
          </div>
          <ComponentCard widget={widget} showTitle={false} />
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default SingleComponent;