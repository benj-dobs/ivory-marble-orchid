import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./App.css";
import Applications from "./Applications";
import Header from "./Header";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="App">
        <Header />
        <Applications />
      </div>
    </QueryClientProvider>
  );
}

export default App;
