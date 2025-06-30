"use client";

import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
  Pagination,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/src/store";
import {
  setEditedRow,
  updateRow,
  clearEditedRows,
  deleteRow,
  TableRow as RowType,
} from "@/src/store/tableSlice";
import { useMemo, useState, useEffect } from "react";
import { ArrowDownward, ArrowUpward } from "@mui/icons-material";
import { FiTrash2 } from "react-icons/fi";
import { FiSearch } from "react-icons/fi";
import EditableCell from "./EditTableCell";

export default function DataTable() {
  const dispatch = useDispatch();
  const { data, columns, editedRows } = useSelector(
    (state: RootState) => state.table
  );
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const [rowToDelete, setRowToDelete] = useState<string | null>(null);
  const rowsPerPage = 10;

  const visibleColumns = columns.filter((col) => col.visible);

  const filteredData = useMemo(() => {
    const lower = search.toLowerCase();
    return data.filter((row) =>
      visibleColumns.some((col) =>
        String(row[col.key]).toLowerCase().includes(lower)
      )
    );
  }, [search, data, visibleColumns]);

  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;
    return [...filteredData].sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortKey, sortOrder]);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    return sortedData.slice(start, end);
  }, [sortedData, page]);

  useEffect(() => {
    setPage(1);
  }, [search, sortKey, sortOrder]);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  const handleSaveAll = () => {
    Object.values(editedRows).forEach((row: RowType) => {
      dispatch(updateRow(row));
    });
    dispatch(clearEditedRows());
  };

  const handleCancelAll = () => {
    dispatch(clearEditedRows());
  };

  return (
    <div className="w-full max-w-6xl mx-auto mt-12 px-4">
      <h2 className="text-4xl sm:text-5xl font-extrabold mb-8 text-center tracking-tight">
        <span className="inline-block bg-gradient-to-r from-blue-500 to-blue-400 text-transparent bg-clip-text drop-shadow-sm">
          Dynamic Data Table
        </span>
      </h2>
      <p className="text-center text-gray-500 text-base mb-4">
        Effortlessly manage, edit, and organize your data in style.
      </p>

      <div className="mb-6 flex items-center gap-3 bg-white rounded-lg shadow-sm px-4 py-2 border border-gray-200">
        <FiSearch className="text-gray-400 text-xl" />
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400"
        />
      </div>

      <TableContainer
        component={Paper}
        className="overflow-x-auto rounded-2xl shadow-lg border border-gray-100"
        elevation={0}
      >
        <Table className="min-w-full bg-white">
          <TableHead>
            <TableRow className="bg-gradient-to-r from-blue-50 to-blue-100">
              {visibleColumns.map((col) => (
                <TableCell
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className="font-semibold text-base text-gray-700 py-3 px-5 cursor-pointer select-none transition hover:text-blue-600"
                  align="left"
                >
                  <div className="flex items-center gap-1">
                    {col.label}
                    {sortKey === col.key ? (
                      sortOrder === "asc" ? (
                        <ArrowUpward
                          fontSize="small"
                          className="text-blue-500"
                        />
                      ) : (
                        <ArrowDownward
                          fontSize="small"
                          className="text-blue-500"
                        />
                      )
                    ) : (
                      <span className="opacity-0">
                        <ArrowUpward fontSize="small" />
                      </span>
                    )}
                  </div>
                </TableCell>
              ))}
              <TableCell
                className="font-semibold text-base text-gray-700 py-3 px-5"
                align="center"
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedData.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={visibleColumns.length + 1}
                  className="text-center py-8 text-gray-400 text-lg"
                >
                  No matching data found
                </TableCell>
              </TableRow>
            ) : (
              paginatedData.map((row) => (
                <TableRow
                  key={row.id}
                  className="hover:bg-blue-50/60 transition cursor-pointer"
                  onDoubleClick={() => dispatch(setEditedRow(row))}
                >
                  {visibleColumns.map((col) => (
                    <TableCell key={col.key} className="py-3 px-5">
                      <EditableCell
                        rowId={row.id}
                        columnKey={col.key}
                        value={row[col.key]}
                      />
                    </TableCell>
                  ))}
                  <TableCell className="py-3 px-5 text-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setRowToDelete(row.id);
                      }}
                      className="rounded-full p-2 hover:bg-red-50 transition"
                      title="Delete"
                    >
                      <FiTrash2 className="text-red-500 text-lg" />
                    </button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <div className="mt-8 flex justify-center">
        <Pagination
          count={Math.ceil(sortedData.length / rowsPerPage)}
          page={page}
          onChange={(_, value) => setPage(value)}
          shape="rounded"
          variant="outlined"
          color="primary"
        />
      </div>

      {Object.keys(editedRows).length > 0 && (
        <div className="flex justify-center gap-6 mt-8">
          <Button
            variant="contained"
            color="success"
            onClick={handleSaveAll}
            className="!rounded-full !px-8 !py-2 !text-base !shadow-md"
          >
            Save All
          </Button>
          <Button
            variant="outlined"
            color="secondary"
            onClick={handleCancelAll}
            className="!rounded-full !px-8 !py-2 !text-base"
          >
            Cancel All
          </Button>
        </div>
      )}

      <Dialog
        open={!!rowToDelete}
        onClose={() => setRowToDelete(null)}
        PaperProps={{
          className: "rounded-2xl p-2",
        }}
      >
        <DialogTitle className="font-bold text-lg text-red-600 flex items-center gap-2">
          <FiTrash2 className="text-xl" /> Confirm Delete
        </DialogTitle>
        <DialogContent className="text-gray-700">
          Are you sure you want to delete this row? This action cannot be
          undone.
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRowToDelete(null)} variant="outlined">
            Cancel
          </Button>
          <Button
            onClick={() => {
              if (rowToDelete) dispatch(deleteRow(rowToDelete));
              setRowToDelete(null);
            }}
            color="error"
            variant="contained"
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
