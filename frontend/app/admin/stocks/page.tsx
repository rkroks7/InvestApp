'use client';

import React, { useState, useEffect } from 'react';

export default function StocksPage() {
  const [stocks, setStocks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  /* 🔥 SIMPLE FETCH (NO ADMIN API) */
  const fetchStocks = async () => {
    try {
      setLoading(true);

      const res = await fetch('/api/stocks'); // your normal API
      const data = await res.json();

      if (data.success) {
        setStocks(data.stocks || []);
      } else {
        console.error(data.message);
      }
    } catch (err) {
      console.error('Error fetching stocks:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStocks();
  }, []);

  /* 🔍 FILTER */
  const filteredStocks = stocks.filter((stock) =>
    stock.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6">

      {/* TITLE */}
      <h1 className="text-xl font-semibold text-themeTeal mb-4">
        Stocks
      </h1>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search stocks..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border px-3 py-2 rounded w-full mb-4 text-black"
      />

      {/* LOADING */}
      {loading && <p>Loading...</p>}

      {/* LIST */}
      {!loading && (
        <div className="space-y-3">
          {filteredStocks.map((stock, i) => (
            <div
              key={i}
              className="p-4 bg-white rounded shadow-sm flex justify-between"
            >
              <div>
                <p className="font-semibold text-black">
                  {stock.name || stock.company_name}
                </p>
                <p className="text-sm text-gray-500">
                  {stock.sector || '—'}
                </p>
              </div>

              <div className="text-right">
                <p className="font-semibold text-black">
                  ₹ {stock.price || stock.price_per_share || 0}
                </p>
                <p
                  className={`text-sm ${
                    stock.change >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {stock.change >= 0 ? '+' : ''}
                  ₹ {stock.change || 0}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filteredStocks.length === 0 && (
        <p className="text-gray-500">No stocks found</p>
      )}
    </div>
  );
}