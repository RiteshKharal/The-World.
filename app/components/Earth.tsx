"use client";

import { useId, useState } from "react";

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

export default function Earth({
	size = 320,
	ocean = "#329BE5",
	land = "#79C94B",
	highlight = "#B5ED70",
	regions = defaultRegions,
}: EarthProps) {
	const [active, setActive] = useState<EarthRegion | null>(null);
	const clipId = `earth-clip-${useId().replace(/:/g, "")}`;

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
			<svg
				viewBox="0 0 260 260"
				width="100%"
				role="group"
				aria-label="Interactive Earth map"
				style={{ display: "block", overflow: "visible" }}
			>
				<defs>
					<clipPath id={clipId}>
						<circle cx="130" cy="130" r="125" />
					</clipPath>
				</defs>

				<circle
					cx="130"
					cy="130"
					r="125"
					fill={ocean}
					stroke="#247CB8"
					strokeWidth="2"
					onClick={() => setActive(null)}
				/>

				<g clipPath={`url(#${clipId})`}>
					{regions.map((region) => (
						<path
							key={region.name}
							d={region.path}
							fill={
								active?.name === region.name
									? highlight
									: (region.color ?? land)
							}
							stroke="#4D963B"
							strokeWidth="1.2"
							strokeLinejoin="round"
							tabIndex={0}
							role="button"
							aria-label={region.name}
							aria-pressed={active?.name === region.name}
							style={{
								cursor: "pointer",
								transition: "fill 150ms ease",
								outline: "none",
							}}
							onMouseEnter={() => setActive(region)}
							onMouseLeave={() => setActive(null)}
							// on={() => setActive(region)}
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
					role="status "
					style={{
						background: "#17212B",
						color: "#FFFFFF",
						padding: "8px 14px",
						borderRadius: 8,
						fontSize: 14,
						textAlign: "center",
						position: "absolute",
					}}
				>
					{active.text}
				</div>
			)}
		</div>
	);
}
