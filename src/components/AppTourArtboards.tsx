"use client";

import {
  BarChart3,
  Check,
  Compass,
  Moon,
  Sparkles,
  Volume2,
} from "lucide-react";
import { CityPrayerPreview, QUICK_CITIES } from "@/data/islamic-data";
import { HomeMessages } from "@/lib/i18n";
import { RubElHizbMark } from "./GeometricMotifs";

interface AppTourArtboardsProps {
  activeTabId: string;
  isAr: boolean;
  tour: HomeMessages["appTour"];
  activeCity: CityPrayerPreview;
  onSelectCity: (id: CityPrayerPreview["id"]) => void;
}

export function AppTourArtboards({
  activeTabId,
  isAr,
  tour,
  activeCity,
  onSelectCity,
}: AppTourArtboardsProps) {
  if (activeTabId === "quran") {
    return (
      <div className="rounded-3xl border border-[#D8B467]/30 bg-[#0B1411] p-5 text-[#EDEFEA] shadow-inner">
        <div className="mb-3 flex items-center justify-center gap-2 rounded-xl border border-[#D8B467]/45 bg-gradient-to-b from-[#216E5C] to-[#13473B] py-2 text-center text-xs font-bold text-[#FBF7EE]">
          <RubElHizbMark className="h-3 w-3 text-[#F2D184]" />
          <span>{tour.quranDemo.header}</span>
          <RubElHizbMark className="h-3 w-3 text-[#F2D184]" />
        </div>
        <p
          dir="rtl"
          className="font-sacred text-center text-base leading-[2.1]"
        >
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿١﴾ الْحَمْدُ لِلَّهِ رَبِّ
          الْعَالَمِينَ ﴿٢﴾ الرَّحْمَٰنِ الرَّحِيمِ ﴿٣﴾ مَالِكِ يَوْمِ
          الدِّينِ ﴿٤﴾
        </p>
        <div className="mt-3 flex items-center justify-between border-t border-[#D8B467]/20 pt-2 text-[10px] font-semibold text-[#92A49B]">
          <span>{tour.quranDemo.juz}</span>
          <span className="text-[#6EE7B7]">{tour.quranDemo.page}</span>
        </div>
      </div>
    );
  }

  if (activeTabId === "prayers") {
    return (
      <div className="rounded-3xl border border-[#E0B866]/35 bg-gradient-to-br from-[#0F2620] to-[#133B31] p-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] text-[#E0B866]">
              {isAr ? activeCity.nameAr : activeCity.nameEn}
            </span>
            <p className="text-sm font-bold">
              {isAr ? activeCity.qiblaAr : activeCity.qiblaEn}
            </p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E0B866]/45 bg-white/10">
            <Compass className="h-5 w-5 text-[#E0B866]" />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1 rounded-xl border border-[#D8B467]/25 bg-[#07130F]/75 p-1">
          {QUICK_CITIES.map((city) => (
            <button
              key={city.id}
              type="button"
              onClick={() => onSelectCity(city.id)}
              className={`min-h-11 rounded-lg px-2.5 py-1 text-[10px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B467] sm:min-h-8 ${
                city.id === activeCity.id
                  ? "bg-gradient-to-b from-[#E5C67E] to-[#C8A151] text-[#07141A]"
                  : "text-white/80 hover:bg-white/5 hover:text-[#E5C67E]"
              }`}
            >
              {isAr ? city.nameAr : city.nameEn}
            </button>
          ))}
        </div>

        <div className="mt-3.5 space-y-1.5 text-xs">
          {[
            [tour.prayerNames.fajr, activeCity.fajr],
            [tour.prayerNames.dhuhr, activeCity.dhuhr],
            [tour.prayerNames.asr, activeCity.asr],
            [tour.prayerNames.maghrib, activeCity.maghrib],
            [tour.prayerNames.isha, activeCity.isha],
          ].map(([p, tm]) => (
            <div
              key={String(p)}
              className="flex justify-between rounded-lg bg-black/20 px-3 py-1.5"
            >
              <span>{p}</span>
              <span className="font-latin font-semibold text-[#E0B866]">
                {tm}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeTabId === "worship") {
    return (
      <div className="rounded-3xl border border-[#D8B467]/35 bg-gradient-to-br from-[#0B1C17] to-[#112E26] p-5 text-[#F2EFE9]">
        <div className="flex items-center justify-between text-xs font-bold text-[#E0B866]">
          <span className="inline-flex items-center gap-1.5">
            <BarChart3 className="h-4 w-4" />
            <span>{tour.worshipDemo.header}</span>
          </span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-2xl border border-[#10B981]/35 bg-[#091914] p-2.5">
            <span className="font-latin block text-lg font-extrabold text-[#6EE7B7]">
              4/5
            </span>
            <span className="mt-0.5 block text-[10px] text-[#92A49B]">
              {tour.worshipDemo.prayersLabel}
            </span>
          </div>
          <div className="rounded-2xl border border-[#D8B467]/30 bg-[#091914] p-2.5">
            <span className="font-latin block text-lg font-extrabold text-[#F5DFA4]">
              33
            </span>
            <span className="mt-0.5 block text-[10px] text-[#92A49B]">
              {tour.worshipDemo.salawatLabel}
            </span>
          </div>
          <div className="rounded-2xl border border-[#2A8772]/35 bg-[#091914] p-2.5">
            <span className="font-latin block text-lg font-extrabold text-[#E0B866]">
              42%
            </span>
            <span className="mt-0.5 block text-[10px] text-[#92A49B]">
              {tour.worshipDemo.wirdLabel}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-2.5 text-[11px] font-medium text-[#A7F3D0]">
          <Check className="h-4 w-4 shrink-0 text-[#10B981]" />
          <span>{tour.worshipDemo.checkinHint}</span>
        </div>
      </div>
    );
  }

  if (activeTabId === "seasons") {
    return (
      <div className="rounded-3xl border border-[#E0B866]/35 bg-gradient-to-br from-[#121C29] via-[#102624] to-[#0D201B] p-5 text-[#F2EFE9]">
        <div className="flex items-center justify-between text-xs font-bold text-[#F5DFA4]">
          <span className="inline-flex items-center gap-1.5">
            <Moon className="h-4 w-4 text-[#E0B866]" />
            <span>{tour.seasonsDemo.header}</span>
          </span>
        </div>

        <div className="mt-4 space-y-2.5">
          <div className="flex items-center justify-between rounded-xl border border-[#D8B467]/30 bg-black/25 px-3.5 py-2.5 text-xs">
            <span className="inline-flex items-center gap-2 text-[#F5DFA4]">
              <Sparkles className="h-3.5 w-3.5 text-[#E0B866]" />
              <span>{tour.seasonsDemo.hijriAdjust}</span>
            </span>
            <span className="font-latin font-bold text-[#E0B866]">±4d</span>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5 text-xs">
            <span>{tour.seasonsDemo.suhoorLabel}</span>
            <span className="font-latin text-[#6EE7B7]">03:45 AM</span>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[#E0B866]/25 bg-[#1B5E4F]/25 px-3.5 py-2.5 text-xs font-semibold text-[#FBF7EE]">
            <span>{tour.seasonsDemo.eidLabel}</span>
            <Volume2 className="h-4 w-4 text-[#E0B866]" />
          </div>
        </div>
      </div>
    );
  }

  if (activeTabId === "mosques") {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-[#2A8772]/35 bg-[#091713] p-5 text-[#F2EFE9]">
        <svg
          aria-hidden="true"
          viewBox="0 0 240 150"
          className="mb-3 w-full rounded-2xl bg-[#07100D] p-2"
        >
          <path
            d="M10 40 L230 95 M60 10 L130 140 M180 15 L140 140"
            stroke="#1B322A"
            strokeWidth="5"
            fill="none"
          />
          <circle
            cx="120"
            cy="78"
            r="48"
            fill="none"
            stroke="#2A8772"
            strokeOpacity="0.35"
            strokeDasharray="3 4"
          />
          <circle
            cx="120"
            cy="78"
            r="30"
            fill="#1B5E4F"
            fillOpacity="0.18"
            stroke="#2A8772"
            strokeDasharray="4 3"
          />
          <circle cx="120" cy="78" r="6" fill="#2A8772" />
          <circle cx="152" cy="54" r="7" fill="#E0B866" />
          <circle cx="88" cy="100" r="6" fill="#E0B866" />
        </svg>
        <div className="rounded-xl border border-[#D8B467]/30 bg-[#12231D] p-3">
          <div className="flex items-center justify-between text-xs font-bold">
            <span>{tour.mosqueDemo.name}</span>
            <span className="text-[#E0B866]">{tour.mosqueDemo.distance}</span>
          </div>
          <p className="mt-0.5 text-[10px] text-[#92A49B]">
            {tour.mosqueDemo.walkTime}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-[#D8B467]/30 bg-[#0B1411] p-5 text-[#EDEFEA]">
      <span className="rounded-full bg-[#D8B467]/15 px-3 py-1 text-[10px] font-bold text-[#E0B866]">
        {tour.hadithDemo.book}
      </span>
      <p dir="rtl" className="font-sacred mt-3 text-base leading-[1.95]">
        «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا
        نَوَى...»
      </p>
      <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-[#12231D] px-3 py-2 text-xs">
        <span>{tour.hadithDemo.tasbeehLabel}</span>
        <span className="font-latin font-bold text-[#E0B866]">33 / 33</span>
      </div>
    </div>
  );
}
