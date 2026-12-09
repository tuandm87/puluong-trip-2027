"use client";

import { useState } from "react";
import {
  Car,
  Calendar,
  MapPin,
  Home,
  CheckSquare,
  Square,
  Printer,
  AlertCircle,
  Clock,
  Navigation,
  ExternalLink,
  Zap,
} from "lucide-react";
import { TRIP_INFO, ITINERARY, CHECKLIST_ITEMS } from "../data/itinerary";

export default function TripPage() {
  const [selectedDay, setSelectedDay] = useState<number | "all">("all");
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const filteredDays =
    selectedDay === "all"
      ? ITINERARY
      : ITINERARY.filter((d) => d.day === selectedDay);

  return (
    <main className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      {/* Header Banner */}
      <header className="bg-emerald-900 text-white rounded-2xl p-6 sm:p-8 shadow-lg mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <span className="inline-flex items-center gap-1.5 bg-emerald-800/80 text-emerald-100 text-xs font-medium px-3 py-1 rounded-full">
            <Calendar className="w-3.5 h-3.5" />
            {TRIP_INFO.duration}
          </span>
          <button
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition"
          >
            <Printer className="w-3.5 h-3.5" />
            In / Lưu PDF
          </button>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
          {TRIP_INFO.title}
        </h1>
        <p className="text-emerald-100 text-sm sm:text-base mb-6">
          {TRIP_INFO.subtitle}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm bg-emerald-950/50 p-4 rounded-xl border border-emerald-800">
          <div className="flex items-start gap-2.5">
            <Home className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-emerald-300 block font-medium">Nơi lưu trú:</span>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Halora+Puluong+Retreat+Ban+Don"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-emerald-500/60 hover:text-emerald-200 inline-flex items-center gap-1"
              >
                {TRIP_INFO.accommodation}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Car className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-emerald-300 block font-medium">Cung đường (VinFast VF8):</span>
              <span className="block">Đi: {TRIP_INFO.routeOutbound}</span>
              <span className="block mt-0.5">Về: {TRIP_INFO.routeInbound}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="no-print flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setSelectedDay("all")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            selectedDay === "all"
              ? "bg-emerald-700 text-white shadow-sm"
              : "bg-white text-stone-600 hover:bg-stone-100 border border-stone-200"
          }`}
        >
          Tất cả 3 ngày
        </button>
        {ITINERARY.map((d) => (
          <button
            key={d.day}
            onClick={() => setSelectedDay(d.day)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              selectedDay === d.day
                ? "bg-emerald-700 text-white shadow-sm"
                : "bg-white text-stone-600 hover:bg-stone-100 border border-stone-200"
            }`}
          >
            Ngày {d.day} ({d.date.split(", ")[1]})
          </button>
        ))}
      </div>

      {/* Itinerary Timeline */}
      <div className="space-y-8 mb-10">
        {filteredDays.map((dayPlan) => (
          <section
            key={dayPlan.day}
            className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200"
          >
            <div className="border-b border-stone-100 pb-4 mb-5">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded">
                  Ngày {dayPlan.day} • {dayPlan.date}
                </span>
                <span className="text-xs text-stone-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-stone-400" />
                  {dayPlan.route}
                </span>
              </div>
              <h2 className="text-xl font-bold text-stone-900 mt-2">
                {dayPlan.title}
              </h2>
            </div>

            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px before:h-full before:w-0.5 before:bg-stone-200">
              {dayPlan.activities.map((act, index) => (
                <div key={index} className="relative pl-8">
                  <span
                    className={`absolute left-0 top-1.5 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      act.isCharging
                        ? "bg-teal-100 border-teal-600"
                        : "bg-emerald-100 border-emerald-600"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        act.isCharging ? "bg-teal-700" : "bg-emerald-700"
                      }`}
                    />
                  </span>

                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                      <Clock className="w-3 h-3" />
                      {act.time}
                    </span>
                    {act.isCharging && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 bg-teal-100/80 border border-teal-200 px-2 py-0.5 rounded">
                        <Zap className="w-3 h-3 text-teal-600 fill-teal-600" />
                        Điểm sạc VF8
                      </span>
                    )}
                    <h3 className="font-semibold text-stone-900 text-base">
                      {act.title}
                    </h3>
                  </div>

                  <p className="text-stone-600 text-sm leading-relaxed">
                    {act.description}
                  </p>

                  {act.chargingInfo && (
                    <div className="mt-2.5 flex items-start gap-2 bg-teal-50 text-teal-950 text-xs p-3 rounded-lg border border-teal-200">
                      <Zap className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{act.chargingInfo}</span>
                    </div>
                  )}

                  {act.mapUrl && (
                    <div className="no-print mt-2.5">
                      <a
                        href={act.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition ${
                          act.isCharging
                            ? "text-teal-800 bg-teal-50/70 hover:bg-teal-100 border-teal-300"
                            : "text-sky-700 bg-sky-50 hover:bg-sky-100 border-sky-200/80"
                        }`}
                      >
                        <Navigation
                          className={`w-3.5 h-3.5 ${
                            act.isCharging ? "text-teal-600" : "text-sky-600"
                          }`}
                        />
                        Mở bản đồ: {act.mapLabel || "Xem vị trí"}
                        <ExternalLink className="w-3 h-3 opacity-70" />
                      </a>
                    </div>
                  )}

                  {act.note && (
                    <div className="mt-2.5 flex items-start gap-2 bg-amber-50 text-amber-900 text-xs p-2.5 rounded-lg border border-amber-200/70">
                      <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{act.note}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Interactive Checklist */}
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200">
        <h2 className="text-lg font-bold text-stone-900 mb-1">
          Danh sách việc cần chuẩn bị trước chuyến đi
        </h2>
        <p className="text-xs text-stone-500 mb-4">
          Click vào từng mục để đánh dấu hoàn thành
        </p>

        <ul className="space-y-2.5">
          {CHECKLIST_ITEMS.map((item, idx) => {
            const isChecked = !!checkedItems[idx];
            return (
              <li
                key={idx}
                onClick={() => toggleCheck(idx)}
                className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-stone-50 cursor-pointer transition select-none"
              >
                {isChecked ? (
                  <CheckSquare className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-5 h-5 text-stone-400 shrink-0 mt-0.5" />
                )}
                <span
                  className={`text-sm ${
                    isChecked ? "line-through text-stone-400" : "text-stone-700"
                  }`}
                >
                  {item}
                </span>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
