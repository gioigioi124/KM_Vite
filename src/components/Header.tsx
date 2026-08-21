import { RefreshCw, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  fromDate: string;
  toDate: string;
  onFromDateChange: (val: string) => void;
  onToDateChange: (val: string) => void;
  onUpdate: () => void;
  loading: boolean;
}

export function Header({
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
  onUpdate,
  loading,
}: HeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row items-end gap-4 p-5 bg-card text-card-foreground rounded-2xl shadow-sm border border-border">
      <div className="flex flex-col gap-2 w-full sm:w-auto">
        <Label htmlFor="startDate">Từ ngày</Label>
        <Input 
          type="date" 
          id="startDate" 
          className="w-full sm:w-[180px]" 
          value={fromDate}
          onChange={(e) => onFromDateChange(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2 w-full sm:w-auto">
        <Label htmlFor="endDate">Đến ngày</Label>
        <Input 
          type="date" 
          id="endDate" 
          className="w-full sm:w-[180px]" 
          value={toDate}
          onChange={(e) => onToDateChange(e.target.value)}
        />
      </div>
      {/* ô tìm kiếm tên KH */}

      <div className="flex flex-col gap-2 w-full sm:w-auto flex-1">
        <Label htmlFor="customerName">Tên KH</Label>
        <Input placeholder="Nhập tên KH" className="w-full" />
      </div>
      {/* nút tìm kiếm */}
      <Button
        size="sm"
        variant="gradient"
        className="w-full sm:w-auto cursor-pointer"
      >
        <Search className="size-4" />
        <span>Tìm kiếm KH</span>
      </Button>
      {/* nút update dữ liệu */}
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
