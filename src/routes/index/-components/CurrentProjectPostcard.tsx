"use client";

import { GithubLogoIcon } from "@phosphor-icons/react";
import { withUtm } from "#/lib/utm";
import { type Project, ViewProjectLink } from "./Projects";

const HEART_PATH =
	"M24 42C24 42 3 28.5 3 16C3 8.2 8.6 3.2 15.2 3.2C19.2 3.2 21.7 5.6 24 9.2C26.3 5.6 28.8 3.2 32.8 3.2C39.4 3.2 45 8.2 45 16C45 28.5 24 42 24 42Z";

/** Mecenara app mark: ink tile, lime heart, lime offset tile behind. */
function MecenaraMark({ className }: { className?: string }) {
	return (
		<svg viewBox="0 0 34 34" className={className} aria-hidden>
			<title>Mecenara mark</title>
			<rect
				x="2"
				y="2"
				width="32"
				height="32"
				rx="6"
				fill="#c6f24e"
				stroke="#141414"
				strokeWidth="1"
			/>
			<rect
				x="0"
				y="0"
				width="32"
				height="32"
				rx="6"
				fill="#141414"
				stroke="#141414"
				strokeWidth="2"
			/>
			<path
				fill="#c6f24e"
				transform="translate(7.36 8.08) scale(0.36)"
				d={HEART_PATH}
			/>
		</svg>
	);
}

/** Mecenara wordmark: "mecenara" + outlined lime heart. Ink follows the theme. */
function MecenaraWordmark({ className }: { className?: string }) {
	return (
		<span
			className={`inline-flex items-center gap-[0.12em] font-[Bricolage_Grotesque_Variable] leading-none font-bold tracking-[-0.04em] ${className ?? ""}`}
		>
			mecenara
			<svg viewBox="0 0 48 48" className="size-[0.72em]" aria-hidden>
				<title>Heart</title>
				<path
					d={HEART_PATH}
					fill="#c6f24e"
					stroke="currentColor"
					strokeWidth="5"
					strokeLinejoin="round"
				/>
			</svg>
		</span>
	);
}

function PulseDot() {
	return (
		<span aria-hidden className="relative flex size-2">
			<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75 motion-reduce:animate-none" />
			<span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
		</span>
	);
}

function Stamp() {
	return (
		<div
			aria-hidden
			className="size-14 shrink-0 rotate-3 bg-border p-[3px]"
			style={{
				// Perforated edge: holes only in the padding ring, solid content box.
				WebkitMask:
					"radial-gradient(circle 2.5px at 3px 3px, #0000 98%, #000) -3px -3px / 6px 6px, linear-gradient(#000 0 0) content-box",
				mask: "radial-gradient(circle 2.5px at 3px 3px, #0000 98%, #000) -3px -3px / 6px 6px, linear-gradient(#000 0 0) content-box",
			}}
		>
			<div className="flex h-full w-full items-center justify-center bg-background">
				<MecenaraMark className="size-8" />
			</div>
		</div>
	);
}

function Postmark() {
	const year = new Date().getFullYear();
	return (
		<svg
			aria-hidden
			viewBox="0 0 100 100"
			className="pointer-events-none absolute top-3 right-18 size-16 -rotate-12 text-muted-foreground opacity-50"
		>
			<title>Postmark</title>
			<defs>
				<path
					id="postmark-arc"
					d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
				/>
			</defs>
			<circle
				cx="50"
				cy="50"
				r="46"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
			/>
			<circle
				cx="50"
				cy="50"
				r="27"
				fill="none"
				stroke="currentColor"
				strokeWidth="1"
			/>
			<text
				fontSize="9"
				fontFamily="Space Mono, monospace"
				fill="currentColor"
				letterSpacing="2"
			>
				<textPath href="#postmark-arc">IN PROGRESS · IN PROGRESS ·</textPath>
			</text>
			<text
				x="50"
				y="54"
				textAnchor="middle"
				fontSize="12"
				fontWeight="700"
				fontFamily="Space Mono, monospace"
				fill="currentColor"
			>
				{year}
			</text>
		</svg>
	);
}

export function CurrentProjectPostcard({ project }: { project: Project }) {
	const live = project.live ? withUtm(project.live) : undefined;
	const host = project.live
		? new URL(project.live).host.replace(/^www\./, "")
		: undefined;

	return (
		<div className="p-4">
			<article className="relative grid grid-cols-1 rounded-[10px] border border-border p-1 sm:grid-cols-2">
				{/* Left: picture side */}
				<a
					href={live}
					target="_blank"
					rel="noreferrer"
					aria-label={`Visit ${project.name}`}
					className="group relative flex min-h-50 flex-col items-center justify-center gap-3 overflow-hidden rounded-[6px] border border-border bg-muted outline-none select-none"
				>
					<span className="absolute top-2 left-2 inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
						<PulseDot />
						Currently building
					</span>
					<MecenaraMark className="size-12 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-3 group-focus-visible:-rotate-3 motion-reduce:transition-none" />
					<MecenaraWordmark className="text-3xl" />
					<span className="font-[Fraunces] text-sm text-muted-foreground italic">
						Patron of the creators
					</span>
				</a>

				{/* Right: message + address side, split by a dashed postcard line */}
				<div className="relative flex flex-col gap-3 border-t border-dashed border-border p-3 pt-4 sm:border-t-0 sm:border-l sm:pt-3 sm:pl-4">
					<Postmark />
					<div className="flex items-start justify-between gap-3">
						<h3 className="text-[15px] leading-snug font-semibold">
							{live ? (
								<a
									href={live}
									target="_blank"
									rel="noreferrer"
									className="transition-colors hover:text-primary"
								>
									{project.name}
								</a>
							) : (
								project.name
							)}
						</h3>
						<Stamp />
					</div>

					<p className="text-[13px] leading-snug text-muted-foreground">
						{project.description}
					</p>

					<div className="mt-auto flex flex-col gap-1.5 text-xs">
						<div className="flex items-center justify-between gap-2 border-b border-border pb-1">
							<span className="text-muted-foreground">To</span>
							<span className="font-medium">Every creator</span>
						</div>
						{host ? (
							<div className="flex items-center justify-between gap-2 border-b border-border pb-1">
								<span className="text-muted-foreground">At</span>
								<span className="font-medium">{host}</span>
							</div>
						) : null}
					</div>

					<div className="flex items-center justify-between gap-2">
						{live ? <ViewProjectLink href={live} /> : <span />}
						{project.repo ? (
							<a
								href={withUtm(project.repo)}
								target="_blank"
								rel="noreferrer"
								aria-label={`${project.name} on GitHub`}
								className="shrink-0 text-foreground/80 transition-colors hover:text-foreground"
							>
								<GithubLogoIcon weight="fill" className="size-4.5" />
							</a>
						) : null}
					</div>
				</div>
			</article>
		</div>
	);
}
