"use client";

import { useEffect, useId, useState } from "react";

export type EarthRegion = {
	name: string;
	text: string;
	path: string;
	color?: string;
};

type EarthProps = {
	size?: number;
	ocean?: string;
	land?: string;
	highlight?: string;
	regions?: EarthRegion[];
	OnChange?: (changes: {
		Temp_Change: string;
		effects: (string | false)[];
	}) => void;
	GASCHANGE: Levels;
};

const defaultRegions: EarthRegion[] = [
	{
		name: "North America",
		text: "North America",
		path: "M35 65 L58 40 91 29 122 36 139 51 132 68 113 73 103 91 86 96 79 116 64 111 56 94 42 89 Z",
	},
	{
		name: "South America",
		text: "South America",
		path: "M83 119 L103 113 123 128 129 149 117 168 111 190 96 209 89 190 88 169 77 145 Z",
	},
	{
		name: "Europe",
		text: "Europe",
		path: "M132 62 L146 48 164 46 179 56 174 72 158 81 142 76 130 80 Z",
	},
	{
		name: "Africa",
		text: "Africa",
		path: "M134 87 L154 80 175 86 189 104 185 124 174 140 163 166 150 174 140 153 137 133 124 113 126 98 Z",
	},
	{
		name: "Asia",
		text: "Asia",
		path: "M174 48 L192 35 215 43 233 60 241 79 232 99 216 104 209 120 196 112 186 94 174 82 180 67 Z",
	},
	{
		name: "Australia",
		text: "Australia",
		path: "M196 158 L213 149 230 155 235 172 224 186 204 187 190 176 Z",
	},
	{
		name: "Greenland",
		text: "Greenland",
		path: "M116 20 L139 15 152 26 145 42 129 49 117 38 Z",
	},
];

export const gases = [
	{
		key: "n2",
		label: "Nitrogen",
		unit: "%",
		min: 0,
		max: 90,
		step: 1,
		base: 78,
	},
	{ key: "o2", label: "Oxygen", unit: "%", min: 0, max: 40, step: 1, base: 21 },
	{
		key: "co2",
		label: "Carbon dioxide",
		unit: "ppm",
		min: 100,
		max: 2000,
		step: 10,
		base: 420,
	},
	{
		key: "ch4",
		label: "Methane",
		unit: "ppm",
		min: 0.3,
		max: 20,
		step: 0.1,
		base: 1.9,
	},
	{
		key: "h2o",
		label: "Water vapor",
		unit: "% of today",
		min: 25,
		max: 200,
		step: 5,
		base: 100,
	},
	{
		key: "o3",
		label: "Ozone",
		unit: "% of today",
		min: 0,
		max: 150,
		step: 5,
		base: 100,
	},
] as const;

type Gas = (typeof gases)[number]["key"];
export type Levels = Record<Gas, number>;

export const today = Object.fromEntries(
	gases.map((gas) => [gas.key, gas.base]),
) as Levels;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

const mix = (from: string, to: string, amount: number) =>
	`color-mix(in srgb, ${to} ${Math.round(clamp(amount) * 100)}%, ${from})`;

function simulate({ n2, o2, co2, ch4, h2o, o3 }: Levels) {
	const change =
		3 * Math.log2(co2 / 420) +
		0.5 * Math.log2(ch4 / 1.9) +
		2 * Math.log2(h2o / 100);

	return {
		change,
		pressure: (n2 + o2 + 1) / 100,
		heat: clamp(change / 8),
		ice: clamp(-change / 6),
		uv: clamp(1 - o3 / 100),
		suffocation: clamp((15 - o2) / 15),
		fire: clamp((o2 - 25) / 15),
		acid: clamp((co2 - 420) / 1580),
		haze: clamp((ch4 - 1.9) / 18),
	};
}

