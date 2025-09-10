"use client";

import React, { useState } from "react";
import { Button } from "./ui/button";
import { FileText, FileSpreadsheet, FileImage, File, FileArchive } from "lucide-react"; 
import { AiFillFilePdf, AiFillFileWord } from "react-icons/ai";

// Function to return correct icon based on file type
function getFileIcon(fileType) {
  switch (fileType) {
    case "pdf":
      return <AiFillFilePdf className="text-red-500 w-5 h-5" />;
    case "word":
      return <AiFillFileWord className="text-blue-600 w-5 h-5" />;
    case "excel":
      return <FileSpreadsheet className="text-green-600 w-5 h-5" />;
    case "image":
      return <FileImage className="text-purple-500 w-5 h-5" />;
    case "zip":
      return <FileArchive className="text-yellow-600 w-5 h-5" />;
    default:
      return <FileText className="text-gray-500 w-5 h-5" />;
  }
}

// Example PDF files (replace with your actual files in /public/docs/)
const deadlines = [
  {
    id: 1,
    type: "Safety Circular",
    line: "Immediate update for station staff procedures.",
    date: "12 Sept 2025",
    pdf: "/docs/safety-circular.pdf",
    fileType: "pdf",
    notes: ["Applies to all stations", "Shift supervisors must confirm compliance"],
  },
  {
    id: 2,
    type: "Engineering Drawing",
    line: "Depot track modification approval pending.",
    date: "14 Sept 2025",
    pdf: "/docs/engineering-drawing.docx",
    fileType: "word",
    notes: ["Cross-check with Design team", "Depot expansion alignment required"],
  },
  {
    id: 3,
    type: "Regulatory Directive",
    line: "Compliance note from Commissioner of Metro Rail Safety.",
    date: "15 Sept 2025",
    pdf: "/docs/regulatory-directive.xlsx",
    fileType: "excel",
    notes: ["Affects signalling & safety", "Must be acknowledged within 3 days"],
  },
  {
    id: 4,
    type: "Vendor Invoice",
    line: "Spares procurement requires finance clearance.",
    date: "16 Sept 2025",
    pdf: "/docs/vendor-invoice.jpg",
    fileType: "image",
    notes: ["Check GRN uploaded", "Payment due within 10 days"],
  },
];

export default function Deadlines() {
  const [openDoc, setOpenDoc] = useState(null);

  return (
    <div className="w-full bg-white/50 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50 h-[97%]">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Deadlines</h2>
          <Button variant="outline" size="sm" className="text-gray-600 hover:text-gray-800">
            View All
          </Button>
        </div>

        <ul className="space-y-3">
          {deadlines.map((doc) => (
            <li
              key={doc.id}
              className="flex items-center justify-between p-4 rounded-lg bg-white/70 border border-gray-100 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-start gap-3">
                {/* Dynamic file icon */}
                <div className="mt-1">{getFileIcon(doc.fileType)}</div>

                {/* Text Info */}
                <div className="flex flex-col gap-3">
                  <span className="text-sm font-medium text-gray-900">{doc.type}</span>
                  <span className="text-sm text-gray-600">{doc.line}</span>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="h-1.5 w-1.5 rounded-full bg-amber-500"></div>
                    <span className="text-xs font-medium text-gray-500">Due: {doc.date}</span>
                  </div>
                </div>
              </div>

              <Button 
                size="sm" 
                variant="ghost"
                className="ml-4 hover:bg-gray-100" 
                onClick={() => setOpenDoc(doc)}
              >
                View Details
              </Button>
            </li>
          ))}
        </ul>
      </div>

      {/* Modal for PDF/Doc Preview */}
     {/* Modal for PDF/Doc Preview */}
{openDoc && (
  <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center">
    <div className="bg-white/95 w-11/12 h-5/6 rounded-2xl shadow-xl flex overflow-hidden border border-gray-200">
      
      {/* PDF Section */}
      <div className="w-3/4 h-full bg-gray-50 flex flex-col overflow-hidden">
        <div className="h-12 bg-white border-b flex items-center px-4 justify-between flex-shrink-0">
          <div className="flex items-center gap-2">
            {getFileIcon(openDoc.fileType)}
            <h3 className="font-medium text-gray-700">{openDoc.type}</h3>
          </div>
          <span className="text-sm text-gray-500">Due: {openDoc.date}</span>
        </div>

        {/* Make iframe scrollable */}
        <div className="flex-1 overflow-auto">
          <iframe
            src={openDoc.pdf}
            className="w-full h-full"
            title={openDoc.type}
          />
        </div>
      </div>

      {/* Side Notes Section */}
      <div className="w-1/4 bg-white p-6 border-l overflow-y-auto">
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-gray-800 mb-3 text-lg">Key Points</h3>
            <ul className="space-y-2">
              {openDoc.notes.map((note, idx) => (
                <li key={idx} className="flex gap-2 text-sm text-gray-600">
                  <span className="text-amber-500">•</span>
                  {note}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-3 bg-amber-50 rounded-lg border border-amber-100">
            <p className="text-sm text-amber-700">
              <span className="font-medium block mb-1">Important Note:</span>
              {openDoc.line}
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            className="w-full hover:bg-gray-100"
            onClick={() => setOpenDoc(null)}
          >
            Close Preview
          </Button>
        </div>
      </div>
    </div>
  </div>
)}

      
    </div>
  );
}
