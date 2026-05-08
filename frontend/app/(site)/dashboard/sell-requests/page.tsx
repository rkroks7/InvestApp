"use client";

import { useEffect, useState } from "react";
import { Heading } from "@/components/ui";

/* ---------- types ---------- */
type Holding = {
  id: string;
  company: string;
  shares: number;
  price: string;
};

type SellRequest = {
  id: string;
  company: string;
  shares: number;
  price: string;
  status: "Pending" | "Completed";
};

export default function SellRequests() {
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [requests, setRequests] = useState<SellRequest[]>([]);
  const [selected, setSelected] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(0);

  /* ---------- load data ---------- */
  useEffect(() => {
    const storedPortfolio = localStorage.getItem("portfolio");
    const storedRequests = localStorage.getItem("sell_requests");

    if (storedPortfolio) {
      setHoldings(JSON.parse(storedPortfolio));
    }

    if (storedRequests) {
      setRequests(JSON.parse(storedRequests));
    }
  }, []);

  /* ---------- create request ---------- */
  const handleSell = () => {
    if (!selected || quantity <= 0) {
      alert("Please select stock and quantity");
      return;
    }

    const stock = holdings.find((h) => h.id === selected);
    if (!stock) return;

    // ❌ Prevent duplicate pending request
    const alreadyPending = requests.some(
      (r) => r.company === stock.company && r.status === "Pending"
    );

    if (alreadyPending) {
      alert("Sell request already pending for this stock");
      return;
    }

    // ❌ Check shares
    if (quantity > stock.shares) {
      alert("Not enough shares");
      return;
    }

    // ✅ Create request
    const newRequest: SellRequest = {
      id: Date.now().toString(),
      company: stock.company,
      shares: quantity,
      price: stock.price,
      status: "Pending",
    };

    const updated = [newRequest, ...requests];

    localStorage.setItem("sell_requests", JSON.stringify(updated));
    setRequests(updated);

    setQuantity(0);
    setSelected("");
  };

  const handleCancel = (id: string) => {
  const updated = requests.filter((r) => r.id !== id);

  localStorage.setItem("sell_requests", JSON.stringify(updated));
  setRequests(updated);
    };

  /* ---------- UI ---------- */
  return (
    <section className="p-6 space-y-6">

      {/* HEADER */}
      <Heading as="h3" className="text-themeTeal">
        Sell Requests
      </Heading>

      {/* CREATE REQUEST */}
      <div className="bg-white p-4 rounded space-y-4">

        <h4 className="font-semibold text-themeTeal">
          Create Sell Request
        </h4>

        {/* STOCK SELECT */}
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="w-full border border-gray-300 bg-white text-black rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-themeTeal"
        >
          <option value="">Select Stock</option>

          {holdings.map((h) => {
            const isPending = requests.some(
              (r) => r.company === h.company && r.status === "Pending"
            );

            return (
              <option key={h.id} value={h.id} disabled={isPending}>
                {h.company} ({h.shares} shares) {isPending ? " - Pending" : ""}
              </option>
            );
          })}
        </select>

        {/* QUANTITY */}
        <input
          type="number"
          placeholder="Enter quantity"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="w-full border border-gray-300 bg-white text-black placeholder-gray-400 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-themeTeal"
        />

        {/* BUTTON */}
        <button
          onClick={handleSell}
          className="w-full bg-themeTeal text-white py-2 rounded hover:bg-themeSkyBlue transition duration-300"
        >
          Submit Sell Request
        </button>

      </div>

      {/* REQUEST LIST */}
      <div className="bg-white p-4 rounded">

        <h4 className="font-semibold text-themeTeal mb-3">
          Your Sell Requests
        </h4>

        {requests.length === 0 ? (
          <p className="text-themeTealLighter text-sm">
            No requests yet
          </p>
        ) : (
          <table className="w-full text-left text-sm">

            <thead>
              <tr className="border-b text-themeTealLighter">
                <th className="py-2">Company</th>
                <th>Shares</th>
                <th>Price</th>
                <th>Status</th>
                <th>Action</th> {/* 🔥 NEW */}
              </tr>
            </thead>

            <tbody>
              {requests.map((r) => (
                <tr key={r.id} className="border-b text-themeTeal">

                  <td className="py-2">{r.company}</td>
                  <td>{r.shares}</td>
                  <td>{r.price}</td>

                  <td
                    className={
                      r.status === "Pending"
                        ? "text-yellow-600"
                        : "text-green-600"
                    }
                  >
                    {r.status}
                  </td>

                  {/* 🔥 NEW COLUMN */}
                  <td>
                    {r.status === "Pending" && (
                      <button
                        onClick={() => handleCancel(r.id)}
                        className="text-red-500 hover:text-red-700 text-xs"
                      >
                        Cancel
                      </button>
                    )}
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        )}

      </div>

    </section>
  );
}