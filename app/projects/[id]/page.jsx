"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Dashboard from "../dashboard";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

const projects = [
  {
    id: "pink-line",
    title: "Pink Line Extension",
    description: "JLN Stadium to Infopark via Kakkanad",
    keywords: ["Metro", "Extension", "Kakkanad"],
    image: "/icons/image.jpg",
    relevantDocs: [
      { name: "Safety Guidelines.pdf", date: "2023-12-15", details: "Operational safety doc", size: "800 KB" },
      { name: "Noise Reduction Study.docx", date: "2024-01-05", details: "Noise analysis report", size: "450 KB" },
      { name: "Public Feedback.xlsx", date: "2024-02-12", details: "Survey responses", size: "1.6 MB" },
    ],
  },
];

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="p-10 flex flex-col items-center justify-center min-h-screen bg-gray-50">
        <div className="text-3xl mb-2">⚠️</div>
        <div className="text-lg text-gray-600 font-semibold">Project not found.</div>
      </div>
    );
  }

  return (
    <SidebarProvider style={{ "--sidebar-width": "19rem" }}>
      <SidebarInset className="flex min-h-screen bg-gray-50">
        <div className="flex-1 flex flex-col min-h-screen">
          <Dashboard />

          <main className="flex-1 flex flex-col items-center py-10 px-4 space-y-8 w-full">

            {/* Header: Logo + Title */}
            <div className="flex items-center gap-4 w-full max-w-2xl mb-2">
              <div className="relative w-10 h-10 rounded-md overflow-hidden border border-gray-200 bg-gray-100 flex-shrink-0">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="40px"
                  priority
                />
              </div>
              <h1 className="text-2xl font-bold text-neutral-800 tracking-tight">
                {project.title}
              </h1>
            </div>

            {/* Description */}
            <div className="w-full flex flex-col items-center">
              <div className="w-[80%] max-w-2xl bg-white/90 shadow rounded-xl px-8 py-5 border border-gray-100 text-center">
                <h2 className="text-base font-semibold text-neutral-700 mb-2 opacity-80"> Description</h2>
                <p className="text-base text-neutral-600 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>

            {/* Keywords */}
            <div className="w-full flex flex-col items-center">
              <div className="w-[80%] max-w-2xl bg-white/90 shadow rounded-xl px-8 py-5 border border-gray-100">
                <h2 className="text-base font-semibold text-neutral-700 mb-3 opacity-80"> Keywords</h2>
                <div className="flex flex-wrap gap-2">
                  {project.keywords.map((kw, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-medium bg-neutral-100 text-neutral-700 rounded-full border border-neutral-200"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Relevant Documents */}
            <div className="w-full flex flex-col items-center">
              <div className="w-[80%] max-w-2xl">
                <h2 className="text-base font-semibold text-neutral-700 mb-2 opacity-80"> Relevant Documents</h2>
                <div className="divide-y divide-gray-100 rounded-lg border border-gray-100 bg-white/90 shadow">
                  {project.relevantDocs.map((doc, i) => (
                    <div
                      key={i}
                      className="flex flex-col sm:flex-row justify-between items-start sm:items-center px-4 py-3 hover:bg-neutral-50 transition"
                    >
                      <div>
                        <p className="font-medium text-neutral-900">{doc.name}</p>
                        <p className="text-xs text-neutral-500">{doc.details}</p>
                      </div>
                      <div className="flex flex-row gap-4 mt-2 sm:mt-0">
                        <span className="text-xs text-neutral-400">{doc.date}</span>
                        <span className="text-xs text-neutral-400">{doc.size}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* File Overview */}
            <div className="w-full flex flex-col items-center">
              <div className="w-[80%] max-w-3xl">
                <h2 className="text-base font-semibold text-neutral-700 mb-2 opacity-80"> File Overview</h2>
                <div className="overflow-x-auto rounded-lg border border-gray-100 bg-white/90 shadow">
                  <table className="min-w-full text-sm text-left">
                    <thead>
                      <tr className="bg-neutral-100 text-neutral-700 font-semibold">
                        <th className="px-4 py-2">Name</th>
                        <th className="px-4 py-2">Date Added</th>
                        <th className="px-4 py-2">Details</th>
                        <th className="px-4 py-2">File Size</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      <tr>
                        <td className="px-4 py-2">Project Plan.pdf</td>
                        <td className="px-4 py-2">2024-05-12</td>
                        <td className="px-4 py-2">Main planning document</td>
                        <td className="px-4 py-2">2.3 MB</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2">Budget.xlsx</td>
                        <td className="px-4 py-2">2024-06-01</td>
                        <td className="px-4 py-2">Cost breakdown</td>
                        <td className="px-4 py-2">1.1 MB</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2">Design.docx</td>
                        <td className="px-4 py-2">2024-07-18</td>
                        <td className="px-4 py-2">Architecture draft</td>
                        <td className="px-4 py-2">850 KB</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2">Survey.pdf</td>
                        <td className="px-4 py-2">2024-08-05</td>
                        <td className="px-4 py-2">Public opinion data</td>
                        <td className="px-4 py-2">1.5 MB</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}