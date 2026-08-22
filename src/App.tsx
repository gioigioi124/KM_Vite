import { useState } from "react";
import { Header } from "./components/Header";
import { TestTable } from "./components/TestTable";
import type { OrderItem, KMCheckResult } from "./lib/types";
import { checkPromotions } from "./lib/promo-checker";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AlertCircle, CheckCircle2 } from "lucide-react";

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

  const [isPromoOpen, setIsPromoOpen] = useState(false);
  const [promoResults, setPromoResults] = useState<KMCheckResult[]>([]);

  const handleCheckPromo = () => {
    const results = checkPromotions(data);
    setPromoResults(results);
    setIsPromoOpen(true);
  };

  return (
    <div className="h-screen w-full flex flex-col bg-background text-foreground p-4">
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
        onCheckPromo={handleCheckPromo}
        onUpdate={() => handleUpdate()}
        loading={loading}
      />
      <div className="flex-1 overflow-hidden mt-4">
        <TestTable data={data} loading={loading} />
      </div>

      <Dialog open={isPromoOpen} onOpenChange={setIsPromoOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Kết Quả Kiểm Tra Khuyến Mại</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 mt-4">
            {promoResults.length === 0 ? (
              <div className="flex items-center gap-2 text-green-600 bg-green-50 p-4 rounded-md">
                <CheckCircle2 className="size-5" />
                <span>Tuyệt vời! Không phát hiện lỗi khuyến mại nào trong các đơn hàng hiện tại.</span>
              </div>
            ) : (
              promoResults.map((res, i) => (
                <div key={i} className={`p-4 rounded-md border ${res.status === 'ERROR' ? 'border-red-200 bg-red-50' : 'border-green-200 bg-green-50'}`}>
                  <div className="font-semibold text-sm mb-2 flex items-center justify-between">
                    <span>
                      Hóa đơn: {res.hoaDon} - Khách: {res.tenKH} ({res.maKH})
                    </span>
                    <span className={res.status === 'ERROR' ? 'text-red-600' : 'text-green-600'}>
                      {res.status === 'ERROR' ? 'LỖI' : 'HỢP LỆ'}
                    </span>
                  </div>
                  <div className="text-sm space-y-1 mb-2">
                    <div><span className="font-medium">Quota Vimatt tối đa:</span> {res.expectedVimatt}</div>
                    <div><span className="font-medium">Vimatt đã tặng:</span> {res.actualVimatt}</div>
                  </div>
                  {res.details.length > 0 && (
                    <ul className="text-sm text-red-600 list-disc pl-5 space-y-1 mt-2">
                      {res.details.map((err, j) => (
                        <li key={j}>{err}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
export default App;
