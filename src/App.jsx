import React, { useRef, useState } from "react";
import BillForm from "./components/BillForm";
import BillList from "./components/BillList";
import { useReactToPrint } from "react-to-print";

const App = () => {
  const [items, setItems] = useState([]);
  const printRef = useRef(null);

  const addItem = (item) => {
    setItems((prev) => [...prev, item]);
  };

  // ✅ Correct react-to-print setup
  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    documentTitle: "POS58 Bill",
    pageStyle: `
      @page { size: 58mm auto; margin: 0; }
      body { margin: 0; font-family: 'Courier New', monospace; font-size: 12px; }
      table { width: 100%; border-collapse: collapse; }
      td, th { padding: 2px; }
    `,
  });

  // ✅ Check printer connection (basic web check)
  const checkPrinterConnection = async () => {
    try {
      const printers = await navigator?.usb?.getDevices?.();
      if (!printers || printers.length === 0) {
        alert("⚠️ Please connect your POS58 Thermal Printer!");
        return false;
      }
      return true;
    } catch {
      alert("⚠️ Please connect your POS58 Thermal Printer!");
      return false;
    }
  };

  const onPrintClick = async () => {
    if (items.length === 0) {
      alert("🧾 Please add items before printing!");
      return;
    }

    const connected = await checkPrinterConnection();
    if (connected) {
      handlePrint();
    }
  };

  const clearBill = () => {
    setItems([]);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-5">
      <h1 className="text-2xl font-bold mb-4">🧾 POS58 Billing App</h1>

      <BillForm addItem={addItem} />

      {/* ✅ Bill area to print */}
      <div
        ref={printRef}
        className="print-area w-[230px] mt-5 bg-white text-black p-2 rounded"
      >
        <BillList items={items} />
      </div>

      {items.length > 0 && (
        <div className="flex gap-4 mt-5">
          <button
            onClick={onPrintClick}
            className="bg-green-500 active:scale-95 px-4 py-2 rounded hover:bg-green-600"
          >
            Print Bill
          </button>
          <button
            onClick={clearBill}
            className="bg-red-500 active:scale-95 px-4 py-2 rounded hover:bg-red-600"
          >
            New Bill
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
