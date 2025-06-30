"use client";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
  Tooltip,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { toggleColumnVisibility, addColumn } from "../store/tableSlice";
import { RootState } from "../store/index";
import { useState } from "react";
import { FiColumns, FiPlus } from "react-icons/fi";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function ColumnManager({ open, onClose }: Props) {
  const dispatch = useDispatch();
  const columns = useSelector((state: RootState) => state.table.columns);

  const [newKey, setNewKey] = useState("");
  const [newLabel, setNewLabel] = useState("");

  const handleToggle = (key: string) => {
    dispatch(toggleColumnVisibility(key));
  };

  const handleAddColumn = () => {
    if (!newKey.trim() || !newLabel.trim()) return;
    dispatch(
      addColumn({
        key: newKey.trim(),
        label: newLabel.trim(),
        visible: true,
      })
    );
    setNewKey("");
    setNewLabel("");
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      PaperProps={{
        className: "rounded-2xl p-2 bg-white",
      }}
    >
      <DialogTitle className="flex items-center gap-2 text-blue-700 font-bold text-xl">
        <FiColumns className="text-2xl" />
        Manage Columns
      </DialogTitle>
      <DialogContent>
        <div className="mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {columns.map((col) => (
              <FormControlLabel
                key={col.key}
                control={
                  <Checkbox
                    checked={col.visible}
                    onChange={() => handleToggle(col.key)}
                    color="primary"
                  />
                }
                label={
                  <span className="text-gray-700 font-medium">{col.label}</span>
                }
                className="rounded-lg px-2 py-1 hover:bg-blue-50 transition"
              />
            ))}
          </div>
        </div>

        <div className="border-t pt-6 mt-6">
          <h3 className="text-base font-semibold mb-3 text-gray-800 flex items-center gap-2">
            <FiPlus className="text-blue-500" /> Add New Column
          </h3>
          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <TextField
              label="Column Key"
              size="small"
              value={newKey}
              onChange={(e) => setNewKey(e.target.value)}
              className="flex-1"
              variant="outlined"
              inputProps={{
                className:
                  "rounded-lg bg-blue-50 focus:bg-white transition px-3 py-2 text-gray-800 text-sm",
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "0.75rem",
                  backgroundColor: "#eff6ff",
                  fontSize: "0.95rem",
                  padding: "0",
                  "&.Mui-focused": {
                    backgroundColor: "#fff",
                    boxShadow: "0 0 0 2px #3b82f6",
                    borderColor: "#3b82f6",
                  },
                },
                "& .MuiInputBase-input": {
                  padding: "8px 12px",
                },
              }}
            />
            <TextField
              label="Column Label"
              size="small"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              className="flex-1"
              variant="outlined"
              inputProps={{
                className:
                  "rounded-lg bg-blue-50 focus:bg-white transition px-3 py-2 text-gray-800 text-sm",
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "0.75rem",
                  backgroundColor: "#eff6ff",
                  fontSize: "0.95rem",
                  padding: "0",
                  "&.Mui-focused": {
                    backgroundColor: "#fff",
                    boxShadow: "0 0 0 2px #3b82f6",
                    borderColor: "#3b82f6",
                  },
                },
                "& .MuiInputBase-input": {
                  padding: "8px 12px",
                },
              }}
            />
            <Tooltip title="Add Column">
              <span>
                <Button
                  onClick={handleAddColumn}
                  variant="contained"
                  color="primary"
                  className="!rounded-full !px-6 !py-2 !text-base flex items-center gap-2"
                  disabled={!newKey.trim() || !newLabel.trim()}
                  startIcon={<FiPlus />}
                >
                  Add
                </Button>
              </span>
            </Tooltip>
          </div>
        </div>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={onClose}
          variant="outlined"
          className="!rounded-full !px-6 !py-2"
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
