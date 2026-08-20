import { RefreshCw, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <div className="flex flex-col sm:flex-row items-end gap-4 p-5 bg-card text-card-foreground rounded-2xl shadow-sm border border-border">
      <div className="flex flex-col gap-2 w-full sm:w-auto">
        <Label htmlFor="startDate">Từ ngày</Label>
        <Input type="date" id="startDate" className="w-full sm:w-[180px]" />
      </div>

      <div className="flex flex-col gap-2 w-full sm:w-auto">
        <Label htmlFor="endDate">Đến ngày</Label>
        <Input type="date" id="endDate" className="w-full sm:w-[180px]" />
      </div>
      {/* ô tìm kiếm tên KH */}

      <div className="flex flex-col gap-2 w-full sm:w-auto">
        <Label htmlFor="customerName">Tên KH</Label>
        <Input placeholder="Nhập tên KH" className="w-full sm:w-[180px]" />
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
        className="w-full sm:w-auto cursor-pointer bg-green-600"
      >
        <RefreshCw className="size-4" />
        <span>Update</span>
      </Button>
    </div>
  );
}
