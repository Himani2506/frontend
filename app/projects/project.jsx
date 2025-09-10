"use client";

import Image from "next/image";
import Link from "next/link";

const projects = [
    {
        id: "pink-line",
        title: "Pink Line Extension",
        description: "JLN Stadium to Infopark via Kakkanad",
        image: "/icons/image3.jpg",
    },
    {
        id: "depot-modernization",
        title: "Depot Modernization",
        description: "Fleet expansion and maintenance upgrades",
        image: "/icons/image3.jpg",
    },
    {
        id: "viaduct-installation",
        title: "Viaduct Installation",
        description: "New corridor construction and safety",
        image: "/icons/image3.jpg",
    },
    {
        id: "green-track",
        title: "Green Track System",
        description: "Eco-friendly tracks and noise reduction",
        image: "/icons/image3.jpg",
    },
    {
        id: "water-metro",
        title: "Water Metro Connect",
        description: "Integration with water transport services",
        image: "/icons/image3.jpg",
    },
    {
        id: "solar-integration",
        title: "Solar Integration",
        description: "25% renewable energy implementation",
        image: "/icons/image3.jpg",
    },
];



export default function ProjectsPage() {
    return (
        <div className="bg-gray-50 px-6 py-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold mb-2 text-gray-900">
                    Ongoing Government Projects
                </h1>
                <p className="text-gray-600 mb-8">Overview of current infrastructure development initiatives</p>


                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, idx) => (
                        <div
                            key={idx}
                            className="group bg-white/60 backdrop-blur-sm rounded-xl p-6 hover:bg-white/80 transition-all duration-300 border border-gray-100 shadow-sm hover:shadow-md"
                        >
                            <div className="flex flex-col items-center text-center">
                                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                                    {project.title}
                                </h2>

                                <div className="relative w-32 h-32 mb-4 mx-auto overflow-hidden">
                                    <div className="absolute inset-0 rounded-full bg-gray-100 group-hover:bg-gray-200 transition-all duration-300 ease-in-out transform group-hover:scale-95" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            className="object-cover p-1 rounded-full scale-125 transition-all duration-300 ease-in-out transform group-hover:scale-150 group-hover:rotate-3"
                                            priority
                                        />
                                    </div>
                                </div>

                                <p className="text-gray-500 text-sm">
                                    {project.description}
                                </p>
                                

                                <Link
                                    href={`/projects/${project.id}`}
                                    className="mt-3 px-4 py-1 text-sm font-medium text-gray-600 hover:text-gray-800 border border-gray-200 rounded-full hover:bg-gray-50 transition-all duration-200"
                                >
                                    Open
                                </Link>


                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
