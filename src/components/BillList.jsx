import React from "react";

const BillList = ({ items }) => {
    const total = items.reduce((sum, i) => sum + i.amount, 0);

    const date = new Date().toLocaleString();

    return (
        <div>
            <h2 className="text-center font-bold text-sm text-[#000080]">★ A General Store ★</h2>
            <p className="text-center text-xs text-gray-600">Date: {date}</p>
            <hr className="my-2 border-[#000080]" />
            <div className="w-full overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-[#000080] text-white">
                        <tr>
                            <th className="px-2 py-1 text-left">Item</th>
                            <th className="px-2 py-1 text-center">Qty</th>
                            <th className="px-2 py-1 text-center">Rate</th>
                            <th className="px-2 py-1 text-right">Amt</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((i, index) => (
                            <tr key={index} className="border-b border-gray-200">
                                <td className="px-2 py-1">{i.name}</td>
                                <td className="px-2 py-1 text-center">{i.qty}</td>
                                <td className="px-2 py-1 text-center">{i.price}</td>
                                <td className="px-2 py-1 text-right">{i.amount.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <hr className="my-2 border-[#000080]" />
            <p className="text-right font-bold text-[#000080]">Total: ₹{total.toFixed(2)}</p>
            <p className="text-center text-xs mt-2 text-gray-600">Thank You! Visit Again 🙏</p>
        </div>
    );
};

export default BillList;
