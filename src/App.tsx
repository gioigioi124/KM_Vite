import { Header } from "./components/Header";
import { TestTable } from "./components/TestTable";

function App() {
  return (
    <div className="container mx-auto p-3  min-h-screen bg-background text-foreground">
      <div className="max-w-4xl space-y-6">
        <Header />
        <TestTable />
      </div>
    </div>
  );
}
export default App;
