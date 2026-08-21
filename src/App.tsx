import { useState } from "react";
import { Header } from "./components/Header";
import { TestTable } from "./components/TestTable";
import type { OrderItem } from "./lib/types";

function App() {
  const [fromDate, setFromDate] = useState<string>("2026-08-21");
  const [toDate, setToDate] = useState<string>("2026-08-21");
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [data, setData] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const handleUpdate = async (selectedCustomerId?: string | null) => {
    const currentCustomerId = selectedCustomerId !== undefined ? selectedCustomerId : customerId;
    setLoading(true);
    try {
      const baseUrl =
        import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";
      
      let url = `${baseUrl}/api/orders?fromDate=${fromDate}&toDate=${toDate}`;
      if (currentCustomerId) {
        url += `&customerId=${currentCustomerId}`;
      }
      
      const res = await fetch(url);
      if (res.ok) {
        const json = await res.json();
        if (json.status === "success") {
          setData(json.data);
        } else {
          console.error("API error:", json.message);
        }
      } else {
        console.error("HTTP error:", res.status);
      }
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-background text-foreground p-4">
      <Header
        fromDate={fromDate}
        toDate={toDate}
        customerId={customerId}
        onFromDateChange={setFromDate}
        onToDateChange={setToDate}
        onCustomerChange={(id) => {
          setCustomerId(id);
          handleUpdate(id); // auto-fetch when customer is selected
        }}
        onUpdate={() => handleUpdate()}
        loading={loading}
      />
      <div className="flex-1 overflow-hidden mt-4">
        <TestTable data={data} loading={loading} />
      </div>
    </div>
  );
}
export default App;
