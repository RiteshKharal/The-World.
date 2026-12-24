import React from "react";
import Image from "next/image";

export default function Intro() {
	return (
		<div className="slides  p-6 text-4xl pt-18 gap-4 space-y-25">
			<h1 className="font-bold text-shadow-2xs text-[7rem] w-full justify-center text-center">
				The Earth
			</h1>

			<main className="flex flex-row justify-center w-full">
				<div className="text-center justify-center items-center">
					Earth is one of eight planets orbiting the Sun. Sunlight takes about 8
					minutes to reach us. Everything you know happens on this thin surface.
				</div>
				<div className="float-right">
					<Image
						src="/Rotating_earth_animated_transparent.gif"
						alt="Rotating Earth"
						width={500}
						height={500}
						unoptimized
					/>
				</div>
			</main>
		</div>
	);
}
