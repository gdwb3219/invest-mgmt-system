import React, { createContext, useContext, useState } from "react";

const SheetContext = createContext(null);

export function SheetProvider({ children }) {
  const [selectedSheetId, setSelectedSheetId] = useState(null);
  const [versions, setVersions] = useState([]);

  const value = {
    selectedSheetId,
    setSelectedSheetId,
    versions,
    setVersions,
  };

  return (
    <SheetContext.Provider value={value}>{children}</SheetContext.Provider>
  );
}

export function useSheetContext() {
  const ctx = useContext(SheetContext);
  if (!ctx) {
    throw new Error("useSheetContext must be used within a SheetProvider");
  }
  return ctx;
}


