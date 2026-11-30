"use client";

import React, { useMemo, useState } from "react";
import { JERSEYS, JerseyItem } from "@/data/jerseys";

interface CartItem {
  jersey: JerseyItem;
  size: string;
  qty: number;
}

const WHATSAPP_NUMBER = "62881082252979";
const SIZES = ["S", "M", "L", "XL"];

function formatRupiah(thousandValue: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(thousandValue * 1000);
}

export default function CatalogClient() {
  const [search, setSearch] = useState("");
  const [selectedLeague, setSelectedLeague] = useState("Semua Liga");
  const [priceFilter, setPriceFilter] = useState("all");
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc">("default");
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>({});
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const leagues = useMemo(() => {
    const unique = Array.from(new Set(JERSEYS.map((item) => item.league))).sort();
    return ["Semua Liga", ...unique];
  }, []);

  const filteredJerseys = useMemo(() => {
    return JERSEYS.filter((item) => {
      const matchLeague =
        selectedLeague === "Semua Liga" || item.league === selectedLeague;
      const q = search.toLowerCase().trim();
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.club.toLowerCase().includes(q) ||
        item.league.toLowerCase().includes(q);

      let matchPrice = true;
      if (priceFilter === "under-100") matchPrice = item.price < 100;
      else if (priceFilter === "100-105") matchPrice = item.price >= 100 && item.price <= 105;
      else if (priceFilter === "above-105") matchPrice = item.price > 105;

      return matchLeague && matchSearch && matchPrice;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return a.id - b.id;
    });
  }, [search, selectedLeague, priceFilter, sortBy]);

  const groupedByLeague = useMemo(() => {
    const map = new Map<string, JerseyItem[]>();
    for (const item of filteredJerseys) {
      if (!map.has(item.league)) map.set(item.league, []);
      map.get(item.league)!.push(item);
    }
    return Array.from(map.entries());
  }, [filteredJerseys]);

  const addToCart = (jersey: JerseyItem) => {
    const size = selectedSizes[jersey.id] || "L";
    setCart((prev) => {
      const idx = prev.findIndex(
        (c) => c.jersey.id === jersey.id && c.size === size
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], qty: updated[idx].qty + 1 };
        return updated;
      }
      return [...prev, { jersey, size, qty: 1 }];
    });
  };

  const updateQty = (id: number, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.jersey.id === id && c.size === size
            ? { ...c, qty: Math.max(0, c.qty + delta) }
            : c
        )
        .filter((c) => c.qty > 0)
    );
  };

  const totalItems = cart.reduce((acc, c) => acc + c.qty, 0);
  const totalPrice = cart.reduce((acc, c) => acc + c.jersey.price * c.qty, 0);

  const handleCheckoutWhatsApp = () => {
    if (cart.length === 0) return;
    const lines = cart.map(
      (c, i) =>
        `${i + 1}. ${c.jersey.name} (Size ${c.size}) x${c.qty} = ${formatRupiah(
          c.jersey.price * c.qty
        )}`
    );
    const message = [
      "Halo kak, saya mau order jersey dari Sukses sport.com:",
      "",
      ...lines,
      "",
      `Total (${totalItems} pcs): *${formatRupiah(totalPrice)}*`,
      "Mohon info ketersediaan stoknya ya kak.",
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#06080d] text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-blue-950/80 bg-[#050505]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-3">
            <img
              src="/logo-sukses-sport.png"
              alt="Sukses sport.com"
              className="h-11 w-auto object-contain sm:h-12"
            />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9BE526]">
                Football Kit Catalog
              </p>
              <p className="text-xs text-slate-400">
                {filteredJerseys.length} dari {JERSEYS.length} item tersedia
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative inline-flex items-center gap-2 rounded-xl bg-[#9BE526] px-4 py-2.5 text-sm font-bold text-[#050505] shadow-sm transition hover:bg-[#aeeF3d]"
          >
            <span>Keranjang</span>
            <span className="rounded-full bg-[#0A2E73] px-2 py-0.5 text-xs font-bold text-[#9BE526]">
              {totalItems}
            </span>
          </button>
        </div>

        {/* Search & Filters */}
        <div className="mx-auto max-w-6xl space-y-3 px-4 pb-4">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-4">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari klub atau jersey (mis. MU, Como, Barca)..."
              className="rounded-xl border border-[#14377a] bg-[#0e131f] px-3.5 py-2 text-sm text-white placeholder-slate-400 outline-none focus:border-[#9BE526] focus:ring-2 focus:ring-[#9BE526]/20 sm:col-span-2"
            />

            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              className="rounded-xl border border-[#14377a] bg-[#0e131f] px-3 py-2 text-sm text-slate-100 outline-none focus:border-[#9BE526]"
            >
              <option value="all">Semua Harga</option>
              <option value="under-100">Di bawah Rp 100.000</option>
              <option value="100-105">Rp 100.000 – Rp 105.000</option>
              <option value="above-105">Di atas Rp 105.000</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "default" | "price-asc" | "price-desc")}
              className="rounded-xl border border-[#14377a] bg-[#0e131f] px-3 py-2 text-sm text-slate-100 outline-none focus:border-[#9BE526]"
            >
              <option value="default">Urutkan: Liga & Klub</option>
              <option value="price-asc">Harga: Terendah - Tertinggi</option>
              <option value="price-desc">Harga: Tertinggi - Terendah</option>
            </select>
          </div>

          {/* League Pills */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {leagues.map((lg) => {
              const active = selectedLeague === lg;
              return (
                <button
                  key={lg}
                  onClick={() => setSelectedLeague(lg)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#9BE526] text-[#050505]"
                      : "border border-[#14377a]/70 bg-[#0d1424] text-slate-300 hover:border-[#9BE526]/60 hover:text-white"
                  }`}
                >
                  {lg}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Catalog */}
      <main className="mx-auto max-w-6xl px-4 py-6">
        {groupedByLeague.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#14377a] bg-[#0c101b] p-12 text-center">
            <p className="text-sm font-medium text-slate-400">
              Jersey tidak ditemukan. Coba ubah kata kunci atau filter liga.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {groupedByLeague.map(([leagueName, items]) => (
              <section key={leagueName}>
                <div className="mb-3 flex items-center justify-between border-b border-[#14377a] pb-2">
                  <h2 className="text-base font-bold text-white">
                    {leagueName}
                  </h2>
                  <span className="rounded-md bg-[#0A2E73] px-2.5 py-0.5 text-xs font-semibold text-[#9BE526]">
                    {items.length} item
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {items.map((item) => {
                    const currentSize = selectedSizes[item.id] || "L";
                    const hasValidImage = Boolean(item.image) && !brokenImages[item.id];

                    return (
                      <div
                        key={item.id}
                        className="group flex flex-col justify-between rounded-2xl border border-[#122a5c] bg-[#0c101b] p-4 shadow-sm transition hover:border-[#9BE526]/70"
                      >
                        <div>
                          <div className="relative mb-3 aspect-square w-full overflow-hidden rounded-xl border border-[#14377a]/60 bg-[#080b12]">
                            {hasValidImage ? (
                              <img
                                src={item.image}
                                alt={item.name}
                                loading="lazy"
                                onError={() =>
                                  setBrokenImages((prev) => ({
                                    ...prev,
                                    [item.id]: true,
                                  }))
                                }
                                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                              />
                            ) : (
                              <div className="flex h-full w-full flex-col items-center justify-center p-3 text-center">
                                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                  {item.club}
                                </span>
                                <span className="mt-1 text-xs font-bold text-slate-400">
                                  {item.name}
                                </span>
                              </div>
                            )}
                          </div>

                          <span className="inline-block rounded-md bg-[#0A2E73]/80 px-2 py-0.5 text-[11px] font-semibold text-blue-200">
                            {item.club}
                          </span>
                          <h3 className="mt-1.5 text-base font-bold text-white">
                            {item.name}
                          </h3>
                          <p className="mt-1 text-lg font-extrabold text-[#9BE526]">
                            {formatRupiah(item.price)}
                          </p>
                        </div>

                        <div className="mt-4 space-y-2.5">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs text-slate-400">Size:</span>
                            {SIZES.map((sz) => (
                              <button
                                key={sz}
                                type="button"
                                onClick={() =>
                                  setSelectedSizes((prev) => ({
                                    ...prev,
                                    [item.id]: sz,
                                  }))
                                }
                                className={`h-7 w-7 rounded-lg text-xs font-bold transition ${
                                  currentSize === sz
                                    ? "bg-[#0A2E73] text-[#9BE526] ring-1 ring-[#9BE526]"
                                    : "border border-[#14377a]/70 bg-[#080b12] text-slate-300 hover:border-[#1e4da8]"
                                }`}
                              >
                                {sz}
                              </button>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => addToCart(item)}
                            className="w-full rounded-xl bg-[#9BE526] py-2 text-xs font-bold text-[#050505] transition hover:bg-[#aeeF3d] active:scale-[0.99]"
                          >
                            + Tambah ke Keranjang
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      {/* Cart Drawer Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs">
          <div className="flex h-full w-full max-w-md flex-col border-l border-[#14377a] bg-[#0a0e18] text-slate-100 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#14377a] px-5 py-4">
              <h2 className="text-base font-bold text-white">
                Keranjang Belanja ({totalItems} pcs)
              </h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="rounded-lg px-2.5 py-1 text-sm font-medium text-slate-400 hover:bg-[#141c2f] hover:text-white"
              >
                Tutup
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <p className="py-16 text-center text-sm text-slate-400">
                  Belum ada jersey di keranjang.
                </p>
              ) : (
                <div className="space-y-3">
                  {cart.map((c) => (
                    <div
                      key={`${c.jersey.id}-${c.size}`}
                      className="flex items-center justify-between rounded-xl border border-[#122a5c] bg-[#0f1524] p-3"
                    >
                      <div>
                        <p className="text-sm font-bold text-white">
                          {c.jersey.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          Size {c.size} •{" "}
                          <span className="font-semibold text-[#9BE526]">
                            {formatRupiah(c.jersey.price)}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQty(c.jersey.id, c.size, -1)}
                          className="h-7 w-7 rounded-lg border border-[#14377a] bg-[#090d16] text-sm font-bold text-white hover:border-[#9BE526]"
                        >
                          -
                        </button>
                        <span className="w-5 text-center text-sm font-semibold text-white">
                          {c.qty}
                        </span>
                        <button
                          onClick={() => updateQty(c.jersey.id, c.size, 1)}
                          className="h-7 w-7 rounded-lg border border-[#14377a] bg-[#090d16] text-sm font-bold text-white hover:border-[#9BE526]"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="space-y-3 border-t border-[#14377a] bg-[#060911] p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Total Estimasi</span>
                  <span className="text-lg font-extrabold text-[#9BE526]">
                    {formatRupiah(totalPrice)}
                  </span>
                </div>
                <button
                  onClick={handleCheckoutWhatsApp}
                  className="w-full rounded-xl bg-[#9BE526] py-3 text-sm font-bold text-[#050505] shadow-sm transition hover:bg-[#aeeF3d]"
                >
                  Pesan Sekarang via WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
