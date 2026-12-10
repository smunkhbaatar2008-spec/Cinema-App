"use client";

import { usePickMoment } from "@/hooks/hook";
import { MovieDetailDateTime } from "./MovieDetailDateTime";
import { SeatSection } from "./SeatSection";

type BookingSectionProps = {
  movieId: number;
  hall: string;
  times: string[];
};

export const BookingSection = ({ movieId, hall, times }: BookingSectionProps) => {
  const moment = usePickMoment();
  const { selectedDate, selectedTime } = moment;

  const dateLabel = new Date(`${selectedDate}T00:00:00Z`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

  return (
    <div className="flex flex-col gap-12">
      <MovieDetailDateTime times={times} {...moment} />

      <SeatSection key={`${selectedDate}-${selectedTime}`} hall={hall} dateLabel={dateLabel} time={selectedTime} />
    </div>
  );
};
