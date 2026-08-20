import { useState } from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
  cellSelectionFeature,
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

// 1. Define the data shape
type Person = {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  status: string;
};

// 2. Define a stable tableFeatures object with cellSelectionFeature
const features = tableFeatures({ cellSelectionFeature });

const helper = createColumnHelper<typeof features, Person>();

// 3. Create stable columns
const columns = helper.columns([
  helper.accessor("id", { header: "ID" }),
  helper.accessor("firstName", { header: "First Name" }),
  helper.accessor("lastName", { header: "Last Name" }),
  helper.accessor("age", { header: "Age" }),
  helper.accessor("status", { header: "Status" }),
]);

// 4. Stable initial data (out of render)
const EMPTY_DATA: Person[] = [
  { id: 1, firstName: "John", lastName: "Doe", age: 28, status: "Active" },
  { id: 2, firstName: "Jane", lastName: "Smith", age: 34, status: "Inactive" },
  { id: 3, firstName: "Alice", lastName: "Johnson", age: 45, status: "Active" },
  { id: 4, firstName: "Bob", lastName: "Brown", age: 19, status: "Pending" },
  { id: 5, firstName: "Charlie", lastName: "Davis", age: 52, status: "Active" },
];

export function TestTable() {
  const [data] = useState<Person[]>(EMPTY_DATA);

  // Initialize TanStack Table V9 using useTable
  const table = useTable({
    features,
    columns,
    data,
    getRowId: (row) => String(row.id),
  });

  return (
    <div className="rounded-md border border-border mt-6 bg-card text-card-foreground overflow-hidden">
      <Table className="select-none">
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id} className="border-b border-r last:border-r-0">
                  {header.isPlaceholder ? null : (
                    <table.FlexRender header={header} />
                  )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getAllCells().map((cell) => {
                  const edges = cell.getSelectionEdges();
                  const isSelected = cell.getIsSelected();
                  const isFocused = cell.getIsFocused();

                  return (
                    <TableCell 
                      key={cell.id}
                      onMouseDown={cell.getSelectionStartHandler()}
                      onMouseEnter={cell.getSelectionExtendHandler()}
                      className={cn(
                        "relative border-r border-b last:border-r-0 cursor-cell transition-colors duration-75",
                        isSelected ? "bg-primary/20" : "hover:bg-muted/50",
                        edges.top && "shadow-[inset_0_2px_0_hsl(var(--primary))]",
                        edges.bottom && "shadow-[inset_0_-2px_0_hsl(var(--primary))]",
                        edges.left && "shadow-[inset_2px_0_0_hsl(var(--primary))]",
                        edges.right && "shadow-[inset_-2px_0_0_hsl(var(--primary))]",
                        isFocused && "ring-2 ring-primary ring-inset z-10"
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
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

