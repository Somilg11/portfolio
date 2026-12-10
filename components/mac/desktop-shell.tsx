"use client";

import { usePathname } from "next/navigation";
import type { Post } from "@/lib/posts";
import { ThemeProvider } from "@/components/theme-provider";
import { SoundProvider } from "@/components/sound-provider";
import { MenuBar } from "@/components/mac/menu-bar";
import { Dock } from "@/components/mac/dock";
import { Spotlight } from "@/components/mac/spotlight-host";
import { WindowProvider } from "@/components/windows/window-manager";
import { WindowLayer } from "@/components/windows/window-layer";

export function DesktopShell({ children, posts }: { children: React.ReactNode; posts: Post[] }) {
  const pathname = usePathname();

  if (pathname === "/") return <>{children}</>;

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <SoundProvider>
        <WindowProvider posts={posts}>
          <div className="mac-desktop" aria-hidden />
          <MenuBar />
          <div className="min-h-[calc(100vh-1.75rem)] pb-20 pt-7">{children}</div>
          <WindowLayer />
          <Dock />
          <Spotlight />
        </WindowProvider>
      </SoundProvider>
    </ThemeProvider>
  );
}
