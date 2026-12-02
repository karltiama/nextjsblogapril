"use client";

import { useState, type ComponentType } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Menu, UserRound } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Button } from "./ui/button";
import { Icons } from "./icons";
import { siteConfig } from "@/config/site";
import { cn } from "@/components/lib/utils";

const pages = [
	{ href: "/", label: "Home" },
	{ href: "/blog", label: "Blog" },
	{ href: "/projects", label: "Projects" },
	{ href: "/about", label: "About" },
];

type IconComponent = ComponentType<{ className?: string }>;

const elsewhere: { href: string; label: string; icon: IconComponent }[] = [
	{ href: siteConfig.links.github, label: "GitHub", icon: Icons.gitHub },
	{ href: siteConfig.links.linkedin, label: "LinkedIn", icon: UserRound },
	{ href: siteConfig.links.twitter, label: "X", icon: Icons.twitter },
	{ href: siteConfig.links.strava, label: "Strava", icon: Icons.strava },
	{ href: `mailto:${siteConfig.links.email}`, label: "Email", icon: Mail },
];

function isActive(pathname: string | null, href: string) {
	if (!pathname) return false;
	return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function MobileNav() {
	const [open, setOpen] = useState(false);
	const pathname = usePathname();
	const close = () => setOpen(false);

	return (
		<Sheet open={open} onOpenChange={setOpen}>
			<SheetTrigger asChild>
				<Button
					variant="outline"
					className="h-11 w-11 px-0 sm:hidden hover:border-blue-400/50 hover:text-blue-400">
					<Menu className="h-5 w-5" />
					<span className="sr-only">Open menu</span>
				</Button>
			</SheetTrigger>
			<SheetContent
				side="right"
				aria-describedby={undefined}
				className="flex w-[85%] max-w-xs flex-col gap-0 overflow-y-auto border-white/10 bg-[#0a0a0f] px-4 pb-8 pt-4">
				<div className="flex min-h-11 items-center pl-2 pr-12">
					<SheetTitle asChild>
						<Link
							href="/"
							onClick={close}
							className="flex items-center gap-2 text-base font-bold text-white">
							<Icons.logo className="h-5 w-5" />
							Karl Tiama
						</Link>
					</SheetTitle>
				</div>
				<p className="pl-2 text-sm text-slate-400">Full-stack developer</p>

				<nav aria-label="Pages" className="mt-6 flex flex-col gap-1">
					{pages.map(({ href, label }) => {
						const active = isActive(pathname, href);
						return (
							<Link
								key={href}
								href={href}
								onClick={close}
								aria-current={active ? "page" : undefined}
								className={cn(
									"flex h-12 items-center rounded-lg px-3 text-base font-medium transition-colors",
									active
										? "bg-white/[0.06] text-white"
										: "text-slate-300 hover:bg-white/[0.04] hover:text-blue-400"
								)}>
								{active && (
									<span aria-hidden="true" className="mr-3 h-1.5 w-1.5 rounded-full bg-blue-400" />
								)}
								{label}
							</Link>
						);
					})}
				</nav>

				<p className="mt-8 px-3 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">
					Elsewhere
				</p>
				<ul className="mt-2 flex flex-col gap-1">
					{elsewhere.map(({ href, label, icon: Icon }) => {
						const external = href.startsWith("http");
						return (
							<li key={label}>
								<a
									href={href}
									onClick={close}
									{...(external ? { target: "_blank", rel: "noreferrer" } : {})}
									className="flex h-12 items-center gap-3 rounded-lg px-3 text-[15px] text-slate-300 transition-colors hover:bg-white/[0.04] hover:text-blue-400">
									<span
										aria-hidden="true"
										className="flex h-4 w-4 shrink-0 items-center justify-center text-slate-400 [&>svg]:h-4 [&>svg]:w-4">
										<Icon />
									</span>
									{label}
								</a>
							</li>
						);
					})}
				</ul>
			</SheetContent>
		</Sheet>
	);
}
