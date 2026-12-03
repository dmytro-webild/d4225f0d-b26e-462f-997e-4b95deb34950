import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRight, Sparkle } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import FluidPanel from "@/components/kit/FluidPanel";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import MakroCounter from "@/components/kit/MakroCounter";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Figure = { value: number; prefix?: string; suffix?: string; decimals?: number };
type Metric = Figure & { label: string };
type Feature = Figure & { label: string; delta?: string; points?: number[]; progress?: number; variant?: "spark" | "bars" | "ring"; imageSrc?: string; imageAlt?: string };

type MetricsSparkTilesProps = {
  tag?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  primaryButton?: { text: string; href: string };
  items?: Metric[];
  feature?: Feature;
  className?: string;
};

const DEFAULT_ITEMS: Metric[] = [
  { value: 9, suffix: " hrs", label: "Back every week" },
  { value: 98, suffix: "%", label: "Projects delivered on time" },
  { value: 2000, suffix: "+", label: "Teams on board" },
  { value: 4.9, decimals: 1, suffix: "/5", label: "Average rating" },
];

const DEFAULT_FEATURE: Feature = {
  label: "Hours saved per team each year",
  value: 480,
  suffix: " hrs",
  delta: "+12.4%",
  points: [3, 4, 3.6, 5, 4.8, 6.2, 6, 7.4],
};

