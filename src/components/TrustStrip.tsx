import { HomeMessages } from "@/lib/i18n";
import { RubElHizbMark } from "./GeometricMotifs";

export function TrustStrip({ items }: { items: HomeMessages["trust"] }) {
  return (
    <section className="bg-[#0B1713]/90">
      <div className="sanctuary-container grid grid-cols-2 divide-y divide-[#D8B467]/12 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:rtl:divide-x-reverse">
        {items.map((item) => (
          <div key={item.label} className="px-3 py-5 text-center sm:px-5 sm:py-6 sm:text-start lg:px-6 lg:py-7">
            <div className="inline-flex items-center gap-2">
              <RubElHizbMark className="h-3.5 w-3.5 shrink-0 text-[#D8B467]/80" />
              <span className="font-sacred block text-2xl font-bold text-[#E0B866] sm:text-3xl xl:text-4xl">
                {item.metric}
              </span>
            </div>
            <p className="mt-1 text-xs font-bold text-[#F2EFE9] sm:text-sm">{item.label}</p>
            <p className="mt-0.5 text-[11px] text-[#92A49B] sm:text-xs">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