export default function AdvancedEarth({
	size = 320,
	ocean = "#329BE5",
	land = "#79C94B",
	highlight = "#B5ED70",
	regions = defaultRegions,
	OnChange,
	GASCHANGE,
}: EarthProps) {
	const [active, setActive] = useState<EarthRegion | null>(null);
	const [levels, setLevels] = useState<Levels>(today);
	const clipId = `earth-clip-${useId().replace(/:/g, "")}`;
	const { change, pressure, heat, ice, uv, suffocation, fire, acid, haze } =
		simulate(levels);

	const water = mix(
		mix(ocean, "#2F7F73", Math.max(acid, heat)),
		"#BFE4F2",
		ice,
	);
	const coast = heat > 0 ? water : ice > 0 ? "#D9C79A" : "#4D963B";
	const coastWidth = 1.2 + heat * 9 + ice * 6;
	const sky = mix(mix("#8FD3FF", "#E8943A", haze), "#B5523B", heat);

	const landColor = (base: string) =>
		mix(
			mix(
				mix(mix(base, "#C9A15A", Math.max(heat, uv)), "#7A6A55", suffocation),
				"#C2471F",
				fire,
			),
			"#F4F9FC",
			ice,
		);

	const effects = [
		change > 1 && "Warming: seas rise, coasts flood, land dries",
		change < -1 && "Cooling: ice spreads, sea level falls",
		acid > 0.1 && "Extra CO₂ makes the ocean more acidic",
		uv > 0.2 && "Thin ozone: UV damages plants",
		suffocation > 0 && "Low oxygen: most animal life struggles",
		fire > 0 && "High oxygen: wildfires increase",
		pressure < 0.6 && "Thin air: liquid water evaporates more easily",
	].filter(Boolean);

	useEffect(() => {
		if (!OnChange) return;

		const AllChanges = {
			Temp_Change: `${change > 0 ? "+" : ""} ${change.toFixed(1)} °C`,
			effects: effects,
		};

		OnChange(AllChanges);
	}, [OnChange, change, effects]);

	useEffect(() => {
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setLevels(GASCHANGE);
	}, [GASCHANGE]);

	return (
		<div
			style={{
				width: size,
				maxWidth: "100%",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				gap: 8,
			}}
		>
			<div style={{ position: "relative", width: "100%" }}>
				<svg
					viewBox="-25 -25 310 310"
					width="100%"
					role="group"
					aria-label="Interactive Earth map"
					style={{ display: "block" }}
				>
					<defs>
						<clipPath id={clipId}>
							<circle cx="130" cy="130" r="125" />
						</clipPath>
					</defs>

					<circle
						cx="130"
						cy="130"
						r={125 + pressure * 12}
						fill="none"
						strokeWidth={pressure * 24}
						style={{ stroke: sky, opacity: clamp(pressure * 0.5) }}
					/>

					<circle
						cx="130"
						cy="130"
						r="125"
						stroke="#247CB8"
						strokeWidth="2"
						style={{ fill: water }}
						onClick={() => setActive(null)}
					/>

					<g clipPath={`url(#${clipId})`}>
						{regions.map((region) => (
							<path
								key={region.name}
								d={region.path}
								strokeWidth={coastWidth}
								strokeLinejoin="round"
								tabIndex={0}
								role="button"
								aria-label={region.name}
								style={{
									fill:
										active?.name === region.name
											? highlight
											: landColor(region.color ?? land),
									stroke: coast,
									cursor: "pointer",
									transition: "fill 150ms ease",
									outline: "none",
								}}
								onMouseEnter={() => setActive(region)}
								onMouseLeave={() => setActive(null)}
								onFocus={() => setActive(region)}
								onBlur={() => setActive(null)}
								onClick={(event) => {
									event.stopPropagation();
									setActive(region);
								}}
								onKeyDown={(event) => {
									if (event.key === "Enter" || event.key === " ") {
										event.preventDefault();
										setActive(region);
									}

									if (event.key === "Escape") {
										setActive(null);
									}
								}}
							/>
						))}
					</g>
				</svg>

				{active && (
					<div
						role="status"
						style={{
							position: "absolute",
							bottom: 0,
							left: "50%",
							transform: "translateX(-50%)",
							pointerEvents: "none",
							whiteSpace: "nowrap",
							background: "#17212B",
							color: "#FFFFFF",
							padding: "8px 14px",
							borderRadius: 8,
							fontSize: 14,
						}}
					>
						{active.text}
					</div>
				)}
			</div>
			{/* 
			{gases.map((gas) => (
				<label key={gas.key} style={{ width: "100%", fontSize: 14 }}>
					{gas.label}: {levels[gas.key]} {gas.unit}
					<input
						type="range"
						min={gas.min}
						max={gas.max}
						step={gas.step}
						value={levels[gas.key]}
						onChange={(event) =>
							setLevels({ ...levels, [gas.key]: Number(event.target.value) })
						}
						style={{ width: "100%" }}
					/>
				</label>
			))} 
             */}

			<button
				type="button"
				className="cursor-pointer"
				onClick={() => setLevels(today)}
			>
				Reset to today
			</button>

			<div aria-live="polite" style={{ fontSize: 14, textAlign: "center" }}>
				<strong>
					Temperature change: {change > 0 ? "+" : ""}
					{change.toFixed(1)} °C
				</strong>
				{/* {effects.map((effect) => (
					<div key={String(effect)}>{effect}</div>
				))} */}
			</div>
		</div>
	);
}
