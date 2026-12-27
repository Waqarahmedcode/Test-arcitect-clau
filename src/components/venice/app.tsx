import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  ChevronLeft,
  Clock3,
  Heart,
  Home,
  MapPin,
  Menu,
  MoreHorizontal,
  Search,
  UserRound,
  X,
} from "lucide-react";
import {
  categories,
  experiences,
  featuredIds,
  getExperience,
  tips,
  type Experience,
} from "@/lib/venice/data";
import { slots, useVenice, type Slot } from "@/lib/venice/store";

type Screen =
  | { id: "home" }
  | { id: "experience" }
  | { id: "detail"; exp: string }
  | { id: "walk"; exp: string; step: number }
  | { id: "explore" }
  | { id: "saved" }
  | { id: "profile" };

type Tab = "home" | "explore" | "saved" | "profile";

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function Flourish() {
  return (
    <svg viewBox="0 0 36 18" className="h-4 w-9 text-coral" aria-hidden>
      <path d="M18 16c-1.2-3.2-1.2-7 0-14 1.2 7 1.2 10.8 0 14z" fill="currentColor" />
      <path
        d="M2 11c4.2-.8 8-2.4 16-7M34 11c-4.2-.8-8-2.4-16-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CircleButton({
  tone,
  label,
  onClick,
  children,
  size = "md",
}: {
  tone: "teal" | "coral" | "cream";
  label: string;
  onClick: () => void;
  children: ReactNode;
  size?: "md" | "lg";
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cx(
        "grid shrink-0 place-items-center rounded-full shadow-float transition-transform duration-200 hover:scale-105 active:scale-95",
        size === "lg" ? "size-14" : "size-12",
        tone === "teal" && "bg-teal text-cream",
        tone === "coral" && "bg-coral text-cream",
        tone === "cream" && "bg-cream text-ink",
      )}
    >
      {children}
    </button>
  );
}

function HeartButton({ id, tone }: { id: string; tone: "coral" | "cream" }) {
  const saved = useVenice((state) => state.saved.includes(id));
  const toggle = useVenice((state) => state.toggleSaved);
  return (
    <CircleButton
      tone={tone}
      label={saved ? "Remove from saved" : "Save"}
      onClick={() => toggle(id)}
    >
      <Heart className={cx("size-5", saved && "fill-current")} strokeWidth={2.25} />
    </CircleButton>
  );
}

function Nav({
  tab,
  onChange,
}: {
  tab: Tab | null;
  onChange: (tab: Tab) => void;
}) {
  const items: { id: Tab; label: string; icon: typeof Home }[] = [
    { id: "home", label: "Home", icon: Home },
    { id: "explore", label: "Explore", icon: MapPin },
    { id: "saved", label: "Saved", icon: Heart },
    { id: "profile", label: "My day", icon: UserRound },
  ];
  return (
    <nav
      aria-label="Primary"
      className="safe-b mx-4 mb-4 grid grid-cols-4 rounded-full bg-teal px-2 py-2 shadow-float"
    >
      {items.map((item) => {
        const active = tab === item.id;
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            type="button"
            aria-current={active ? "page" : undefined}
            aria-label={item.label}
            onClick={() => onChange(item.id)}
            className="grid h-12 place-items-center"
          >
            <span
              className={cx(
                "grid size-11 place-items-center rounded-full transition-transform duration-200",
                active ? "bg-cream text-coral" : "text-cream",
              )}
            >
              <Icon
                className={cx("size-5", active && item.id !== "explore" && "fill-current")}
                strokeWidth={2.25}
              />
            </span>
          </button>
        );
      })}
    </nav>
  );
}

function Scene({
  src,
  children,
  position = "center",
}: {
  src: string;
  children: ReactNode;
  position?: "center" | "top";
}) {
  return (
    <div className="relative flex h-full min-h-0 flex-col">
      <img
        src={src}
        alt=""
        className={cx(
          "absolute inset-0 h-full w-full object-cover",
          position === "top" ? "object-top" : "object-center",
        )}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-peach/70 to-transparent" />
      <div className="scroller relative z-10 flex h-full min-h-0 flex-col overflow-y-auto">
        {children}
      </div>
    </div>
  );
}

