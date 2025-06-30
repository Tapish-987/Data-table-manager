// src/store/tableSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type TableRow = {
  id: string;
  name: string;
  email: string;
  age: number;
  role: string;
  [key: string]: string | number; // for dynamic fields like Department/Location
};

export type ColumnConfig = {
  key: string;
  label: string;
  visible: boolean;
};

interface TableState {
  data: TableRow[];
  columns: ColumnConfig[];
  editedRows: { [id: string]: TableRow };
}

const initialState: TableState = {
  data: [],
  columns: [
    { key: "name", label: "Name", visible: true },
    { key: "email", label: "Email", visible: true },
    { key: "age", label: "Age", visible: true },
    { key: "role", label: "Role", visible: true },
  ],
  editedRows: {},
};

const tableSlice = createSlice({
  name: "table",
  initialState,
  reducers: {
    setTableData(state, action: PayloadAction<TableRow[]>) {
      state.data = action.payload;
    },
    addRow(state, action: PayloadAction<TableRow>) {
      state.data.push(action.payload);
    },
    deleteRow(state, action: PayloadAction<string>) {
      state.data = state.data.filter(row => row.id !== action.payload);
    },
    updateRow(state, action: PayloadAction<TableRow>) {
      const index = state.data.findIndex(row => row.id === action.payload.id);
      if (index !== -1) state.data[index] = action.payload;
    },
    toggleColumnVisibility(state, action: PayloadAction<string>) {
      const column = state.columns.find(col => col.key === action.payload);
      if (column) column.visible = !column.visible;
    },
    addColumn(state, action: PayloadAction<ColumnConfig>) {
      state.columns.push(action.payload);
    },
    setEditedRow(state, action: PayloadAction<TableRow>) {
      state.editedRows[action.payload.id] = action.payload;
    },
    clearEditedRows(state) {
      state.editedRows = {};
    },
  },
});

export const {
  setTableData,
  addRow,
  deleteRow,
  updateRow,
  toggleColumnVisibility,
  addColumn,
  setEditedRow,
  clearEditedRows,
} = tableSlice.actions;

export const tableReducer = tableSlice.reducer;