const format = ({ value, prefix = "", suffix = "", decimals = 0 }: Figure) =>
  `${prefix}${value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;

const SPARK_W = 320;
const SPARK_H = 64;
const SPARK_PAD = 6;

const sparkLine = (raw: number[] = []) => {
  const values = raw.filter(Number.isFinite);
  if (values.length < 2) return null;
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  const top = SPARK_PAD;
  const bottom = SPARK_H - SPARK_PAD;
  const pts = values.map((v, i): [number, number] => [
    SPARK_PAD + (i / (values.length - 1)) * (SPARK_W - SPARK_PAD * 2),
    bottom - ((v - min) / range) * (bottom - top),
  ]);
  const clampY = (y: number) => Math.min(bottom, Math.max(top, y));
  const f = (n: number) => n.toFixed(2);
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = clampY(p1[1] + (p2[1] - p0[1]) / 6);
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = clampY(p2[1] - (p3[1] - p1[1]) / 6);
    d += ` C${f(c1x)},${f(c1y)} ${f(c2x)},${f(c2y)} ${f(p2[0])},${f(p2[1])}`;
  }
  return { d, end: pts[pts.length - 1] };
};

const RING_R = 52;

export default function MetricsSparkTiles({
  tag = "Results",
  title = "Numbers that move. Results that last.",
  mutedTitle = "Results that last.",
  description = "Teams move faster, chase fewer updates and always know where every project stands.",
  primaryButton,
  items = DEFAULT_ITEMS,
  feature = DEFAULT_FEATURE,
  className,
}: MetricsSparkTilesProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();
  const inView = useInView(panelRef, { once: true, amount: 0.3 });
  const play = reduce || inView;
  const single = items.length < 2;
  const kind = feature?.variant ?? "spark";
  const spark = feature && kind !== "bars" && kind !== "ring" ? sparkLine(feature.points) : null;
  const bars = kind === "bars" ? (feature?.points ?? []).filter(Number.isFinite) : [];
  const barMax = Math.max(...bars, 1);
  const progress = Math.min(100, Math.max(0, feature?.progress ?? 75)) / 100;
  const deltaPill = feature?.delta ? (
    <motion.div
      initial={false}
      animate={play ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{ duration: reduce ? 0 : 0.5, ease, delay: 0.35 }}
      className="shrink-0 rounded-full bg-white px-2 py-0.5 text-black"
    >
      <MakroCounter value={feature.delta} className="whitespace-nowrap text-[length:var(--text-label)] tabular-nums" />
    </motion.div>
  ) : null;
  const follow = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  return (
    <section aria-label={title} className={cn("py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end lg:gap-12">
          <div className="min-w-0">
            {tag && (
              <motion.div {...follow(0)} className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-foreground/85">
                <Sparkle aria-hidden="true" size={12} fill="currentColor" />
                <p className="text-[length:var(--text-small)]">{tag}</p>
              </motion.div>
            )}
            <MutedAccentTitle text={title} muted={mutedTitle} as="h2" className="mt-5 max-w-[18ch] text-[length:var(--text-h1)] [overflow-wrap:anywhere]" />
          </div>
          {(description || primaryButton) && (
            <div className="min-w-0">
              {description && (
                <motion.p {...follow(0.12)} className="text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground">
                  {description}
                </motion.p>
              )}
              {primaryButton && (
                <motion.div {...follow(0.18)} className="mt-6">
                  <a href={primaryButton.href} className="btn-primary">
                    {primaryButton.text}
                    <ArrowRight aria-hidden="true" size={14} />
                  </a>
                </motion.div>
              )}
            </div>
          )}
        </div>

        <div className={cn("mt-[clamp(2rem,4vw,3.5rem)] grid gap-[var(--gap)]", feature && "lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]")}>
          <div className="min-w-0">
            <motion.ul
              initial={reduce ? false : "hide"}
              whileInView="show"
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              className={cn("grid h-full auto-rows-fr gap-[var(--gap)]", single ? "grid-cols-1" : "grid-cols-2", !feature && !single && "xl:grid-cols-4")}
            >
              {items.map((item, index) => (
                <li key={`${item.label}-${index}`} className="min-w-0">
                  <motion.div
                    variants={{ hide: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                    transition={{ duration: base, ease, delay: 0.1 + index * 0.06 }}
                    className="kit-card flex h-full min-h-[clamp(9.5rem,16vw,13rem)] flex-col justify-end p-[clamp(1rem,2.2vw,1.75rem)] [container-type:inline-size]"
                  >
                    <MakroCounter
                      value={format(item)}
                      srText={String(item.value)}
                      className="whitespace-nowrap text-[length:min(calc(var(--text-h1)*1.1),18cqi)] font-medium leading-none tracking-[-0.04em] tabular-nums"
                    />
                    <p className="mt-3 text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground [overflow-wrap:anywhere]">{item.label}</p>
                  </motion.div>
                </li>
              ))}
            </motion.ul>
          </div>

          {feature && (
            <div ref={panelRef} className="min-w-0">
              <motion.div
                initial={false}
                animate={{ clipPath: play ? "inset(0% 0% 0% 0% round 16px)" : "inset(48% 0% 48% 0% round 16px)" }}
                transition={{ duration: reduce ? 0 : 0.9, ease }}
                className="relative flex h-full min-h-[clamp(18rem,60vw,24rem)] items-center justify-center overflow-hidden rounded-[var(--radius-card)] p-[clamp(1rem,3vw,2rem)]"
              >
                <div className="absolute inset-0">
                  <FluidPanel seed={60} imageSrc={feature.imageSrc} imageAlt={feature.imageAlt} className="h-full w-full" />
                </div>
                <motion.div
                  initial={false}
                  animate={play ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
                  transition={{ duration: reduce ? 0 : base, ease, delay: 0.25 }}
                  className="relative w-full max-w-[22rem] rounded-[var(--radius)] border border-white/15 bg-black/30 p-[clamp(1rem,2vw,1.25rem)] text-white backdrop-blur-md [container-type:inline-size]"
                >
                  {kind === "ring" ? (
                    <>
                      <div className="relative mx-auto w-[min(11rem,70cqi)]">
                        <svg aria-hidden="true" viewBox="0 0 120 120" className="block h-auto w-full -rotate-90 text-white">
                          <circle cx="60" cy="60" r={RING_R} fill="none" stroke="currentColor" strokeWidth={8} className="opacity-15" />
                          <motion.circle
                            cx="60"
                            cy="60"
                            r={RING_R}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={8}
                            strokeLinecap="round"
                            initial={false}
                            animate={{ pathLength: play ? progress : 0, opacity: play && progress > 0 ? 1 : 0 }}
                            transition={{ pathLength: { duration: reduce ? 0 : 1.4, ease, delay: reduce ? 0 : 0.7 }, opacity: { duration: 0.2, delay: reduce ? 0 : 0.7 } }}
                          />
                        </svg>
                        <div className="absolute inset-0 grid place-items-center">
                          <MakroCounter
                            value={format(feature)}
                            srText={String(feature.value)}
                            className="whitespace-nowrap text-[length:min(var(--text-h3),11cqi)] font-medium leading-none tracking-[-0.04em] tabular-nums"
                          />
                        </div>
                      </div>
                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                        <p className="min-w-0 text-balance text-[length:var(--text-small)] text-white/75">{feature.label}</p>
                        {deltaPill}
                      </div>
                    </>
                  ) : (
                    <>
                    <div className="flex items-center justify-between gap-3">
                      <p className="min-w-0 text-balance text-[length:var(--text-small)] text-white/75">{feature.label}</p>
                      {deltaPill}
                    </div>
                    <MakroCounter
                      value={format(feature)}
                      srText={String(feature.value)}
                      className="mt-4 whitespace-nowrap text-[length:min(var(--text-h2),18cqi)] font-medium leading-none tracking-[-0.04em] tabular-nums"
                    />
                    {bars.length > 0 && (
                      <div className="mt-5 border-t border-white/10 pt-4">
                        <div aria-hidden="true" className="flex h-16 items-end gap-1.5">
                          {bars.map((value, index) => {
                            const last = index === bars.length - 1;
                            return (
                              <div key={index} className="relative min-w-0 flex-1" style={{ height: `${Math.max(8, (value / barMax) * 100)}%` }}>
                                <motion.div
                                  initial={false}
                                  animate={{ scaleY: play ? 1 : 0 }}
                                  transition={{ duration: reduce ? 0 : 0.6, ease, delay: reduce ? 0 : 0.8 + index * 0.05 }}
                                  className={`h-full w-full origin-bottom rounded-sm ${last ? "bg-white" : "bg-white/25"}`}
                                />
                                {last && play && !reduce && (
                                  <motion.div
                                    initial={{ transform: "scale(1, 1)", opacity: 0 }}
                                    animate={{ transform: ["scale(1, 1)", "scale(1.6, 1.12)"], opacity: [0.5, 0] }}
                                    transition={{ duration: 1.8, ease: "easeOut", repeat: Infinity, repeatDelay: 0.6, delay: 1.6 + bars.length * 0.05 }}
                                    className="absolute inset-0 origin-bottom rounded-sm border border-white"
                                  />
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                    {spark && (
                      <div className="mt-5 border-t border-white/10 pt-4">
                        <div className="relative">
                          <svg aria-hidden="true" viewBox={`0 0 ${SPARK_W} ${SPARK_H}`} className="block h-auto w-full overflow-visible text-white">
                            <motion.path
                              d={spark.d}
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={2}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              initial={false}
                              animate={{ pathLength: play ? 1 : 0 }}
                              transition={{ duration: reduce ? 0 : 1.3, ease, delay: 0.8 }}
                            />
                          </svg>
                          <div
                            aria-hidden="true"
                            className="absolute size-2 -translate-x-1/2 -translate-y-1/2"
                            style={{ left: `${(spark.end[0] / SPARK_W) * 100}%`, top: `${(spark.end[1] / SPARK_H) * 100}%` }}
                          >
                            <motion.div
                              initial={false}
                              animate={{ opacity: play ? 1 : 0, scale: play ? 1 : 0 }}
                              transition={{ duration: reduce ? 0 : 0.4, ease, delay: reduce ? 0 : 2 }}
                              className="absolute inset-0 rounded-full bg-white"
                            />
                            {play && !reduce && (
                              <motion.div
                                initial={{ transform: "scale(1)", opacity: 0 }}
                                animate={{ transform: ["scale(1)", "scale(3.2)"], opacity: [0.6, 0] }}
                                transition={{ duration: 1.8, ease: "easeOut", repeat: Infinity, repeatDelay: 0.6, delay: 2.2 }}
                                className="absolute inset-0 rounded-full border border-white"
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                    </>
                  )}
                  {play && !reduce && (
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[var(--radius)]">
                      <motion.div
                        initial={{ transform: "translateX(-100%) skewX(-12deg)" }}
                        animate={{ transform: ["translateX(-100%) skewX(-12deg)", "translateX(450%) skewX(-12deg)"] }}
                        transition={{ duration: 1.6, ease: "easeInOut", repeat: Infinity, repeatDelay: 5, delay: 2.6 }}
                        className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                      />
                    </div>
                  )}
                </motion.div>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