function Sheet({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const node = (
    <div className="absolute inset-0 z-30 flex flex-col justify-end bg-ink/40">
      <button type="button" aria-label="Close" className="min-h-16 flex-1" onClick={onClose} />
      <div className="safe-b screen-in max-h-3/4 overflow-y-auto rounded-t-card bg-cream px-5 pt-5 shadow-card">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-hero text-ink">{title}</h2>
          <CircleButton tone="teal" label="Close panel" onClick={onClose}>
            <X className="size-5" />
          </CircleButton>
        </div>
        {children}
      </div>
    </div>
  );
  if (typeof document === "undefined") return node;
  const root = document.getElementById("venice-root");
  return root ? createPortal(node, root) : node;
}

function ExperienceArt({
  exp,
  className,
}: {
  exp: Experience;
  className?: string;
}) {
  return (
    <img
      src={exp.thumb}
      alt=""
      className={cx("object-cover", className)}
    />
  );
}

function HomeScreen({
  onExperience,
  onTips,
  onMenu,
}: {
  onExperience: () => void;
  onTips: () => void;
  onMenu: () => void;
}) {
  return (
    <Scene src="/venice/hero.jpg">
      <header className="flex items-center justify-between px-4 pt-4">
        <CircleButton tone="teal" label="Open menu" onClick={onMenu}>
          <Menu className="size-5" strokeWidth={2.25} />
        </CircleButton>
        <HeartButton id="venice" tone="coral" />
      </header>
      <div className="flex flex-col items-center px-6 pt-6 text-center">
        <Flourish />
        <h1 className="mt-2 text-display text-ink">VENICE</h1>
        <p className="mt-3 text-lg font-semibold leading-snug text-muted">
          Timeless Beauty,
          <br />
          Endless Romance
        </p>
      </div>
      <div className="mt-auto px-4 pb-28">
        <div className="relative">
          <div className="absolute inset-x-4 bottom-0 h-6 rounded-b-card bg-coral" />
          <div className="relative mb-2 rounded-card bg-cream px-5 py-5 shadow-card">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-title text-ink">
                Discover
                <br />
                Venice
              </h2>
              <button
                type="button"
                aria-label="Before you go"
                onClick={onTips}
                className="grid size-11 place-items-center text-coral"
              >
                <MoreHorizontal className="size-6" />
              </button>
            </div>
            <p className="mt-2 max-w-xs pr-20 text-base leading-snug text-muted">
              Iconic canals, hidden gems and unforgettable adventures.
            </p>
            <button
              type="button"
              aria-label="Choose an experience"
              onClick={onExperience}
              className="absolute right-4 bottom-5 grid size-14 place-items-center rounded-full bg-coral text-cream shadow-float transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              <ArrowRight className="size-6" strokeWidth={2.25} />
            </button>
          </div>
        </div>
      </div>
    </Scene>
  );
}

function MenuSheet({ onClose }: { onClose: () => void }) {
  const go = useGo();
  const items: { label: string; hint: string; screen: Screen }[] = [
    { label: "Discover", hint: "The floating city", screen: { id: "home" } },
    { label: "Experiences", hint: "Choose how to wander", screen: { id: "experience" } },
    { label: "Places", hint: "Six ways in", screen: { id: "explore" } },
    { label: "Saved", hint: "What you held onto", screen: { id: "saved" } },
    { label: "My day", hint: "Morning to lamps-on", screen: { id: "profile" } },
  ];
  return (
    <Sheet title="Wander" onClose={onClose}>
      <ul className="mb-4 flex flex-col gap-2">
        {items.map((item) => (
          <li key={item.label}>
            <button
              type="button"
              onClick={() => {
                go(item.screen, true);
                onClose();
              }}
              className="flex w-full items-center justify-between rounded-3xl bg-peach/50 px-4 py-3 text-left"
            >
              <span>
                <span className="block font-display text-xl font-semibold text-ink">
                  {item.label}
                </span>
                <span className="text-sm text-muted">{item.hint}</span>
              </span>
              <ArrowRight className="size-5 text-coral" />
            </button>
          </li>
        ))}
      </ul>
      <p className="pb-2 text-sm text-muted">A pocket guide, drawn for slow afternoons.</p>
    </Sheet>
  );
}

function ExperienceScreen({
  selected,
  onSelect,
  onStart,
  onAll,
  onBack,
}: {
  selected: string;
  onSelect: (id: string) => void;
  onStart: () => void;
  onAll: () => void;
  onBack: () => void;
}) {
  const picks = featuredIds
    .map((id) => getExperience(id))
    .filter((item): item is Experience => item !== null);
  return (
    <Scene src="/venice/terrace.jpg" position="top">
      <header className="flex items-center justify-between px-4 pt-4">
        <CircleButton tone="coral" label="Back" onClick={onBack}>
          <ChevronLeft className="size-6" strokeWidth={2.25} />
        </CircleButton>
        <HeartButton id={selected} tone="coral" />
      </header>
      <div className="px-5 pt-5">
        <h1 className="text-hero text-ink">
          Experience
          <br />
          Venice
        </h1>
        <p className="mt-3 max-w-xs text-base font-semibold leading-snug text-muted">
          Wander, explore and fall in love with the Floating City.
        </p>
      </div>
      <div className="mt-auto px-4 pb-4">
        <div className="rounded-card bg-cream px-4 py-4 shadow-card">
          <h2 className="px-1 font-display text-2xl font-semibold text-ink">
            Choose Your Experience
          </h2>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {picks.map((exp) => {
              const on = exp.id === selected;
              return (
                <button
                  key={exp.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onSelect(exp.id)}
                  className="text-center"
                >
                  <span
                    className={cx(
                      "block overflow-hidden rounded-3xl ring-offset-2 ring-offset-cream",
                      on ? "ring-2 ring-coral" : "ring-2 ring-transparent",
                    )}
                  >
                    <ExperienceArt exp={exp} className="aspect-square w-full" />
                  </span>
                  <span className="mt-2 block text-sm font-bold leading-tight text-ink">
                    {exp.card}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            onClick={onStart}
            className="flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-coral text-lg font-extrabold text-cream shadow-float transition-transform duration-200 active:scale-95"
          >
            Start Exploring
            <ArrowRight className="size-5" />
          </button>
          <CircleButton tone="teal" label="All experiences" onClick={onAll} size="lg">
            <MoreHorizontal className="size-5" />
          </CircleButton>
        </div>
      </div>
    </Scene>
  );
}

function DetailScreen({ exp, onBack }: { exp: Experience; onBack: () => void }) {
  const day = useVenice((state) => state.day);
  const placed = (Object.entries(day) as [Slot, string | null][]).find(
    ([, id]) => id === exp.id,
  )?.[0];
  const [picking, setPicking] = useState(false);
  const flash = useFlash();
  const openWalk = useGo();
  return (
    <div className="flex h-full min-h-0 flex-col bg-cream">
      <div className="relative h-[46%] shrink-0">
        <img src={exp.image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-4">
          <CircleButton tone="coral" label="Back" onClick={onBack}>
            <ChevronLeft className="size-6" />
          </CircleButton>
          <HeartButton id={exp.id} tone="coral" />
        </div>
      </div>
      <div className="scroller min-h-0 flex-1 overflow-y-auto px-5 pt-5">
        <p className="text-sm font-extrabold tracking-wide text-coral">{exp.category}</p>
        <h1 className="text-hero text-ink">{exp.title}</h1>
        <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm font-bold text-muted">
          <span className="inline-flex items-center gap-1">
            <Clock3 className="size-4 text-teal" />
            {exp.duration}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-4 text-teal" />
            {exp.area}
          </span>
        </p>
        <p className="mt-4 text-base font-semibold leading-relaxed text-ink">{exp.lede}</p>
        <p className="mt-2 text-base leading-relaxed text-muted">{exp.story}</p>
        <h2 className="mt-6 font-display text-2xl text-ink">The route</h2>
        <ol className="mt-3 flex flex-col gap-3 pb-4">
          {exp.stops.map((stop, index) => (
            <li key={stop.name} className="flex gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-teal text-sm font-extrabold text-cream">
                {index + 1}
              </span>
              <span>
                <span className="block font-bold text-ink">{stop.name}</span>
                <span className="block text-sm leading-snug text-muted">{stop.note}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mb-4 rounded-3xl bg-peach/60 px-4 py-3 text-sm leading-snug text-ink">
          {exp.tip}
        </p>
      </div>
      <div className="safe-b flex items-center gap-3 px-4 pt-2">
        <button
          type="button"
          onClick={() => openWalk({ id: "walk", exp: exp.id, step: 0 })}
          className="flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-coral text-lg font-extrabold text-cream shadow-float"
        >
          Begin the route
          <ArrowRight className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => setPicking(true)}
          className="h-14 rounded-full bg-teal px-4 text-sm font-extrabold text-cream"
        >
          {placed ? "On your day" : "Add"}
        </button>
      </div>
      {picking ? (
        <SlotSheet
          title={exp.title}
          current={placed ?? null}
          onClose={() => setPicking(false)}
          onPick={(slot) => {
            useVenice.getState().assign(slot, exp.id);
            flash(`Set for ${slot}`);
            setPicking(false);
          }}
          onClear={
            placed
              ? () => {
                  useVenice.getState().assign(placed, null);
                  flash("Removed from your day");
                  setPicking(false);
                }
              : undefined
          }
        />
      ) : null}
    </div>
  );
}

function WalkScreen({
  exp,
  step,
  onBack,
  onStep,
}: {
  exp: Experience;
  step: number;
  onBack: () => void;
  onStep: (step: number) => void;
}) {
  const stop = exp.stops[step] ?? exp.stops[0];
  const last = step >= exp.stops.length - 1;
  const go = useGo();
  const flash = useFlash();
  if (!stop) return null;
  return (
    <Scene src={exp.image}>
      <header className="flex items-center justify-between px-4 pt-4">
        <CircleButton tone="coral" label="Back" onClick={onBack}>
          <ChevronLeft className="size-6" />
        </CircleButton>
        <p className="rounded-full bg-cream/90 px-3 py-1 text-sm font-extrabold text-ink tabular-nums">
          {step + 1} / {exp.stops.length}
        </p>
      </header>
      <div className="mt-auto px-4 pb-4">
        <div className="screen-in rounded-card bg-cream px-5 py-5 shadow-card">
          <p className="text-sm font-extrabold text-coral">{exp.title}</p>
          <h1 className="mt-1 text-hero text-ink">{stop.name}</h1>
          <p className="mt-2 text-base leading-relaxed text-muted">{stop.note}</p>
          <div className="mt-4 flex gap-1.5" aria-hidden>
            {exp.stops.map((item, index) => (
              <span
                key={item.name}
                className={cx(
                  "h-1.5 rounded-full",
                  index === step ? "w-6 bg-coral" : "w-2 bg-ink/20",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              if (!last) {
                onStep(step + 1);
                return;
              }
              const { day, assign } = useVenice.getState();
              const open = slots.find((slot) => !day[slot.id]) ?? slots[slots.length - 1];
              if (open) {
                assign(open.id, exp.id);
                flash(`Added to ${open.label.toLowerCase()}`);
              }
              go({ id: "profile" }, true);
            }}
            className="mt-5 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-coral text-lg font-extrabold text-cream"
          >
            {last ? "Save it on my day" : "Next stop"}
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
    </Scene>
  );
}

function ExploreScreen() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const go = useGo();
  const needle = query.trim().toLowerCase();
  const list = experiences.filter((exp) => {
    const inFilter = filter === "All" || exp.category === filter;
    const blob = `${exp.title} ${exp.area} ${exp.lede} ${exp.category}`.toLowerCase();
    return inFilter && (!needle || blob.includes(needle));
  });
  return (
    <div className="flex h-full min-h-0 flex-col bg-peach">
      <div className="px-5 pt-5">
        <Flourish />
        <h1 className="mt-2 text-hero text-ink">Explore</h1>
        <label className="mt-4 flex h-12 items-center gap-2 rounded-full bg-cream px-4 shadow-float">
          <Search className="size-4 text-teal" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rialto, spritz, Burano…"
            aria-label="Search experiences"
            className="w-full bg-transparent text-base text-ink outline-none placeholder:text-muted"
          />
        </label>
        <div className="scroller mt-3 flex gap-2 overflow-x-auto pb-1">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={cx(
                "h-10 shrink-0 rounded-full px-4 text-sm font-extrabold",
                filter === item ? "bg-teal text-cream" : "bg-cream text-ink",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="scroller min-h-0 flex-1 overflow-y-auto px-4 pt-3 pb-28">
        {list.length === 0 ? (
          <p className="rounded-card bg-cream px-4 py-6 text-center text-muted">
            Nothing under that name. Try Rialto, spritz, or Burano.
          </p>
        ) : (
          <ul className="flex flex-col gap-3 pb-4">
            {list.map((exp) => (
              <li key={exp.id}>
                <button
                  type="button"
                  onClick={() => go({ id: "detail", exp: exp.id })}
                  className="flex w-full gap-3 rounded-card bg-cream p-2 text-left shadow-card"
                >
                  <ExperienceArt exp={exp} className="size-20 shrink-0 rounded-3xl" />
                  <span className="min-w-0 py-1 pr-2">
                    <span className="block text-xs font-extrabold text-coral">{exp.category}</span>
                    <span className="block font-display text-xl font-semibold text-ink">
                      {exp.title}
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-muted">{exp.lede}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function SavedScreen() {
  const saved = useVenice((state) => state.saved);
  const go = useGo();
  const city = saved.includes("venice");
  const items = experiences.filter((exp) => saved.includes(exp.id));
  const empty = !city && items.length === 0;
  return (
    <div className="flex h-full min-h-0 flex-col bg-peach">
      <div className="px-5 pt-5">
        <Flourish />
        <h1 className="mt-2 text-hero text-ink">Saved</h1>
        <p className="mt-1 text-sm font-semibold text-muted">Held for the trip you mean to take.</p>
      </div>
      <div className="scroller min-h-0 flex-1 overflow-y-auto px-4 pt-4 pb-28">
        {empty ? (
          <div className="overflow-hidden rounded-card bg-cream shadow-card">
            <img src="/venice/terrace.jpg" alt="" className="h-44 w-full object-cover" />
            <div className="px-5 py-5">
              <h2 className="font-display text-2xl text-ink">Nothing saved yet</h2>
              <p className="mt-2 text-sm leading-snug text-muted">
                Tap the heart on a view you want to keep. Venice will wait here.
              </p>
              <button
                type="button"
                onClick={() => go({ id: "experience" })}
                className="mt-4 h-12 rounded-full bg-coral px-5 text-base font-extrabold text-cream"
              >
                Find an experience
              </button>
            </div>
          </div>
        ) : (
          <ul className="flex flex-col gap-3 pb-4">
            {city ? (
              <li>
                <button
                  type="button"
                  onClick={() => go({ id: "home" }, true)}
                  className="relative block h-40 w-full overflow-hidden rounded-card text-left shadow-card"
                >
                  <img src="/venice/hero.jpg" alt="" className="h-full w-full object-cover" />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                  <span className="absolute bottom-4 left-4 font-display text-3xl text-cream">
                    Venice
                  </span>
                </button>
              </li>
            ) : null}
            {items.map((exp) => (
              <li key={exp.id}>
                <button
                  type="button"
                  onClick={() => go({ id: "detail", exp: exp.id })}
                  className="flex w-full items-center gap-3 rounded-card bg-cream p-2 text-left shadow-card"
                >
                  <ExperienceArt exp={exp} className="size-16 rounded-3xl" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-xl font-semibold text-ink">
                      {exp.title}
                    </span>
                    <span className="text-sm text-muted">{exp.area}</span>
                  </span>
                  <Heart className="mr-2 size-4 fill-current text-coral" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function ProfileScreen() {
  const name = useVenice((state) => state.name);
  const setName = useVenice((state) => state.setName);
  const day = useVenice((state) => state.day);
  const clearDay = useVenice((state) => state.clearDay);
  const go = useGo();
  const flash = useFlash();
  const [picking, setPicking] = useState<Slot | null>(null);
  const planned = slots.filter((slot) => day[slot.id]).length;
  return (
    <div className="flex h-full min-h-0 flex-col bg-peach">
      <div className="scroller min-h-0 flex-1 overflow-y-auto px-5 pt-5 pb-28">
        <p className="text-sm font-extrabold text-coral">My Venice</p>
        <label className="mt-1 block">
          <span className="sr-only">Your name</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            aria-label="Your name"
            className="w-full bg-transparent font-display text-hero text-ink outline-none placeholder:text-muted"
          />
        </label>
        <p className="mt-2 text-base text-muted">
          {planned === 0
            ? "Leave three moments open. The city will fill them."
            : `${planned} of 3 moments planned.`}
        </p>
        <h2 className="mt-6 font-display text-2xl text-ink">A day worth lingering</h2>
        <ul className="mt-3 flex flex-col gap-3 pb-4">
          {slots.map((slot) => {
            const exp = day[slot.id] ? getExperience(day[slot.id] as string) : null;
            return (
              <li key={slot.id}>
                <div className="flex items-center gap-3 rounded-card bg-cream p-3 shadow-card">
                  {exp ? (
                    <ExperienceArt exp={exp} className="size-16 rounded-3xl" />
                  ) : (
                    <span className="grid size-16 place-items-center rounded-3xl bg-peach text-coral">
                      <Clock3 className="size-6" />
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-extrabold text-teal">{slot.label}</p>
                    <p className="font-display text-xl font-semibold text-ink">
                      {exp ? exp.title : "Open"}
                    </p>
                    <p className="text-sm text-muted">{exp ? exp.area : slot.when}</p>
                  </div>
                  {exp ? (
                    <button
                      type="button"
                      aria-label={`Remove ${exp.title}`}
                      onClick={() => {
                        useVenice.getState().assign(slot.id, null);
                        flash("Cleared");
                      }}
                      className="grid size-11 place-items-center text-muted"
                    >
                      <X className="size-5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPicking(slot.id)}
                      className="h-11 rounded-full bg-coral px-3 text-sm font-extrabold text-cream"
                    >
                      Add
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        {planned > 0 ? (
          <button
            type="button"
            onClick={() => {
              clearDay();
              flash("Day cleared");
            }}
            className="mb-4 text-sm font-bold text-muted underline-offset-2 hover:underline"
          >
            Clear the day
          </button>
        ) : (
          <button
            type="button"
            onClick={() => go({ id: "explore" }, true)}
            className="mb-4 text-sm font-extrabold text-teal"
          >
            Browse places to fill the day
          </button>
        )}
      </div>
      {picking ? (
        <Sheet title={slots.find((slot) => slot.id === picking)?.label ?? "Add"} onClose={() => setPicking(null)}>
          <ul className="mb-4 flex flex-col gap-2">
            {experiences.map((exp) => (
              <li key={exp.id}>
                <button
                  type="button"
                  onClick={() => {
                    useVenice.getState().assign(picking, exp.id);
                    flash(`${exp.title} added`);
                    setPicking(null);
                  }}
                  className="flex w-full items-center gap-3 rounded-3xl bg-peach/50 p-2 text-left"
                >
                  <ExperienceArt exp={exp} className="size-14 rounded-2xl" />
                  <span className="font-bold text-ink">{exp.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </Sheet>
      ) : null}
    </div>
  );
}

function SlotSheet({
  title,
  current,
  onClose,
  onPick,
  onClear,
}: {
  title: string;
  current: Slot | null;
  onClose: () => void;
  onPick: (slot: Slot) => void;
  onClear?: () => void;
}) {
  return (
    <Sheet title="Add to my day" onClose={onClose}>
      <p className="mb-3 text-sm text-muted">{title}</p>
      <div className="mb-4 grid gap-2">
        {slots.map((slot) => (
          <button
            key={slot.id}
            type="button"
            onClick={() => onPick(slot.id)}
            className={cx(
              "flex h-14 items-center justify-between rounded-full px-5 text-left font-extrabold",
              current === slot.id ? "bg-teal text-cream" : "bg-peach/70 text-ink",
            )}
          >
            <span>{slot.label}</span>
            <span className="text-sm font-semibold opacity-80">{slot.when}</span>
          </button>
        ))}
      </div>
      {onClear ? (
        <button type="button" onClick={onClear} className="mb-3 text-sm font-bold text-coral">
          Remove from the day
        </button>
      ) : null}
    </Sheet>
  );
}

function TipsSheet({ onClose }: { onClose: () => void }) {
  return (
    <Sheet title="Before you go" onClose={onClose}>
      <ul className="mb-4 flex flex-col gap-3">
        {tips.map((tip) => (
          <li key={tip.title} className="rounded-3xl bg-peach/50 px-4 py-3">
            <p className="font-display text-xl font-semibold text-ink">{tip.title}</p>
            <p className="mt-1 text-sm leading-snug text-muted">{tip.body}</p>
          </li>
        ))}
      </ul>
    </Sheet>
  );
}

type Actions = {
  go: (screen: Screen, replace?: boolean) => void;
  flash: (message: string) => void;
};

const ActionsContext = createContext<Actions | null>(null);

function useGo() {
  const actions = useContext(ActionsContext);
  if (!actions) throw new Error("Venice actions missing");
  return actions.go;
}

function useFlash() {
  const actions = useContext(ActionsContext);
  if (!actions) throw new Error("Venice actions missing");
  return actions.flash;
}

function tabFor(screen: Screen): Tab | null {
  if (screen.id === "home") return "home";
  if (screen.id === "explore") return "explore";
  if (screen.id === "saved") return "saved";
  if (screen.id === "profile") return "profile";
  return null;
}

export function VeniceApp() {
  const [stack, setStack] = useState<Screen[]>([{ id: "home" }]);
  const [selected, setSelected] = useState<string>("gondola");
  const [tipsOpen, setTipsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const screen = stack[stack.length - 1] ?? { id: "home" as const };

  useEffect(() => {
    void useVenice.persist.rehydrate();
  }, []);

  useEffect(() => {
    const img = new Image();
    img.src = "/venice/terrace.jpg";
  }, []);

  useEffect(() => {
    if (!note) return;
    const timer = window.setTimeout(() => setNote(null), 2200);
    return () => window.clearTimeout(timer);
  }, [note]);

  const go = (next: Screen, replace?: boolean) => {
    setStack((current) => (replace ? [next] : [...current, next]));
  };
  const flash = (message: string) => setNote(message);

  function back() {
    setStack((current) => (current.length > 1 ? current.slice(0, -1) : current));
  }

  const showNav =
    screen.id === "home" ||
    screen.id === "explore" ||
    screen.id === "saved" ||
    screen.id === "profile";

  const detail = screen.id === "detail" || screen.id === "walk" ? getExperience(screen.exp) : null;
  const screenKey = `${screen.id}-${"exp" in screen ? screen.exp : ""}-${"step" in screen ? screen.step : ""}`;

  return (
    <ActionsContext.Provider value={{ go, flash }}>
      <div className="flex min-h-dvh items-center justify-center bg-peach sm:p-6">
        <div
          id="venice-root"
          className="relative h-dvh w-full overflow-hidden bg-peach sm:h-stage sm:w-phone sm:rounded-shell sm:shadow-float"
        >
          <div key={screenKey} className="screen-in h-full">
            {screen.id === "home" ? (
              <HomeScreen
                onExperience={() => go({ id: "experience" })}
                onTips={() => setTipsOpen(true)}
                onMenu={() => setMenuOpen(true)}
              />
            ) : null}
            {screen.id === "experience" ? (
              <ExperienceScreen
                selected={selected}
                onSelect={setSelected}
                onBack={back}
                onAll={() => go({ id: "explore" }, true)}
                onStart={() => go({ id: "detail", exp: selected })}
              />
            ) : null}
            {screen.id === "detail" && detail ? <DetailScreen exp={detail} onBack={back} /> : null}
            {screen.id === "walk" && detail ? (
              <WalkScreen
                exp={detail}
                step={screen.step}
                onBack={back}
                onStep={(step) =>
                  setStack((current) => [
                    ...current.slice(0, -1),
                    { id: "walk", exp: detail.id, step },
                  ])
                }
              />
            ) : null}
            {screen.id === "explore" ? <ExploreScreen /> : null}
            {screen.id === "saved" ? <SavedScreen /> : null}
            {screen.id === "profile" ? <ProfileScreen /> : null}
          </div>
          {showNav ? (
            <div className="absolute inset-x-0 bottom-0 z-20">
              <Nav tab={tabFor(screen)} onChange={(tab) => go({ id: tab }, true)} />
            </div>
          ) : null}
          {menuOpen ? <MenuSheet onClose={() => setMenuOpen(false)} /> : null}
          {tipsOpen ? <TipsSheet onClose={() => setTipsOpen(false)} /> : null}
          {note ? (
            <p className="absolute bottom-24 left-1/2 z-40 -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-sm font-bold text-cream shadow-float">
              {note}
            </p>
          ) : null}
          <p className="sr-only" aria-live="polite">
            {note}
          </p>
        </div>
      </div>
    </ActionsContext.Provider>
  );
}
