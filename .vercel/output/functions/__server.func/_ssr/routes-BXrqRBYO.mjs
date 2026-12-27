import { i as __toESM } from "../_runtime.mjs";
import { d as require_react_dom, q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Menu, c as Heart, d as ChevronLeft, f as ArrowRight, i as Search, l as Ellipsis, n as UserRound, o as MapPin, s as House, t as X, u as Clock3 } from "../_libs/lucide-react.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BXrqRBYO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_react_dom = require_react_dom();
var categories = [
	"All",
	"Water",
	"Walks",
	"Table",
	"Icons"
];
var experiences = [
	{
		id: "gondola",
		title: "Gondola Ride",
		card: "Gondola Ride",
		category: "Water",
		duration: "40 min",
		area: "San Marco",
		image: "/venice/hero.jpg",
		thumb: "/venice/gondola.jpg",
		lede: "Slip under stone bridges while the city turns to gold.",
		story: "The public face of Venice is the Grand Canal. The private one is a rio barely wider than the boat, where the plaster goes pink and the only sound is the oar. Start in Bacino Orseolo, the little basin behind Piazza San Marco, and ask to leave the postcard route.",
		tip: "A private half hour is a splurge. The traghetto ferry across the Grand Canal costs about as much as a coffee.",
		stops: [
			{
				name: "Bacino Orseolo",
				note: "Gondolas wait in a dark fan behind the piazza. This is the honest start."
			},
			{
				name: "Rio di Palazzo",
				note: "The Bridge of Sighs crosses overhead — pale stone, green water, a held breath."
			},
			{
				name: "A quiet rio",
				note: "When the Grand Canal opens up, ask to turn off it. The best minute has no audience."
			}
		]
	},
	{
		id: "streets",
		title: "Hidden Streets",
		card: "Hidden Streets",
		category: "Walks",
		duration: "2 hours",
		area: "Dorsoduro",
		image: "/venice/streets.jpg",
		thumb: "/venice/streets.jpg",
		lede: "Campi, wells, and calles that never make the postcard.",
		story: "Put the map away after the first bridge. Venice rewards the wrong turn: a wellhead in the middle of a campo, a boatyard still building gondolas, laundry high over a calle so narrow you can touch both walls.",
		tip: "Wear shoes you trust on worn stone. The city is four hundred bridges, and most of them are small.",
		stops: [
			{
				name: "Campo Santa Margherita",
				note: "A living square — students, a market stall, and room to sit without performing."
			},
			{
				name: "Squero di San Trovaso",
				note: "Look across the rio at the gondola yard. The hulls are still black pitch and oak."
			},
			{
				name: "Ghetto Nuovo",
				note: "Tall, quiet houses and a campo that holds the city’s oldest story with care."
			}
		]
	},
	{
		id: "cuisine",
		title: "Italian Cuisine",
		card: "Italian Cuisine",
		category: "Table",
		duration: "An evening",
		area: "San Polo",
		image: "/venice/cuisine.jpg",
		thumb: "/venice/cuisine.jpg",
		lede: "Cicchetti, a spritz, and a table that does not rush you.",
		story: "Eat the way the city does: standing up first. A bacaro near the Rialto pours an ombra of wine and sets out sarde in saor, whipped cod, and little toasts. Sit down later, when you are ready for risotto and a long view of the water.",
		tip: "The Rialto market is a morning. By afternoon the fishmongers are gone and the bacari take over.",
		stops: [
			{
				name: "Rialto market",
				note: "Come before noon. The produce is the lagoon, not a souvenir."
			},
			{
				name: "A San Polo bacaro",
				note: "Order one cicchetto and one small glass, then walk to the next counter."
			},
			{
				name: "A late table",
				note: "Save a seat for something slow — black risotto, or pasta you will talk about tomorrow."
			}
		]
	},
	{
		id: "basilica",
		title: "San Marco",
		card: "San Marco",
		category: "Icons",
		duration: "90 min",
		area: "San Marco",
		image: "/venice/basilica.jpg",
		thumb: "/venice/basilica.jpg",
		lede: "Domes, gold light, and the hour the square finally exhales.",
		story: "Arrive twice if you can. Once to stand under the mosaics, and once at the edge of evening when the orchestras thin out and the basilica turns the color of a peach. The piazzetta, facing the water, is the square’s true front door.",
		tip: "Shoulders and knees covered for the basilica. The campanile is the view; the narthex mosaics are the secret.",
		stops: [
			{
				name: "The narthex",
				note: "Gold mosaics in the entry. Give them ten quiet minutes before the nave."
			},
			{
				name: "The piazzetta",
				note: "Two columns, the lagoon, and the city introducing itself."
			},
			{
				name: "The hour before dusk",
				note: "Come back when the day-trippers leave. The stone goes warm."
			}
		]
	},
	{
		id: "islands",
		title: "Color Islands",
		card: "Color Islands",
		category: "Water",
		duration: "Half a day",
		area: "The lagoon",
		image: "/venice/islands.jpg",
		thumb: "/venice/islands.jpg",
		lede: "A vaporetto ride out to houses painted like sweets.",
		story: "Murano still blows glass. Burano still hangs laundry between coral, teal, and apricot walls. The point is the ride as much as the islands — the lagoon goes pale and wide, and Venice shrinks to a skyline of domes.",
		tip: "Line 12 takes its time. Sit outside if the wind is kind, and come back while the light is still gold.",
		stops: [
			{
				name: "Murano",
				note: "One furnace visit is enough. Then walk the fondamente away from the shops."
			},
			{
				name: "Burano",
				note: "Via Galuppi is the busy spine. The color is better one calle over."
			},
			{
				name: "The ride home",
				note: "Face the stern. The islands fade and the domes return."
			}
		]
	},
	{
		id: "aperitivo",
		title: "Sunset Spritz",
		card: "Sunset Spritz",
		category: "Table",
		duration: "At dusk",
		area: "Dorsoduro",
		image: "/venice/aperitivo.jpg",
		thumb: "/venice/aperitivo.jpg",
		lede: "The city is at its best in the minute the lamps come on.",
		story: "Skip the rooftop queue. Take a spritz where you can hear water: along the Zattere, facing Giudecca, or at a small table above a side canal. Olives, a pink sky, and no plan for the next hour.",
		tip: "An ombra is a small glass of wine — the word means shade, from when barrels were sold in the shadow of the campanile.",
		stops: [
			{
				name: "Zattere",
				note: "The long quay in the sun, with Giudecca across the water like a ship."
			},
			{
				name: "A canal ledge",
				note: "If a bacaro has stools over the rio, that is the table."
			},
			{
				name: "Accademia bridge",
				note: "Walk home the long way. The Grand Canal holds the last light."
			}
		]
	}
];
var featuredIds = [
	"gondola",
	"streets",
	"cuisine"
];
var tips = [
	{
		title: "Walk first",
		body: "Boats are for crossing and for evening. The city itself is the calles."
	},
	{
		title: "Line 1 is the slow one",
		body: "The vaporetto is the bus. Line 1 is the scenic Grand Canal route. It is not the fast one."
	},
	{
		title: "Cover up for the basilica",
		body: "Shoulders and knees. A scarf in your bag saves a wasted walk."
	}
];
function getExperience(id) {
	return experiences.find((item) => item.id === id) ?? null;
}
var emptyDay = {
	morning: null,
	afternoon: null,
	evening: null
};
var slots = [
	{
		id: "morning",
		label: "Morning",
		when: "Slow start"
	},
	{
		id: "afternoon",
		label: "Afternoon",
		when: "Out wandering"
	},
	{
		id: "evening",
		label: "Evening",
		when: "Lamps on"
	}
];
var useVenice = create()(persist((set, get) => ({
	saved: [],
	day: emptyDay,
	name: "",
	toggleSaved: (id) => {
		set({ saved: get().saved.includes(id) ? get().saved.filter((item) => item !== id) : [...get().saved, id] });
	},
	assign: (slot, id) => {
		const day = {
			...get().day,
			[slot]: id
		};
		if (id) Object.keys(day).forEach((key) => {
			if (key !== slot && day[key] === id) day[key] = null;
		});
		set({ day });
	},
	setName: (name) => set({ name: name.slice(0, 24) }),
	clearDay: () => set({ day: emptyDay })
}), {
	name: "venice-guide",
	skipHydration: true
}));
function cx(...parts) {
	return parts.filter(Boolean).join(" ");
}
function Flourish() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 36 18",
		className: "h-4 w-9 text-coral",
		"aria-hidden": true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M18 16c-1.2-3.2-1.2-7 0-14 1.2 7 1.2 10.8 0 14z",
			fill: "currentColor"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M2 11c4.2-.8 8-2.4 16-7M34 11c-4.2-.8-8-2.4-16-7",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.4",
			strokeLinecap: "round"
		})]
	});
}
function CircleButton({ tone, label, onClick, children, size = "md" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		onClick,
		className: cx("grid shrink-0 place-items-center rounded-full shadow-float transition-transform duration-200 hover:scale-105 active:scale-95", size === "lg" ? "size-14" : "size-12", tone === "teal" && "bg-teal text-cream", tone === "coral" && "bg-coral text-cream", tone === "cream" && "bg-cream text-ink"),
		children
	});
}
function HeartButton({ id, tone }) {
	const saved = useVenice((state) => state.saved.includes(id));
	const toggle = useVenice((state) => state.toggleSaved);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleButton, {
		tone,
		label: saved ? "Remove from saved" : "Save",
		onClick: () => toggle(id),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
			className: cx("size-5", saved && "fill-current"),
			strokeWidth: 2.25
		})
	});
}
function Nav({ tab, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		"aria-label": "Primary",
		className: "safe-b mx-4 mb-4 grid grid-cols-4 rounded-full bg-teal px-2 py-2 shadow-float",
		children: [
			{
				id: "home",
				label: "Home",
				icon: House
			},
			{
				id: "explore",
				label: "Explore",
				icon: MapPin
			},
			{
				id: "saved",
				label: "Saved",
				icon: Heart
			},
			{
				id: "profile",
				label: "My day",
				icon: UserRound
			}
		].map((item) => {
			const active = tab === item.id;
			const Icon = item.icon;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-current": active ? "page" : void 0,
				"aria-label": item.label,
				onClick: () => onChange(item.id),
				className: "grid h-12 place-items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cx("grid size-11 place-items-center rounded-full transition-transform duration-200", active ? "bg-cream text-coral" : "text-cream"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						className: cx("size-5", active && item.id !== "explore" && "fill-current"),
						strokeWidth: 2.25
					})
				})
			}, item.id);
		})
	});
}
function Scene({ src, children, position = "center" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex h-full min-h-0 flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src,
				alt: "",
				className: cx("absolute inset-0 h-full w-full object-cover", position === "top" ? "object-top" : "object-center")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-peach/70 to-transparent" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "scroller relative z-10 flex h-full min-h-0 flex-col overflow-y-auto",
				children
			})
		]
	});
}
function Sheet({ title, onClose, children }) {
	const node = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 z-30 flex flex-col justify-end bg-ink/40",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-label": "Close",
			className: "min-h-16 flex-1",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "safe-b screen-in max-h-3/4 overflow-y-auto rounded-t-card bg-cream px-5 pt-5 shadow-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-hero text-ink",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleButton, {
					tone: "teal",
					label: "Close panel",
					onClick: onClose,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
				})]
			}), children]
		})]
	});
	if (typeof document === "undefined") return node;
	const root = document.getElementById("venice-root");
	return root ? (0, import_react_dom.createPortal)(node, root) : node;
}
function ExperienceArt({ exp, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: exp.thumb,
		alt: "",
		className: cx("object-cover", className)
	});
}
function HomeScreen({ onExperience, onTips, onMenu }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Scene, {
		src: "/venice/hero.jpg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center justify-between px-4 pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleButton, {
					tone: "teal",
					label: "Open menu",
					onClick: onMenu,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
						className: "size-5",
						strokeWidth: 2.25
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartButton, {
					id: "venice",
					tone: "coral"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center px-6 pt-6 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flourish, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 text-display text-ink",
						children: "VENICE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-lg font-semibold leading-snug text-muted",
						children: [
							"Timeless Beauty,",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Endless Romance"
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-auto px-4 pb-28",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-4 bottom-0 h-6 rounded-b-card bg-coral" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mb-2 rounded-card bg-cream px-5 py-5 shadow-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "text-title text-ink",
									children: [
										"Discover",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"Venice"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Before you go",
									onClick: onTips,
									className: "grid size-11 place-items-center text-coral",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "size-6" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 max-w-xs pr-20 text-base leading-snug text-muted",
								children: "Iconic canals, hidden gems and unforgettable adventures."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Choose an experience",
								onClick: onExperience,
								className: "absolute right-4 bottom-5 grid size-14 place-items-center rounded-full bg-coral text-cream shadow-float transition-transform duration-200 hover:scale-105 active:scale-95",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									className: "size-6",
									strokeWidth: 2.25
								})
							})
						]
					})]
				})
			})
		]
	});
}
function MenuSheet({ onClose }) {
	const go = useGo();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
		title: "Wander",
		onClose,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mb-4 flex flex-col gap-2",
			children: [
				{
					label: "Discover",
					hint: "The floating city",
					screen: { id: "home" }
				},
				{
					label: "Experiences",
					hint: "Choose how to wander",
					screen: { id: "experience" }
				},
				{
					label: "Places",
					hint: "Six ways in",
					screen: { id: "explore" }
				},
				{
					label: "Saved",
					hint: "What you held onto",
					screen: { id: "saved" }
				},
				{
					label: "My day",
					hint: "Morning to lamps-on",
					screen: { id: "profile" }
				}
			].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => {
					go(item.screen, true);
					onClose();
				},
				className: "flex w-full items-center justify-between rounded-3xl bg-peach/50 px-4 py-3 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block font-display text-xl font-semibold text-ink",
					children: item.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm text-muted",
					children: item.hint
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-5 text-coral" })]
			}) }, item.label))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "pb-2 text-sm text-muted",
			children: "A pocket guide, drawn for slow afternoons."
		})]
	});
}
function ExperienceScreen({ selected, onSelect, onStart, onAll, onBack }) {
	const picks = featuredIds.map((id) => getExperience(id)).filter((item) => item !== null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Scene, {
		src: "/venice/terrace.jpg",
		position: "top",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center justify-between px-4 pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleButton, {
					tone: "coral",
					label: "Back",
					onClick: onBack,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
						className: "size-6",
						strokeWidth: 2.25
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartButton, {
					id: selected,
					tone: "coral"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-5 pt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "text-hero text-ink",
					children: [
						"Experience",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"Venice"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-xs text-base font-semibold leading-snug text-muted",
					children: "Wander, explore and fall in love with the Floating City."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-auto px-4 pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-card bg-cream px-4 py-4 shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "px-1 font-display text-2xl font-semibold text-ink",
						children: "Choose Your Experience"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 grid grid-cols-3 gap-2",
						children: picks.map((exp) => {
							const on = exp.id === selected;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": on,
								onClick: () => onSelect(exp.id),
								className: "text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: cx("block overflow-hidden rounded-3xl ring-offset-2 ring-offset-cream", on ? "ring-2 ring-coral" : "ring-2 ring-transparent"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExperienceArt, {
										exp,
										className: "aspect-square w-full"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-2 block text-sm font-bold leading-tight text-ink",
									children: exp.card
								})]
							}, exp.id);
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onStart,
						className: "flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-coral text-lg font-extrabold text-cream shadow-float transition-transform duration-200 active:scale-95",
						children: ["Start Exploring", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-5" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleButton, {
						tone: "teal",
						label: "All experiences",
						onClick: onAll,
						size: "lg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "size-5" })
					})]
				})]
			})
		]
	});
}
function DetailScreen({ exp, onBack }) {
	const day = useVenice((state) => state.day);
	const placed = Object.entries(day).find(([, id]) => id === exp.id)?.[0];
	const [picking, setPicking] = (0, import_react.useState)(false);
	const flash = useFlash();
	const openWalk = useGo();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0 flex-col bg-cream",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative h-[46%] shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: exp.image,
					alt: "",
					className: "h-full w-full object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleButton, {
						tone: "coral",
						label: "Back",
						onClick: onBack,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-6" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartButton, {
						id: exp.id,
						tone: "coral"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "scroller min-h-0 flex-1 overflow-y-auto px-5 pt-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-extrabold tracking-wide text-coral",
						children: exp.category
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-hero text-ink",
						children: exp.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm font-bold text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "size-4 text-teal" }), exp.duration]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4 text-teal" }), exp.area]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-base font-semibold leading-relaxed text-ink",
						children: exp.lede
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-base leading-relaxed text-muted",
						children: exp.story
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-6 font-display text-2xl text-ink",
						children: "The route"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-3 flex flex-col gap-3 pb-4",
						children: exp.stops.map((stop, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-8 shrink-0 place-items-center rounded-full bg-teal text-sm font-extrabold text-cream",
								children: index + 1
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-bold text-ink",
								children: stop.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm leading-snug text-muted",
								children: stop.note
							})] })]
						}, stop.name))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-4 rounded-3xl bg-peach/60 px-4 py-3 text-sm leading-snug text-ink",
						children: exp.tip
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "safe-b flex items-center gap-3 px-4 pt-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => openWalk({
						id: "walk",
						exp: exp.id,
						step: 0
					}),
					className: "flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-coral text-lg font-extrabold text-cream shadow-float",
					children: ["Begin the route", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-5" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setPicking(true),
					className: "h-14 rounded-full bg-teal px-4 text-sm font-extrabold text-cream",
					children: placed ? "On your day" : "Add"
				})]
			}),
			picking ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotSheet, {
				title: exp.title,
				current: placed ?? null,
				onClose: () => setPicking(false),
				onPick: (slot) => {
					useVenice.getState().assign(slot, exp.id);
					flash(`Set for ${slot}`);
					setPicking(false);
				},
				onClear: placed ? () => {
					useVenice.getState().assign(placed, null);
					flash("Removed from your day");
					setPicking(false);
				} : void 0
			}) : null
		]
	});
}
function WalkScreen({ exp, step, onBack, onStep }) {
	const stop = exp.stops[step] ?? exp.stops[0];
	const last = step >= exp.stops.length - 1;
	const go = useGo();
	const flash = useFlash();
	if (!stop) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Scene, {
		src: exp.image,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex items-center justify-between px-4 pt-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleButton, {
				tone: "coral",
				label: "Back",
				onClick: onBack,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-6" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "rounded-full bg-cream/90 px-3 py-1 text-sm font-extrabold text-ink tabular-nums",
				children: [
					step + 1,
					" / ",
					exp.stops.length
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-auto px-4 pb-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "screen-in rounded-card bg-cream px-5 py-5 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-extrabold text-coral",
						children: exp.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-1 text-hero text-ink",
						children: stop.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-base leading-relaxed text-muted",
						children: stop.note
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex gap-1.5",
						"aria-hidden": true,
						children: exp.stops.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cx("h-1.5 rounded-full", index === step ? "w-6 bg-coral" : "w-2 bg-ink/20") }, item.name))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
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
						},
						className: "mt-5 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-coral text-lg font-extrabold text-cream",
						children: [last ? "Save it on my day" : "Next stop", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-5" })]
					})
				]
			})
		})]
	});
}
function ExploreScreen() {
	const [query, setQuery] = (0, import_react.useState)("");
	const [filter, setFilter] = (0, import_react.useState)("All");
	const go = useGo();
	const needle = query.trim().toLowerCase();
	const list = experiences.filter((exp) => {
		const inFilter = filter === "All" || exp.category === filter;
		const blob = `${exp.title} ${exp.area} ${exp.lede} ${exp.category}`.toLowerCase();
		return inFilter && (!needle || blob.includes(needle));
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0 flex-col bg-peach",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-5 pt-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flourish, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-hero text-ink",
					children: "Explore"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-4 flex h-12 items-center gap-2 rounded-full bg-cream px-4 shadow-float",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4 text-teal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: query,
						onChange: (event) => setQuery(event.target.value),
						placeholder: "Rialto, spritz, Burano…",
						"aria-label": "Search experiences",
						className: "w-full bg-transparent text-base text-ink outline-none placeholder:text-muted"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "scroller mt-3 flex gap-2 overflow-x-auto pb-1",
					children: categories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": filter === item,
						onClick: () => setFilter(item),
						className: cx("h-10 shrink-0 rounded-full px-4 text-sm font-extrabold", filter === item ? "bg-teal text-cream" : "bg-cream text-ink"),
						children: item
					}, item))
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "scroller min-h-0 flex-1 overflow-y-auto px-4 pt-3 pb-28",
			children: list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-card bg-cream px-4 py-6 text-center text-muted",
				children: "Nothing under that name. Try Rialto, spritz, or Burano."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-3 pb-4",
				children: list.map((exp) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => go({
						id: "detail",
						exp: exp.id
					}),
					className: "flex w-full gap-3 rounded-card bg-cream p-2 text-left shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExperienceArt, {
						exp,
						className: "size-20 shrink-0 rounded-3xl"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 py-1 pr-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs font-extrabold text-coral",
								children: exp.category
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-display text-xl font-semibold text-ink",
								children: exp.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-sm leading-snug text-muted",
								children: exp.lede
							})
						]
					})]
				}) }, exp.id))
			})
		})]
	});
}
function SavedScreen() {
	const saved = useVenice((state) => state.saved);
	const go = useGo();
	const city = saved.includes("venice");
	const items = experiences.filter((exp) => saved.includes(exp.id));
	const empty = !city && items.length === 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0 flex-col bg-peach",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-5 pt-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flourish, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-hero text-ink",
					children: "Saved"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm font-semibold text-muted",
					children: "Held for the trip you mean to take."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "scroller min-h-0 flex-1 overflow-y-auto px-4 pt-4 pb-28",
			children: empty ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "overflow-hidden rounded-card bg-cream shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/venice/terrace.jpg",
					alt: "",
					className: "h-44 w-full object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl text-ink",
							children: "Nothing saved yet"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-snug text-muted",
							children: "Tap the heart on a view you want to keep. Venice will wait here."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => go({ id: "experience" }),
							className: "mt-4 h-12 rounded-full bg-coral px-5 text-base font-extrabold text-cream",
							children: "Find an experience"
						})
					]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "flex flex-col gap-3 pb-4",
				children: [city ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => go({ id: "home" }, true),
					className: "relative block h-40 w-full overflow-hidden rounded-card text-left shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/venice/hero.jpg",
							alt: "",
							className: "h-full w-full object-cover"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute bottom-4 left-4 font-display text-3xl text-cream",
							children: "Venice"
						})
					]
				}) }) : null, items.map((exp) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => go({
						id: "detail",
						exp: exp.id
					}),
					className: "flex w-full items-center gap-3 rounded-card bg-cream p-2 text-left shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExperienceArt, {
							exp,
							className: "size-16 rounded-3xl"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-display text-xl font-semibold text-ink",
								children: exp.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted",
								children: exp.area
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "mr-2 size-4 fill-current text-coral" })
					]
				}) }, exp.id))]
			})
		})]
	});
}
function ProfileScreen() {
	const name = useVenice((state) => state.name);
	const setName = useVenice((state) => state.setName);
	const day = useVenice((state) => state.day);
	const clearDay = useVenice((state) => state.clearDay);
	const go = useGo();
	const flash = useFlash();
	const [picking, setPicking] = (0, import_react.useState)(null);
	const planned = slots.filter((slot) => day[slot.id]).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0 flex-col bg-peach",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "scroller min-h-0 flex-1 overflow-y-auto px-5 pt-5 pb-28",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-extrabold text-coral",
					children: "My Venice"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-1 block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Your name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: name,
						onChange: (event) => setName(event.target.value),
						placeholder: "Your name",
						"aria-label": "Your name",
						className: "w-full bg-transparent font-display text-hero text-ink outline-none placeholder:text-muted"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-base text-muted",
					children: planned === 0 ? "Leave three moments open. The city will fill them." : `${planned} of 3 moments planned.`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-6 font-display text-2xl text-ink",
					children: "A day worth lingering"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 flex flex-col gap-3 pb-4",
					children: slots.map((slot) => {
						const exp = day[slot.id] ? getExperience(day[slot.id]) : null;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 rounded-card bg-cream p-3 shadow-card",
							children: [
								exp ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExperienceArt, {
									exp,
									className: "size-16 rounded-3xl"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-16 place-items-center rounded-3xl bg-peach text-coral",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "size-6" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-extrabold text-teal",
											children: slot.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-xl font-semibold text-ink",
											children: exp ? exp.title : "Open"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted",
											children: exp ? exp.area : slot.when
										})
									]
								}),
								exp ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": `Remove ${exp.title}`,
									onClick: () => {
										useVenice.getState().assign(slot.id, null);
										flash("Cleared");
									},
									className: "grid size-11 place-items-center text-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setPicking(slot.id),
									className: "h-11 rounded-full bg-coral px-3 text-sm font-extrabold text-cream",
									children: "Add"
								})
							]
						}) }, slot.id);
					})
				}),
				planned > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						clearDay();
						flash("Day cleared");
					},
					className: "mb-4 text-sm font-bold text-muted underline-offset-2 hover:underline",
					children: "Clear the day"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => go({ id: "explore" }, true),
					className: "mb-4 text-sm font-extrabold text-teal",
					children: "Browse places to fill the day"
				})
			]
		}), picking ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
			title: slots.find((slot) => slot.id === picking)?.label ?? "Add",
			onClose: () => setPicking(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mb-4 flex flex-col gap-2",
				children: experiences.map((exp) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						useVenice.getState().assign(picking, exp.id);
						flash(`${exp.title} added`);
						setPicking(null);
					},
					className: "flex w-full items-center gap-3 rounded-3xl bg-peach/50 p-2 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExperienceArt, {
						exp,
						className: "size-14 rounded-2xl"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-bold text-ink",
						children: exp.title
					})]
				}) }, exp.id))
			})
		}) : null]
	});
}
function SlotSheet({ title, current, onClose, onPick, onClear }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
		title: "Add to my day",
		onClose,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-3 text-sm text-muted",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-4 grid gap-2",
				children: slots.map((slot) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onPick(slot.id),
					className: cx("flex h-14 items-center justify-between rounded-full px-5 text-left font-extrabold", current === slot.id ? "bg-teal text-cream" : "bg-peach/70 text-ink"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: slot.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-semibold opacity-80",
						children: slot.when
					})]
				}, slot.id))
			}),
			onClear ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onClear,
				className: "mb-3 text-sm font-bold text-coral",
				children: "Remove from the day"
			}) : null
		]
	});
}
function TipsSheet({ onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		title: "Before you go",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mb-4 flex flex-col gap-3",
			children: tips.map((tip) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "rounded-3xl bg-peach/50 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-xl font-semibold text-ink",
					children: tip.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm leading-snug text-muted",
					children: tip.body
				})]
			}, tip.title))
		})
	});
}
var ActionsContext = (0, import_react.createContext)(null);
function useGo() {
	const actions = (0, import_react.useContext)(ActionsContext);
	if (!actions) throw new Error("Venice actions missing");
	return actions.go;
}
function useFlash() {
	const actions = (0, import_react.useContext)(ActionsContext);
	if (!actions) throw new Error("Venice actions missing");
	return actions.flash;
}
function tabFor(screen) {
	if (screen.id === "home") return "home";
	if (screen.id === "explore") return "explore";
	if (screen.id === "saved") return "saved";
	if (screen.id === "profile") return "profile";
	return null;
}
function VeniceApp() {
	const [stack, setStack] = (0, import_react.useState)([{ id: "home" }]);
	const [selected, setSelected] = (0, import_react.useState)("gondola");
	const [tipsOpen, setTipsOpen] = (0, import_react.useState)(false);
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [note, setNote] = (0, import_react.useState)(null);
	const screen = stack[stack.length - 1] ?? { id: "home" };
	(0, import_react.useEffect)(() => {
		useVenice.persist.rehydrate();
	}, []);
	(0, import_react.useEffect)(() => {
		const img = new Image();
		img.src = "/venice/terrace.jpg";
	}, []);
	(0, import_react.useEffect)(() => {
		if (!note) return;
		const timer = window.setTimeout(() => setNote(null), 2200);
		return () => window.clearTimeout(timer);
	}, [note]);
	const go = (next, replace) => {
		setStack((current) => replace ? [next] : [...current, next]);
	};
	const flash = (message) => setNote(message);
	function back() {
		setStack((current) => current.length > 1 ? current.slice(0, -1) : current);
	}
	const showNav = screen.id === "home" || screen.id === "explore" || screen.id === "saved" || screen.id === "profile";
	const detail = screen.id === "detail" || screen.id === "walk" ? getExperience(screen.exp) : null;
	const screenKey = `${screen.id}-${"exp" in screen ? screen.exp : ""}-${"step" in screen ? screen.step : ""}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionsContext.Provider, {
		value: {
			go,
			flash
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex min-h-dvh items-center justify-center bg-peach sm:p-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				id: "venice-root",
				className: "relative h-dvh w-full overflow-hidden bg-peach sm:h-stage sm:w-phone sm:rounded-shell sm:shadow-float",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "screen-in h-full",
						children: [
							screen.id === "home" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeScreen, {
								onExperience: () => go({ id: "experience" }),
								onTips: () => setTipsOpen(true),
								onMenu: () => setMenuOpen(true)
							}) : null,
							screen.id === "experience" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExperienceScreen, {
								selected,
								onSelect: setSelected,
								onBack: back,
								onAll: () => go({ id: "explore" }, true),
								onStart: () => go({
									id: "detail",
									exp: selected
								})
							}) : null,
							screen.id === "detail" && detail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DetailScreen, {
								exp: detail,
								onBack: back
							}) : null,
							screen.id === "walk" && detail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalkScreen, {
								exp: detail,
								step: screen.step,
								onBack: back,
								onStep: (step) => setStack((current) => [...current.slice(0, -1), {
									id: "walk",
									exp: detail.id,
									step
								}])
							}) : null,
							screen.id === "explore" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExploreScreen, {}) : null,
							screen.id === "saved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SavedScreen, {}) : null,
							screen.id === "profile" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileScreen, {}) : null
						]
					}, screenKey),
					showNav ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-x-0 bottom-0 z-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {
							tab: tabFor(screen),
							onChange: (tab) => go({ id: tab }, true)
						})
					}) : null,
					menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuSheet, { onClose: () => setMenuOpen(false) }) : null,
					tipsOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TipsSheet, { onClose: () => setTipsOpen(false) }) : null,
					note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "absolute bottom-24 left-1/2 z-40 -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-sm font-bold text-cream shadow-float",
						children: note
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "sr-only",
						"aria-live": "polite",
						children: note
					})
				]
			})
		})
	});
}
var SplitComponent = VeniceApp;
//#endregion
export { SplitComponent as component };
