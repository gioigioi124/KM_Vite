import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RefreshCw, Check, ChevronsUpDown } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";

interface HeaderProps {
  fromDate: string;
  toDate: string;
  customerId?: string | null;
  onFromDateChange: (date: string) => void;
  onToDateChange: (date: string) => void;
  onCustomerChange?: (customerId: string | null) => void;
  onCheckPromo?: () => void;
  onUpdate: () => void;
  loading?: boolean;
}

export function Header({
  fromDate,
  toDate,
  customerId,
  onFromDateChange,
  onToDateChange,
  onCustomerChange,
  onCheckPromo,
  onUpdate,
  loading,
}: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [customers, setCustomers] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);

  // Debounced search effect
  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      if (searchQuery.trim().length >= 2) {
        setSearching(true);
        const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";
        try {
          const res = await fetch(`${baseUrl}/api/customers/search?q=${encodeURIComponent(searchQuery)}`);
          if (res.ok) {
            const json = await res.json();
            if (json.status === 'success') {
              setCustomers(json.data);
            }
          }
        } catch (err) {
          console.error(err);
        } finally {
          setSearching(false);
        }
      } else {
        setCustomers([]);
      }
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const selectedCustomer = customerId ? customers.find(c => c.Ma_Dt === customerId) || { Ma_Dt: customerId, Ten_Dt: customerId } : null;

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-end bg-card p-4 rounded-md border border-border shadow-sm shrink-0">
      <div className="flex flex-col gap-2 w-full sm:w-auto">
        <Label htmlFor="startDate">Từ Ngày</Label>
        <Input 
          type="date" 
          id="startDate" 
          className="w-full sm:w-[180px]" 
          value={fromDate}
          onChange={(e) => onFromDateChange(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-2 w-full sm:w-auto">
        <Label htmlFor="endDate">Đến Ngày</Label>
        <Input 
          type="date" 
          id="endDate" 
          className="w-full sm:w-[180px]" 
          value={toDate}
          onChange={(e) => onToDateChange(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2 w-full sm:w-auto flex-1">
        <Label>Khách Hàng</Label>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            render={
              <Button
                variant="outline"
                role="combobox"
                aria-expanded={open}
                className="w-full justify-between"
              />
            }
          >
            {selectedCustomer ? (
              <span className="truncate">{selectedCustomer.Ten_Dt} ({selectedCustomer.Ma_Dt})</span>
            ) : (
              <span className="text-muted-foreground">Tìm kiếm khách hàng...</span>
            )}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </PopoverTrigger>
          <PopoverContent className="w-[400px] p-0" align="start">
            <Command shouldFilter={false}>
              <CommandInput 
                placeholder="Nhập mã, tên hoặc địa chỉ..." 
                value={searchQuery}
                onValueChange={setSearchQuery}
              />
              <CommandList>
                <CommandEmpty>
                  {searching ? "Đang tìm kiếm..." : "Không tìm thấy khách hàng."}
                </CommandEmpty>
                <CommandGroup>
                  {customers.map((customer) => (
                    <CommandItem
                      key={customer.Ma_Dt}
                      value={customer.Ma_Dt}
                      onSelect={(currentValue) => {
                        const newId = currentValue === customerId ? null : currentValue;
                        if (onCustomerChange) {
                          onCustomerChange(newId);
                        }
                        setOpen(false);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          customerId === customer.Ma_Dt ? "opacity-100" : "opacity-0"
                        )}
                      />
                      <div className="flex flex-col overflow-hidden">
                        <span className="font-medium truncate">{customer.Ten_Dt}</span>
                        <span className="text-xs text-muted-foreground truncate">{customer.Ma_Dt} - {customer.Dia_Chi}</span>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>

      <Button
        size="sm"
        variant="gradient"
        className="w-full sm:w-auto cursor-pointer"
        onClick={() => {
          if (onCustomerChange) onCustomerChange(null);
          setSearchQuery("");
        }}
      >
        <span>Bỏ chọn KH</span>
      </Button>

      <Button
        size="sm"
        variant="secondary"
        className="w-full sm:w-auto cursor-pointer"
        onClick={onCheckPromo}
      >
        <span>Kiểm Tra KM</span>
      </Button>

      <Button
        size="sm"
        variant="gradient"
        className="w-full sm:w-auto cursor-pointer bg-green-600 hover:bg-green-700"
        onClick={onUpdate}
        disabled={loading}
      >
        <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
        <span>{loading ? "Đang tải..." : "Update"}</span>
      </Button>
    </div>
  );
}
