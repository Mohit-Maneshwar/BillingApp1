import React, { useState, useRef } from "react";

const BillForm = ({ addItem }) => {
    const [qty, setQty] = useState("");
    const [price, setPrice] = useState("");
    const qtyRef = useRef();
    const priceRef = useRef();

    const handleQtyKey = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            priceRef.current.focus();
        }
    };

    const handlePriceKey = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            if (qty && price) {
                const amount = parseFloat(qty) * parseFloat(price);
                addItem({
                    name: "General Item",
                    qty,
                    price,
                    amount,
                });
                setQty("");
                setPrice("");
                qtyRef.current.focus();
            }
        }
    };

    return (
        <div className="flex flex-col sm:flex-col gap-1 bg-blue-100 p-4 rounded-lg w-full max-w-[320px] sm:max-w-md">
            <input
                ref={qtyRef}
                type="number"
                placeholder="Quantity"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                onKeyDown={handleQtyKey}
                className="w-full  p-3 rounded-lg text-black border border-gray-300 focus:outline-none focus:border-[#000080]"
            /> <br />
            <input
                ref={priceRef}
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                onKeyDown={handlePriceKey}
                className="w-full p-3 rounded-lg text-black border border-gray-300 focus:outline-none focus:border-[#000080]"
            />
        </div>
    );
};

export default BillForm;
