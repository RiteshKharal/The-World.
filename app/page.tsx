"use client";

import Image from "next/image";
import Future from "./slides/future";
import Intro from "./slides/Intro";
import Life from "./slides/life";
import TheConnectedWorld from "./slides/TheConnectedWorld";
import TheEarth from "./slides/TheEarth";
import TheNumbers from "./slides/TheNumbers";
import ThePlanet from "./slides/ThePlanet";
import TheStory from "./slides/TheStory";
import React, { useEffect, useRef, useState } from "react";
import Earth from "./components/Earth";
import Separator from "./components/separator";
import AdvancedEarth, {
	gases,
	Levels,
	today,
} from "./components/EarthWithGases";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CableMap from "./components/WorldCableMap";

export default function Home() {
	const slides = [
		Intro,
		ThePlanet,
		Life,
		TheStory,
		TheEarth,
		TheNumbers,
		Future,
	];

	// -------------------------------------------------
	// CHAPTER TWO
	// -------------------------------------------------

	const OxygenInputRef = useRef<HTMLInputElement>(null);
	const NitrogenInputRef = useRef<HTMLInputElement>(null);
	const LandInputRef = useRef<HTMLInputElement>(null);
	const WaterInputRef = useRef<HTMLInputElement>(null);
	const [GuessSubmitted, setGuessSubmitted] = useState<boolean>(false);
	const [GuessComment, setGuessComment] = useState<string>("");

	function GuessReply() {
		const Guesses: {
			original: number;
			InputRef: React.RefObject<HTMLInputElement | null>;
		}[] = [
			{ original: 21, InputRef: OxygenInputRef },
			{ original: 78, InputRef: NitrogenInputRef },
			{ original: 29, InputRef: LandInputRef },
			{ original: 71, InputRef: WaterInputRef },
		];
		let TotalCorrect = 0;

		Guesses.map((g, i) => {
			const InputRef = g.InputRef;
			const original = g.original;
			if (!InputRef?.current) return;
			const guess = Number(InputRef.current.value);
			const difference = Math.sqrt((guess - original) ** 2);

			if (difference == 0) TotalCorrect += 1;
			InputRef.current.value = `${original}`;
			InputRef.current.disabled = true;
		});

		setGuessComment(`You guessed ${TotalCorrect} correctly!`);
	}

	useEffect(() => {
		if (GuessSubmitted) {
			// eslint-disable-next-line react-hooks/set-state-in-effect
			GuessReply();
		}
	}, [GuessSubmitted]);

	// ----------------------------------------------
	// CHAPTER 3
	// ----------------------------------------------

	const [changes, setChanges] = useState<{
		Temp_Change: string;
		effects: (string | false)[];
	}>();
	const [levels, setLevels] = useState<Levels>(today);
	// const [GasChanges, setGasChanges] = useState([]);

	// ----------------------------------------------
	// CHAPTER 4
	// ----------------------------------------------

	const [VideoTime, setVideoTime] = useState(5);
	const VideoPlayRef = useRef<HTMLVideoElement>(null);

	return (
		<div className="flex flex-col flex-1 bg-zinc-50 font-sans">
			<main className="font-custom text-center items-center flex flex-col bg-amber-100 p-12 min-h-svh text-black space-y-5">
				<header></header>

				<section className="flex flex-col gap-16 text-start w-210 justify-between min-h-[89svh]">
					<h1 className="text-3xl font-bold">The world.</h1>{" "}
					<div className="flex w-full  items-center justify-center">
						{/* <Earth
							size={400}
							ocean="#329BE5"
							land="#18ff19"
							highlight="#B5ED70"
						/> */}

						{/* <Image
							src={"/Earth_Western_Hemisphere_transparent_background.png"}
							width={400}
							height={400}
							alt="TheEarth"
						/> */}

						<Image
							src="/Rotating_earth_animated_transparent.gif"
							alt="Rotation of earth"
							height={352}
							width={352}
						/>
					</div>
					<div className="text-xl font-medium">
						When we say &quot;the world&quot;, we mean Earth and everything on
						it. It is the home of every person who has ever lived, and the only
						planet known to hold life. This is its story, told through one beam
						of sunlight.
					</div>
				</section>

				<Separator />

				<section className="flex flex-col gap-16 text-start w-210 justify-between min-h-[89svh]">
					<h1 className="text-3xl font-bold">Chapter 1: A point of light.</h1>

					<div className="flex w-full  items-center justify-center">
						{/* <Earth
							size={400}
							ocean="#329BE5"
							land="#18ff19"
							highlight="#B5ED70"
						/> */}

						<Image
							src={"/Solar_System_graphic_by_NASA_(wide).png"}
							width={600}
							height={400}
							alt="TheEarth"
						/>
					</div>

					<div className="text-xl font-medium">
						Deep inside the Sun, a packet of energy begins its escape. It takes
						tens of thousands of years to reach the surface, then 8 minutes to
						cross space to a small blue planet. Earth&apos;s equator is about 42
						km wider than its poles.
					</div>
				</section>

				<Separator />

				<section className="flex flex-col gap-16 text-start w-210 justify-between min-h-[89svh] transition duration-200">
					<h1 className="text-3xl font-bold">Chapter 2: The Living Planet. </h1>

					<section className="flex w-full  items-center justify-center flex-row ">
						<div className="mr-25 text-xl flex flex-col gap-6">
							<span className="mb-10">
								Let&apos;s play a game! Guess the amount of each of these
								present in this world
							</span>

							<div className="flex flex-row gap-3 items-center">
								Oxygen:{" "}
								<input
									type="number"
									className="w-16 h-7 bg-white border-amber-900 border rounded-sm p-2"
									ref={OxygenInputRef}
								/>
								%
							</div>

							<div className="flex flex-row gap-3 items-center">
								Nitrogen:{" "}
								<input
									type="number"
									className="w-16 h-7 bg-white border-amber-900 border rounded-sm p-2"
									ref={NitrogenInputRef}
								/>
								%
							</div>

							<div className="flex flex-row gap-3 items-center">
								Land:{" "}
								<input
									type="number"
									className="w-16 h-7 bg-white border-amber-900 border rounded-sm p-2"
									ref={LandInputRef}
								/>
								%
							</div>

							<div className="flex flex-row gap-3 items-center">
								Water:{" "}
								<input
									type="number"
									className="w-16 h-7 bg-white border-amber-900 border rounded-sm p-2"
									ref={WaterInputRef}
								/>
								%
							</div>

							<span className="text-sm text-red-500 h-5">{GuessComment}</span>
							<button
								className="w-23 rounded-xl h-13 bg-blue-500 p-2 text-white font-bold text border-3 border-amber-950 mt-5 cursor-pointer"
								onClick={() => {
									setGuessSubmitted(true);
								}}
							>
								Guess
							</button>
						</div>

						<Earth
							size={400}
							ocean="#329BE5"
							land="#18ff19"
							highlight="#B5ED70"
						/>

						{/* <Image
							src={"/Solar_System_graphic_by_NASA_(wide).png"}
							width={600}
							height={400}
							alt="TheEarth"
						/> */}
					</section>

					<div className="text-xl font-medium">
						{GuessSubmitted
							? `The light lands on the ocean, which covers 71% of Earth's
						surface and reaches nearly 11 km deep at Challenger Deep. Over 80%
						of the seafloor is still unmapped in detail. Above it is air that is
						78% nitrogen and 21% oxygen, and below it, plates move 2-5 cm a
						year.`
							: `The light lands on the ocean, which covers __% of Earth's
						surface and reaches nearly 11 km deep at Challenger Deep. Over 80%
						of the seafloor is still unmapped in detail. Above it is air that is
						__% nitrogen and __% oxygen, and below it, plates move 2-5 cm a
						year.`}
					</div>
				</section>

				<Separator />

				<section className="flex flex-col gap-16 text-start w-210 justify-between min-h-[89svh]">
					<h1 className="text-3xl font-bold">Chapter 3: The Spark of Life.</h1>

					<div className="flex w-full  items-center justify-between">
						<div className="flex flex-col gap-3">
							<div className="flex flex-col gap-3">
								{gases.map((gas) => (
									<label
										key={gas.key}
										style={{ width: "100%", fontSize: 14 }}
										className=""
									>
										{gas.label}: {levels[gas.key]} {gas.unit}
										<input
											type="range"
											min={gas.min}
											max={gas.max}
											step={gas.step}
											value={levels[gas.key]}
											onChange={(event) => {
												const n = {
													...levels,
													[gas.key]: Number(event.target.value),
												};
												setLevels((p) => (n === p ? p : n));
											}}
											defaultValue={gas.base}
											style={{ width: "100%" }}
										/>
									</label>
								))}
							</div>

							<div
								aria-live="polite"
								style={{ fontSize: 14, textAlign: "center" }}
								className="h-full flex-1 mt-3 min-h-15"
							>
								{/* <strong>Temperature change: {changes?.Temp_Change}</strong> */}
								{changes &&
									changes.effects.map((effect) => (
										<div key={String(effect)}>{effect}</div>
									))}
							</div>
						</div>

						<AdvancedEarth
							size={400}
							ocean="#329BE5"
							land="#18ff19"
							highlight="#B5ED70"
							OnChange={(c) => {
								setChanges(c);
							}}
							GASCHANGE={levels}
						/>

						{/* <Image
							src={"/Solar_System_graphic_by_NASA_(wide).png"}
							width={600}
							height={400}
							alt="TheEarth"
						/> */}
					</div>

					<div className="text-xl font-medium">
						Earth formed about 4.5 billion years ago. The earliest evidence of
						life is at least 3.5 billion years old. About 2.4 billion years ago,
						life filled the air with oxygen and reshaped the planet.
					</div>
				</section>

				<Separator />

				<section className="flex flex-col gap-16 text-start w-210 justify-between min-h-[89svh]">
					<h1 className="text-3xl font-bold">Chapter 4: The Human Story</h1>

					<div className="flex w-full  items-center justify-center">
						{/* <Earth
							size={400}
							ocean="#329BE5"
							land="#18ff19"
							highlight="#B5ED70"
						/> */}

						<button
							className="cursor-pointer hover:scale-105 transition-all duration-200"
							type="button"
							onClick={() => {
								if (
									VideoPlayRef.current &&
									VideoPlayRef.current.duration &&
									VideoPlayRef.current.currentTime > 2
								) {
									VideoPlayRef.current.currentTime -= 1;
								}
							}}
						>
							<ChevronLeft size={100} />
						</button>

						<video
							src="/HUMAN_EVO_FINAL.mp4"
							// autoPlay

							muted
							loop
							playsInline
							controls={false}
							// onLoadedMetadata={(e) => {
							// 	e.currentTarget.currentTime =
							// 		(VideoTime / 100) * e.currentTarget.duration;
							// }}
							ref={VideoPlayRef}
							preload="auto"
							className="scale-90 transition-all duration-75"
						/>

						<button
							className="cursor-pointer hover:scale-105 transition-all duration-200"
							type="button"
							onClick={() => {
								const vid = VideoPlayRef.current;
								if (vid && vid.duration && vid.currentTime < vid.duration - 2) {
									vid.currentTime += 1;
								}
							}}
						>
							<ChevronRight size={100} />
						</button>
					</div>

					<div className="text-xl font-medium">
						About 300,000 years ago, Homo sapiens looked up at the same light.
						Farming began about 12,000 years ago, and writing about 5,000 years
						ago. Cleopatra lived closer in time to the Moon landing than to the
						building of the Great Pyramid.
					</div>
				</section>

				<Separator />

				<section className="flex flex-col gap-16 text-start w-210 justify-between min-h-[89svh]">
					<h1 className="text-3xl font-bold">Chapter 5: A Connected Planet</h1>

					<div className="flex w-full  items-center justify-center">
						{/* <Earth
							size={400}
							ocean="#329BE5"
							land="#18ff19"
							highlight="#B5ED70"
						/> */}

						<CableMap />

						{/* <Image
							src={"/Solar_System_graphic_by_NASA_(wide).png"}
							width={600}
							height={400}
							alt="TheEarth"
						/> */}
					</div>

					<div className="text-xl font-medium">
						The light now falls on about 195 countries and about 7,000
						languages. Over half of all people live in cities. Over 95% of
						international internet data travels through undersea cables.
					</div>
				</section>

				<Separator />

				<section className="flex flex-col gap-16 text-start w-210 justify-between min-h-[89svh]">
					<h1 className="text-3xl font-bold">Chapter 6: What Comes Next</h1>

					<div className="flex w-full  items-center justify-center">
						{/* <Earth
							size={400}
							ocean="#329BE5"
							land="#18ff19"
							highlight="#B5ED70"
						/> */}

						{/* <Image
							src={"/Solar_System_graphic_by_NASA_(wide).png"}
							width={600}
							height={400}
							alt="TheEarth"
						/> */}
					</div>

					<div className="text-xl font-medium">
						The sunbeam is still arriving. It is the same Sun that warmed the
						first oceans 4.5 billion years ago, fed the first life, and lit the
						fires of our ancestors 300,000 years ago. <br />
						<br />
						Today its light falls on 8 billion people. The most recent billion
						took only about 11 years to add. In a few centuries, one species has
						grown into a force that shapes the whole planet. Earth has warmed by
						more than 1 °C since pre-industrial times. <br />
						<br />
						The air, the oceans, and the forests that people depend on are the
						ones life spent billions of years building. They are the only ones
						we have, because Earth is the only planet known to hold life. <br />
						<br />
						But the same species that learned to farm, write, and connect the
						world can now see the whole system at once. What happens next
						depends on the choices made about energy, food, and nature. <br />
						<br />
						The light will keep arriving. One Sun, one planet, one connected
						world. What it finds here is up to us.
					</div>
				</section>
			</main>
		</div>
	);
}
