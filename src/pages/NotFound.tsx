import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home, Phone, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center max-w-md mx-auto px-4">
        {/* Logo */}
        <div className="flex items-center justify-center space-x-2 mb-8">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
            <Heart className="w-7 h-7 text-primary-foreground" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">MediCare Plus</h3>
            <p className="text-xs text-muted-foreground">Healthcare Excellence</p>
          </div>
        </div>

        {/* 404 Content */}
        <div className="medical-card p-8">
          <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-foreground mb-4">Page Not Found</h2>
          <p className="text-muted-foreground mb-8">
            The page you're looking for doesn't exist. It might have been moved, 
            deleted, or you entered the wrong URL.
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="btn-medical">
              <a href="/">
                <Home className="w-4 h-4 mr-2" />
                Back to Home
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="tel:(555)123-2273">
                <Phone className="w-4 h-4 mr-2" />
                Call for Help
              </a>
            </Button>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mt-8 text-sm text-muted-foreground">
          <p>Need immediate medical assistance?</p>
          <p className="font-medium text-destructive">Emergency: (555) 911-HELP</p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;