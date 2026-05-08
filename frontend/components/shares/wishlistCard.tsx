"use client";

import { Heart } from "lucide-react";
import { Heading } from "../ui";
import { useEffect, useState } from "react";

type WatchItem = {
  id: string;
  name: string;
  sector: string;
  priceINR: number;
};

export default function WishlistCard({
  name,
  sector,
  priceINR,
}: {
  name: string;
  sector: string;
  priceINR: number;
}) {
  const [watchlist, setWatchlist] = useState<WatchItem[]>([]);
  const [isAdded, setIsAdded] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 🔹 Check login + load watchlist
  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    setIsLoggedIn(!!token);

    const stored = JSON.parse(localStorage.getItem("watchlist") || "[]");
    setWatchlist(stored);

    const exists = stored.some((item: WatchItem) => item.id === name);
    setIsAdded(exists);
  }, [name]);

  // 🔹 Add to watchlist
  const handleAdd = () => {
    if (!isLoggedIn) {
      alert("Please login to use watchlist");
      return;
    }

    if (isAdded) return;

    const newItem: WatchItem = {
      id: name,
      name,
      sector,
      priceINR,
    };

    const updated = [...watchlist, newItem];

    localStorage.setItem("watchlist", JSON.stringify(updated));
    setWatchlist(updated);
    setIsAdded(true);
  };

  // 🔹 Remove from watchlist
  const handleRemove = (id: string) => {
    if (!isLoggedIn) {
      alert("Please login to modify watchlist");
      return;
    }

    const updated = watchlist.filter((item) => item.id !== id);

    localStorage.setItem("watchlist", JSON.stringify(updated));
    setWatchlist(updated);

    if (id === name) {
      setIsAdded(false);
    }
  };

  return (
    <aside className="rounded-md bg-white p-5">
      <Heading as="h5" className="mb-3 leading-6 text-themeTeal font-semibold">
        WatchList
      </Heading>

      {/* Current Stock */}
      <div className="flex items-start justify-between border-t border-themeTealLighter pt-4">
        <div>
          <div className="font-semibold text-themeTeal">{name}</div>
          <div className="text-sm text-themeTealLight">{sector}</div>
        </div>
        <div className="font-semibold text-themeTeal">
          ₹ {formatINR(priceINR)}
        </div>
      </div>

      {/* Button */}
      <button
        type="button"
        onClick={handleAdd}
        disabled={!isLoggedIn || isAdded}
        className={`mt-4 w-full inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 font-semibold text-white transition duration-500 ${
          !isLoggedIn || isAdded
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-themeTeal hover:bg-themeSkyBlue"
        }`}
      >
        {!isLoggedIn
          ? "Login to use Watchlist 🔒"
          : isAdded
          ? "Added to Wishlist ✅"
          : "Add to Wishlist"}
        <Heart className="h-4 w-4" />
      </button>

      {/* 🔥 Show Watchlist */}
      {watchlist.length > 0 && (
        <div className="mt-5 border-t border-themeTealLighter pt-3">
          <h6 className="text-sm font-semibold text-themeTeal mb-2">
            Your Watchlist
          </h6>

          {watchlist.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center text-sm text-themeTealLight mb-2"
            >
              <div>
                <span>{item.name}</span>
                <span className="ml-2">
                  ₹{formatINR(item.priceINR)}
                </span>
              </div>

              {/* ❌ Remove Button */}
              <button
                onClick={() => handleRemove(item.id)}
                disabled={!isLoggedIn}
                className={`text-xs ${
                  !isLoggedIn
                    ? "text-gray-400 cursor-not-allowed"
                    : "text-red-500 hover:text-red-700"
                }`}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
}

function formatINR(n: number) {
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}