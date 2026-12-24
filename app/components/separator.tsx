type SeparatorProps = {
	thickness?: string;
	dash?: string;
	gap?: string;
	color?: string;
};

export default function Separator({
	thickness = "7px",
	dash = "12px",
	gap = "24px",
	color = "currentColor",
}: SeparatorProps) {
	return (
		<svg
			aria-hidden="true"
			width="100%"
			height={thickness}
			style={{ display: "block", overflow: "hidden", flexShrink: 0 }}
			className="mt-14 mb-14"
		>
			<line
				x1="0"
				y1="50%"
				x2="100%"
				y2="50%"
				stroke={color}
				strokeWidth={thickness}
				strokeLinecap="round"
				strokeDasharray={`${dash} ${gap}`}
			/>
		</svg>
	);
}
