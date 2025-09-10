"use client";

import React from "react"
import { GalleryVerticalEnd } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "./ui/sidebar"

// This is sample data.
const data = {
  navMain: [
    {
      title: "Documents",
      url: "#",
      items: [
        {
          title: "My Documents",
          url: "#",
          isActive: true,
        },
        {
          title: "Shared with Me",
          url: "/projects",
        },
        {
          title: "Recent",
          url: "#",
        },
        {
          title: "Favorites",
          url: "#",
        },
        {
          title: "Trash",
          url: "#",
        },
      ],
    },
    {
      title: "Workspaces",
      url: "#",
      items: [
        {
          title: "Personal",
          url: "#",
        },
        {
          title: "Team Projects",
          url: "#",
        },
        {
          title: "Client Files",
          url: "#",
        },
        {
          title: "Archive",
          url: "#",
        },
      ],
    },
    {
      title: "Tools",
      url: "#",
      items: [
        {
          title: "Document Scanner",
          url: "#",
        },
        {
          title: "OCR Recognition",
          url: "#",
        },
        {
          title: "Batch Processing",
          url: "#",
        },
        {
          title: "File Conversion",
          url: "#",
        },
        {
          title: "Document Templates",
          url: "#",
        },
      ],
    },
    {
      title: "Settings",
      url: "#",
      items: [
        {
          title: "User Profile",
          url: "#",
        },
        {
          title: "Storage Management",
          url: "#",
        },
        {
          title: "Security",
          url: "#",
        },
        {
          title: "Integrations",
          url: "#",
        },
        {
          title: "Backup & Sync",
          url: "#",
        },
      ],
    },
    {
      title: "Help & Support",
      url: "#",
      items: [
        {
          title: "Documentation",
          url: "#",
        },
        {
          title: "FAQs",
          url: "#",
        },
        {
          title: "Contact Support",
          url: "#",
        },
      ],
    },
  ],
}

export default function AppSidebar({ className, ...props }) {
  return (
    <Sidebar variant="floating" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#">
                <div
                  className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square w-8 h-8 items-center justify-center rounded-lg">
                  <GalleryVerticalEnd className="w-4 h-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-medium">DOCHIVE</span>
                  <span className="">Document Management</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu className="gap-2">
            {data.navMain.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild>
                  <a href={item.url} className="font-medium">
                    {item.title}
                  </a>
                </SidebarMenuButton>
                {item.items?.length ? (
                  <SidebarMenuSub className="ml-0 border-l-0 px-1.5">
                    {item.items.map((item) => (
                      <SidebarMenuSubItem key={item.title}>
                        <SidebarMenuSubButton asChild isActive={item.isActive}>
                          <a href={item.url}>{item.title}</a>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                ) : null}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
