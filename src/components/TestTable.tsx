import {
  createColumnHelper,
  tableFeatures,
  useTable,
  cellSelectionFeature,
  columnSizingFeature,
  columnResizingFeature,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { OrderItem } from "../lib/types";
import { Loader2 } from "lucide-react";

// 1. Define a stable tableFeatures object with cellSelectionFeature and columnSizingFeature
const features = tableFeatures({
  cellSelectionFeature,
  columnSizingFeature,
  columnResizingFeature,
});

const helper = createColumnHelper<typeof features, OrderItem>();

// 2. Create stable columns for all 16 SQL fields
const columns = helper.columns([
  helper.accessor("Ngay_Ct", {
    header: "Ngay_Ct",
    cell: ({ getValue }) => {
      const val = getValue();
      return val ? new Date(val).toLocaleDateString("vi-VN") : "";
    },
    size: 110,
    minSize: 110,
  }),
  helper.accessor("So_Ct", { header: "So_Ct", size: 90, minSize: 90 }),
  helper.accessor("DienGiai", { 
    header: "DienGiai", 
    size: 450, 
    minSize: 300,
    cell: ({ getValue }) => <span className="whitespace-pre">{getValue()}</span>
  }),
  helper.accessor("Ma_Vt", { header: "Ma_Vt", size: 165, minSize: 130 }),
  helper.accessor("Ma_Kho", { header: "Kho", size: 80, minSize: 80 }),
  helper.accessor("So_Luong", { header: "SL", size: 80, minSize: 80 }),
  helper.accessor("Gia", {
    header: "Gia",
    cell: ({ getValue }) => getValue()?.toLocaleString(),
    size: 110,
    minSize: 110,
  }),
  helper.accessor("Tien_Nt2", {
    header: "Tien_Nt2",
    cell: ({ getValue }) => getValue()?.toLocaleString(),
    size: 120,
    minSize: 120,
  }),
  helper.accessor("Tien", {
    header: "Tien",
    cell: ({ getValue }) => getValue()?.toLocaleString(),
    size: 80,
    minSize: 80,
  }),
  helper.accessor("Ma_Dt", { header: "Ma_Dt", size: 120, minSize: 120 }),
  helper.accessor("Ten_Dt", { header: "Ten_Dt", size: 200, minSize: 200 }),
  helper.accessor("Ma_Vm", { header: "Ma_Vm", size: 100, minSize: 100 }),
  helper.accessor("He_So8", { header: "HS", size: 70, minSize: 70 }),
  helper.accessor("UserName", { header: "User", size: 90, minSize: 90 }),
]);

interface TestTableProps {
  data: OrderItem[];
  loading?: boolean;
}

export function TestTable({ data, loading }: TestTableProps) {
  // Initialize TanStack Table V9 using useTable
  const table = useTable({
    features,
    columns,
    data,
    enableColumnResizing: true,
    columnResizeMode: "onChange",
    // Using index as fallback since no primary key is exposed from the view
    getRowId: (row, index) => `${row.So_Ct}_${index}`,
  });

  return (
    <Table
      className="select-none table-fixed border-separate border-spacing-0"
      style={{ width: table.getTotalSize() }}
      wrapperClassName="rounded-md border border-border bg-card text-card-foreground overflow-auto relative h-full"
    >
      <TableHeader className="sticky top-0 bg-muted/95 backdrop-blur z-20 shadow-sm">
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <TableHead
                key={header.id}
                style={{ width: header.getSize() }}
                className="relative border-b border-r last:border-r-0 whitespace-nowrap px-2 py-1 text-sm font-semibold text-foreground/80 bg-muted group overflow-hidden text-ellipsis"
              >
                {header.isPlaceholder ? null : (
                  <table.FlexRender header={header} />
                )}
                {header.column.getCanResize() && (
                  <div
                    onMouseDown={header.getResizeHandler()}
                    onTouchStart={header.getResizeHandler()}
                    className={cn(
                      "absolute right-0 top-0 h-full w-1 cursor-col-resize select-none touch-none bg-border transition-colors hover:bg-primary z-30",
                      header.column.getIsResizing()
                        ? "bg-primary w-2"
                        : "opacity-0 group-hover:opacity-100",
                    )}
                  />
                )}
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {loading ? (
          <TableRow>
            <TableCell colSpan={columns.length} className="h-64 text-center">
              <div className="flex flex-col items-center justify-center text-muted-foreground gap-2">
                <Loader2 className="size-8 animate-spin text-primary" />
                <p>Đang tải dữ liệu...</p>
              </div>
            </TableCell>
          </TableRow>
        ) : table.getRowModel().rows?.length ? (
          table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getAllCells().map((cell) => {
                const edges = cell.getSelectionEdges();
                const isSelected = cell.getIsSelected();
                const isFocused = cell.getIsFocused();

                return (
                  <TableCell
                    key={cell.id}
                    style={{ width: cell.column.getSize() }}
                    onMouseDown={cell.getSelectionStartHandler()}
                    onMouseEnter={cell.getSelectionExtendHandler()}
                    className={cn(
                      "relative border-r border-b last:border-r-0 cursor-cell transition-colors duration-75 whitespace-nowrap px-2 py-1 overflow-hidden text-ellipsis",
                      isSelected ? "bg-primary/20" : "hover:bg-muted/50",
                      edges.top && "shadow-[inset_0_2px_0_hsl(var(--primary))]",
                      edges.bottom &&
                        "shadow-[inset_0_-2px_0_hsl(var(--primary))]",
                      edges.left &&
                        "shadow-[inset_2px_0_0_hsl(var(--primary))]",
                      edges.right &&
                        "shadow-[inset_-2px_0_0_hsl(var(--primary))]",
                      isFocused && "ring-2 ring-primary ring-inset z-10",
                    )}
                  >
                    <table.FlexRender cell={cell} />
                  </TableCell>
                );
              })}
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell
              colSpan={columns.length}
              className="h-64 text-center text-muted-foreground"
            >
              Không có dữ liệu. Hãy chọn ngày và nhấn Update.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
