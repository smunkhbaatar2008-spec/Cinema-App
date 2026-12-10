import { KeyboardEvent, useMemo, useState } from "react";

export const ROWS = ["A", "B", "C", "D", "E", "F"];
export const SEATS_PER_ROW = 10;
export const VIP_ROWS = ["A", "F"];
export const STANDARD_PRICE = 20000;
export const VIP_PRICE = 40000;
export const MAX_SEATS = 8;

export const seatId = (row: string, num: number) => `${row}${num}`;
export const isVip = (row: string) => VIP_ROWS.includes(row);
export const seatPrice = (id: string) =>
  isVip(id[0]) ? VIP_PRICE : STANDARD_PRICE;
export const formatPrice = (n: number) => `₮ ${n.toLocaleString("en-US")}`;

const NO_SEATS: string[] = [];

const compareSeats = (a: string, b: string) =>
  a[0] === b[0] ? Number(a.slice(1)) - Number(b.slice(1)) : a.localeCompare(b);

export const useSeatSelection = (takenSeats: string[] = NO_SEATS) => {
  const taken = useMemo(() => new Set(takenSeats), [takenSeats]);
  const [selected, setSelected] = useState<string[]>([]);

  const toggleSeat = (id: string) => {
    if (taken.has(id)) return;
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((s) => s !== id);
      if (prev.length >= MAX_SEATS) return prev;
      return [...prev, id];
    });
  };

  const total = selected.reduce((sum, id) => sum + seatPrice(id), 0);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const id = (e.target as HTMLElement).dataset.seat;
    if (!id) return;

    let row = ROWS.indexOf(id[0]);
    let col = Number(id.slice(1));

    if (e.key === "ArrowUp") row--;
    else if (e.key === "ArrowDown") row++;
    else if (e.key === "ArrowLeft") col--;
    else if (e.key === "ArrowRight") col++;
    else return;

    if (row < 0 || row >= ROWS.length || col < 1 || col > SEATS_PER_ROW) return;

    e.preventDefault();
    e.currentTarget
      .querySelector<HTMLElement>(`[data-seat="${seatId(ROWS[row], col)}"]`)
      ?.focus();
  };

  return {
    taken,
    selected: [...selected].sort(compareSeats),
    toggleSeat,
    total,
    handleKeyDown,
  };
};
