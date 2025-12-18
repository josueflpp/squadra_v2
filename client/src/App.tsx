import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/lib/sidebar-context";
import NotFound from "@/pages/not-found";
import Projects from "@/pages/Projects";
import Team from "@/pages/Team";
import BoardView from "@/pages/BoardView";

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <Redirect to="/projects" />} />
      <Route path="/projects" component={Projects} />
      <Route path="/team" component={Team} />
      <Route path="/board/:id" component={BoardView} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SidebarProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </SidebarProvider>
    </QueryClientProvider>
  );
}

export default App;
