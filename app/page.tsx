"use client";

import { useEffect, useState, useRef } from "react";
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
  Database,
  Loader2,
  Sparkles,
  Send,
  X,
  MessageSquare,
} from "lucide-react";

interface TripInfo {
  title: string;
  subtitle: string;
  duration: string;
  accommodation: string;
  route_outbound: string;
  route_inbound: string;
}

interface Activity {
  id: number;
  day_number: number;
  day_date: string;
  day_title: string;
  day_route: string;
  sort_order: number;
  time_range: string;
  title: string;
  description: string;
  map_label?: string;
  map_url?: string;
  note?: string;
  is_charging: boolean;
  charging_info?: string;
  option_group?: string;
  option_label?: string;
  is_selected: boolean;
}

interface ChecklistItem {
  id: number;
  label: string;
  is_checked: boolean;
}

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  updated?: boolean;
}

export default function TripPage() {
  const [tripInfo, setTripInfo] = useState<TripInfo | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);
  const [selectedDay, setSelectedDay] = useState<number | "all">("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // State cho khung chat Gemini
  const [chatOpen, setChatOpen] = useState(false);
  const [inputMsg, setInputMsg] = useState("");
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Chào bạn! Mình là trợ lý Gemini cho chuyến đi Pù Luông bằng VinFast VF8. Bạn có thể hỏi về trạm sạc, quán ăn, thời tiết, hoặc yêu cầu mình sửa/thêm trực tiếp lịch trình và checklist nhé.",
    },
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const fetchTripData = async () => {
    try {
      const res = await fetch("/api/trip");
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setTripInfo(data.tripInfo);
        setActivities(data.activities || []);
        setChecklist(data.checklist || []);
      }
    } catch {
      setError("Lỗi kết nối máy chủ");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTripData();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, chatOpen]);

  const toggleCheck = async (item: ChecklistItem) => {
    const nextState = !item.is_checked;
    setChecklist((prev) =>
      prev.map((c) => (c.id === item.id ? { ...c, is_checked: nextState } : c))
    );
    await fetch("/api/trip", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "toggle_checklist",
        id: item.id,
        is_checked: nextState,
      }),
    });
  };

  const handleSelectOption = async (optionGroup: string, activityId: number) => {
    setActivities((prev) =>
      prev.map((act) =>
        act.option_group === optionGroup
          ? { ...act, is_selected: act.id === activityId }
          : act
      )
    );
    await fetch("/api/trip", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "select_option",
        option_group: optionGroup,
        id: activityId,
      }),
    });
  };

  const handleSendChat = async (e?: React.FormEvent, presetPrompt?: string) => {
    e?.preventDefault();
    const text = (presetPrompt ?? inputMsg).trim();
    if (!text || sending) return;

    setMessages((prev) => [...prev, { role: "user", text }]);
    if (!presetPrompt) setInputMsg("");
    setSending(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();

      if (data.error) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", text: `Lỗi: ${data.error}` },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            text: data.reply,
            updated: data.dbUpdated,
          },
        ]);
        if (data.dbUpdated) {
          await fetchTripData();
        }
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Không thể kết nối tới trợ lý Gemini." },
      ]);
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-emerald-800 gap-2">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span className="text-sm font-medium">Đang tải lịch trình từ Neon Database...</span>
      </div>
    );
  }

  if (error || !tripInfo) {
    return (
      <div className="max-w-xl mx-auto mt-16 p-6 bg-red-50 border border-red-200 rounded-2xl text-red-900 text-sm">
        <p className="font-bold mb-1">Chưa kết nối được cơ sở dữ liệu Neon</p>
        <p>{error || "Vui lòng kiểm tra biến môi trường DATABASE_URL trên Vercel."}</p>
      </div>
    );
  }

  const daysMap = new Map<
    number,
    { day: number; date: string; title: string; route: string; items: Activity[] }
  >();

  activities.forEach((act) => {
    if (!daysMap.has(act.day_number)) {
      daysMap.set(act.day_number, {
        day: act.day_number,
        date: act.day_date,
        title: act.day_title,
        route: act.day_route,
        items: [],
      });
    }
    daysMap.get(act.day_number)!.items.push(act);
  });

  const allDays = Array.from(daysMap.values());
  const filteredDays =
    selectedDay === "all"
      ? allDays
      : allDays.filter((d) => d.day === selectedDay);

  return (
    <main className="max-w-4xl mx-auto px-4 py-8 sm:py-12 pb-24">
      {/* Header Banner */}
      <header className="bg-emerald-900 text-white rounded-2xl p-6 sm:p-8 shadow-lg mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-emerald-800/80 text-emerald-100 text-xs font-medium px-3 py-1 rounded-full">
              <Calendar className="w-3.5 h-3.5" />
              {tripInfo.duration}
            </span>
            <span className="no-print inline-flex items-center gap-1 bg-teal-800/80 text-teal-100 text-xs font-medium px-2.5 py-1 rounded-full">
              <Database className="w-3 h-3" />
              Neon + Gemini
            </span>
          </div>
          <div className="no-print flex items-center gap-2">
            <button
              onClick={() => setChatOpen(true)}
              className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-semibold px-3 py-1.5 rounded-lg transition shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Hỏi / Sửa với Gemini
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition"
            >
              <Printer className="w-3.5 h-3.5" />
              In / Lưu PDF
            </button>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
          {tripInfo.title}
        </h1>
        <p className="text-emerald-100 text-sm sm:text-base mb-6">
          {tripInfo.subtitle}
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
                {tripInfo.accommodation}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Car className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-emerald-300 block font-medium">Cung đường (VinFast VF8):</span>
              <span className="block">Đi: {tripInfo.route_outbound}</span>
              <span className="block mt-0.5">Về: {tripInfo.route_inbound}</span>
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
        {allDays.map((d) => (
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
        {filteredDays.map((dayPlan) => {
          const renderedGroups = new Set<string>();

          return (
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
                {dayPlan.items.map((act) => {
                  let groupOptions: Activity[] = [];
                  if (act.option_group) {
                    if (renderedGroups.has(act.option_group)) return null;
                    renderedGroups.add(act.option_group);
                    groupOptions = dayPlan.items.filter(
                      (i) => i.option_group === act.option_group
                    );
                  }

                  const activeAct =
                    groupOptions.length > 0
                      ? groupOptions.find((o) => o.is_selected) || groupOptions[0]
                      : act;

                  return (
                    <div key={activeAct.id} className="relative pl-8">
                      <span
                        className={`absolute left-0 top-1.5 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          activeAct.is_charging
                            ? "bg-teal-100 border-teal-600"
                            : "bg-emerald-100 border-emerald-600"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            activeAct.is_charging ? "bg-teal-700" : "bg-emerald-700"
                          }`}
                        />
                      </span>

                      {groupOptions.length > 1 && (
                        <div className="no-print mb-2.5 inline-flex flex-wrap gap-1.5 bg-stone-100 p-1 rounded-lg border border-stone-200">
                          {groupOptions.map((opt) => (
                            <button
                              key={opt.id}
                              onClick={() =>
                                handleSelectOption(opt.option_group!, opt.id)
                              }
                              className={`text-xs px-2.5 py-1 rounded-md font-medium transition ${
                                opt.id === activeAct.id
                                  ? "bg-white text-emerald-800 shadow-sm"
                                  : "text-stone-600 hover:text-stone-900"
                              }`}
                            >
                              {opt.option_label || opt.title}
                            </button>
                          ))}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                          <Clock className="w-3 h-3" />
                          {activeAct.time_range}
                        </span>
                        {activeAct.is_charging && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 bg-teal-100/80 border border-teal-200 px-2 py-0.5 rounded">
                            <Zap className="w-3 h-3 text-teal-600 fill-teal-600" />
                            Điểm sạc VF8
                          </span>
                        )}
                        <h3 className="font-semibold text-stone-900 text-base">
                          {activeAct.title}
                        </h3>
                      </div>

                      <p className="text-stone-600 text-sm leading-relaxed">
                        {activeAct.description}
                      </p>

                      {activeAct.charging_info && (
                        <div className="mt-2.5 flex items-start gap-2 bg-teal-50 text-teal-950 text-xs p-3 rounded-lg border border-teal-200">
                          <Zap className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">
                            {activeAct.charging_info}
                          </span>
                        </div>
                      )}

                      {activeAct.map_url && (
                        <div className="no-print mt-2.5">
                          <a
                            href={activeAct.map_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition ${
                              activeAct.is_charging
                                ? "text-teal-800 bg-teal-50/70 hover:bg-teal-100 border-teal-300"
                                : "text-sky-700 bg-sky-50 hover:bg-sky-100 border-sky-200/80"
                            }`}
                          >
                            <Navigation
                              className={`w-3.5 h-3.5 ${
                                activeAct.is_charging
                                  ? "text-teal-600"
                                  : "text-sky-600"
                              }`}
                            />
                            Mở bản đồ: {activeAct.map_label || "Xem vị trí"}
                            <ExternalLink className="w-3 h-3 opacity-70" />
                          </a>
                        </div>
                      )}

                      {activeAct.note && (
                        <div className="mt-2.5 flex items-start gap-2 bg-amber-50 text-amber-900 text-xs p-2.5 rounded-lg border border-amber-200/70">
                          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <span>{activeAct.note}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Interactive Checklist */}
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200">
        <h2 className="text-lg font-bold text-stone-900 mb-1">
          Danh sách việc cần chuẩn bị trước chuyến đi
        </h2>
        <p className="text-xs text-stone-500 mb-4">
          Tự động đồng bộ trạng thái lên Neon Database khi bạn tích chọn
        </p>

        <ul className="space-y-2.5">
          {checklist.map((item) => (
            <li
              key={item.id}
              onClick={() => toggleCheck(item)}
              className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-stone-50 cursor-pointer transition select-none"
            >
              {item.is_checked ? (
                <CheckSquare className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <Square className="w-5 h-5 text-stone-400 shrink-0 mt-0.5" />
              )}
              <span
                className={`text-sm ${
                  item.is_checked ? "line-through text-stone-400" : "text-stone-700"
                }`}
              >
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Floating Gemini Assistant Button */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          className="no-print fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-emerald-800 hover:bg-emerald-700 text-white px-4 py-3 rounded-full shadow-xl border border-emerald-600 transition"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span className="text-sm font-medium">Trợ lý Gemini</span>
        </button>
      )}

      {/* Gemini Chat Drawer */}
      {chatOpen && (
        <div className="no-print fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] sm:w-96 bg-white rounded-2xl shadow-2xl border border-stone-200 flex flex-col overflow-hidden max-h-[80vh]">
          <div className="bg-emerald-900 text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span className="font-semibold text-sm">Trợ lý Lịch Trình Gemini</span>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              className="text-emerald-200 hover:text-white p-1 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3.5 overflow-y-auto space-y-3 flex-1 bg-stone-50 min-h-[260px]">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  m.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed max-w-[88%] ${
                    m.role === "user"
                      ? "bg-emerald-700 text-white rounded-br-sm"
                      : "bg-white text-stone-800 border border-stone-200 rounded-bl-sm shadow-sm"
                  }`}
                >
                  {m.text}
                </div>
                {m.updated && (
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
                    <Database className="w-3 h-3" />
                    Đã lưu thay đổi vào Neon DB
                  </span>
                )}
              </div>
            ))}
            {sending && (
              <div className="flex items-center gap-2 text-xs text-stone-500 pl-1">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-700" />
                <span>Gemini đang xử lý...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Gợi ý nhanh */}
          <div className="px-3 py-2 bg-white border-t border-stone-100 flex gap-1.5 overflow-x-auto">
            <button
              type="button"
              onClick={() =>
                handleSendChat(undefined, "Gợi ý quán ăn trưa ngon ở Bản Lác cho trẻ nhỏ")
              }
              className="shrink-0 text-[11px] bg-stone-100 hover:bg-stone-200 text-stone-700 px-2.5 py-1 rounded-full transition"
            >
              Quán ăn Bản Lác?
            </button>
            <button
              type="button"
              onClick={() =>
                handleSendChat(
                  undefined,
                  "Thêm việc mang sạc dự phòng và áo mưa vào checklist"
                )
              }
              className="shrink-0 text-[11px] bg-stone-100 hover:bg-stone-200 text-stone-700 px-2.5 py-1 rounded-full transition"
            >
              + Thêm vào checklist
            </button>
          </div>

          <form
            onSubmit={handleSendChat}
            className="p-2.5 bg-white border-t border-stone-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              placeholder="Hỏi đáp hoặc yêu cầu sửa lịch trình..."
              className="flex-1 text-xs sm:text-sm bg-stone-100 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
            <button
              type="submit"
              disabled={sending || !inputMsg.trim()}
              className="bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white p-2 rounded-xl transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
