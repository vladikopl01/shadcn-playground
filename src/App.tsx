import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { DialogWithToast } from "./components/examples/dialog/dialog-with-toast";
import { ThemeToggle } from "./components/theme/theme-toggle";

const queryClient = new QueryClient();

const Header = () => (
  <header className="p-4 bg-background">
    <ThemeToggle />
  </header>
);

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <QueryClientProvider client={queryClient}>
        <Header />

        <div className="min-h-svh max-w-2xl mx-auto p-4 flex flex-col items-center justify-center">
          <DialogWithToast />
        </div>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
