'use client';

import AppSidebar from "../../components/app-sidebar"
import dynamic from 'next/dynamic';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../components/ui/breadcrumb"
import { Separator } from "../../components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "../../components/ui/sidebar"
import Deadlines from "../../components/deadline";
const IntegrationBar = dynamic(() => import('../../components/integrationBar'), {
  ssr: false
});

const UploadFiles = dynamic(() => import('/components/uploadFile'), {
  ssr: false
});

export default function Page() {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "19rem"
        }
      }>
      <AppSidebar />
      <SidebarInset className="flex flex-col h-screen">
        <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 data-[orientation=vertical]:h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="/">
                  Home
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>Dashboard</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        
        <div className="flex-1 overflow-auto">
          <IntegrationBar />
          <div className="flex gap-6 p-6">
            {/* Left side - Deadlines */}
            <div className="flex-1">
              <Deadlines />
            </div>
            
            {/* Right side - Upload Files */}
            <div className="w-[400px]">
              <UploadFiles />
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
