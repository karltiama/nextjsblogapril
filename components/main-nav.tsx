"use client";

import { siteConfig } from "@/config/site";
import Link from "next/link";
import { Icons } from "./icons";
import { usePathname } from "next/navigation";
import { cn } from "@/components/lib/utils";
import { useEffect, useState } from "react";

export function MainNav() {
	const pathname = usePathname();
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	return (
		<nav className="flex items-center space-x-4 lg:space-x-6">
			<Link
				href="/"
				className="mr-6 flex items-center space-x-2 transition-colors hover:text-blue-400">
				<Icons.logo className="h-6 w-6" />
				<span className="whitespace-nowrap font-bold">
					Karl Tiama
					<span className="hidden md:inline"> - Full-Stack Developer</span>
				</span>
			</Link>
			<Link
				href="/blog"
				className={cn(
					"text-sm font-medium transition-colors hover:text-blue-400 hidden sm:inline-block",
					mounted && pathname === "/blog" ? "text-foreground" : "text-foreground/60"
				)}>
				Blog
			</Link>
			<Link
				href="/projects"
				className={cn(
					"text-sm font-medium transition-colors hover:text-blue-400 hidden sm:inline-block",
					mounted && pathname === "/projects" ? "text-foreground" : "text-foreground/60"
				)}>
				Projects
			</Link>
			<Link
				href="/about"
				className={cn(
					"text-sm font-medium transition-colors hover:text-blue-400 hidden sm:inline-block",
					mounted && pathname === "/about" ? "text-foreground" : "text-foreground/60"
				)}>
				About
			</Link>

		</nav>
	);
}
