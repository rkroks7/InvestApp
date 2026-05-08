"use client";

import Image from "next/image";
import { Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import Link from "next/link";

/* ---------- types ---------- */
export type ProductItem = {
  id: string;
  company_name: string;
  logo: string;
  price: number;
  price_change: number;
  teaser: string;
  short_description: string;
  analysis: string;
  createdAt?: string;
  updatedAt?: string;
};

/* ---------- list with pagination ---------- */
export function ProductList({
  items,
  onWishlist,
  pageSize = 10,
  initialPage = 1,
  showWishlist = true,
}: {
  items: ProductItem[];
  onWishlist?: (id: string) => void;
  pageSize?: number;
  initialPage?: number;
  showWishlist?: boolean;
}) {
  const [page, setPage] = useState(initialPage);

  const totalPages = Math.max(1, Math.ceil((items?.length || 0) / pageSize));
  const pageSafe = Math.min(Math.max(1, page), totalPages);
  const start = (pageSafe - 1) * pageSize;

  const view = useMemo(
    () => items.slice(start, start + pageSize),
    [items, start, pageSize]
  );

  if (!items?.length) return null;

  return (
    <div className="space-y-4">
      {view.map((p) => (
        <ProductRow
          key={p.id}
          item={p}
          onWishlist={onWishlist}
          showWishlist={showWishlist}
        />
      ))}

      <Pagination
        page={pageSafe}
        totalPages={totalPages}
        onChange={(p) => setPage(p)}
      />
    </div>
  );
}

/* ---------- pagination ---------- */
function Pagination({
  page,
  totalPages,
  onChange,
  maxButtons = 5,
}: {
  page: number;
  totalPages: number;
  onChange: (p: number) => void;
  maxButtons?: number;
}) {
  if (totalPages <= 1) return null;

  const half = Math.floor(maxButtons / 2);
  let start = Math.max(1, page - half);
  const end = Math.min(totalPages, start + maxButtons - 1);

  if (end - start + 1 < maxButtons) {
    start = Math.max(1, end - maxButtons + 1);
  }

  const nums = [];
  for (let i = start; i <= end; i++) nums.push(i);

  return (
    <nav className="flex items-center justify-between gap-2 pt-2">
      <button
        onClick={() => onChange(Math.max(1, page - 1))}
        className="inline-flex items-center gap-1 rounded-sm border px-3 py-1.5 text-sm disabled:opacity-40"
        disabled={page === 1}
      >
        <ChevronLeft className="h-4 w-4" /> Prev
      </button>

      <div className="flex gap-1">
        {nums.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`px-2 py-1 rounded ${
              n === page ? "bg-themeTeal text-white" : "border"
            }`}
          >
            {n}
          </button>
        ))}
      </div>

      <button
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        className="inline-flex items-center gap-1 rounded-sm border px-3 py-1.5 text-sm disabled:opacity-40"
        disabled={page === totalPages}
      >
        Next <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}

/* ---------- product row ---------- */
function ProductRow({
  item,
  onWishlist,
  showWishlist = true,
}: {
  item: ProductItem;
  onWishlist?: (id: string) => void;
  showWishlist?: boolean;
}) {
  const pos = item.price_change >= 0;

  return (
    <article className="w-full rounded-xl bg-themeTealWhite p-4">
      <div className="flex items-center justify-between">

        {/* LEFT SECTION */}
        <div className="flex items-center gap-4 min-w-0">
          <Image
            src={item.logo}
            alt={item.company_name}
            width={60}
            height={60}
            className="rounded"
          />

          <div className="min-w-0">
            <Link
              href={`/discover-details?stock=${item.id}`}
              className="font-semibold text-themeTeal"
            >
              {item.company_name}
            </Link>

            <p className="text-sm text-themeTealLight truncate">
              {item.teaser}
            </p>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-6">

          {/* WISHLIST */}
          {showWishlist && (
            <WishBtn onClick={() => onWishlist?.(item.id)} />
          )}

          {/* PRICE COLUMN (ALIGNED) */}
          <div className="grid grid-cols-[auto_auto] items-center gap-x-6 text-sm font-semibold text-themeTeal min-w-[150px]">

            {/* PRICE */}
            <div className="text-right">
              ₹ {formatINR(item.price)}
            </div>

            {/* CHANGE */}
            <div className={`text-right ${pos ? "text-green-600" : "text-red-500"}`}>
              {pos ? "+" : ""}
              {formatINR(item.price_change)}
            </div>

          </div>
        </div>
      </div>
    </article>
  );
}

/* ---------- wishlist button ---------- */
function WishBtn({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1 bg-themeTealLight px-3 py-1 rounded text-white text-xs"
    >
      <Heart className="h-4 w-4" /> Add to Wishlist
    </button>
  );
}

/* ---------- utils ---------- */
function formatINR(n: number) {
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

export default ProductList;