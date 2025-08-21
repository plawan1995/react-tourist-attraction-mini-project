import { useState } from "react";
import Tag from "./Tag";
import truncate from "../utils/truncate";
import { Link } from "lucide-react";

function TripCard({ trip, onTagClick }) {
    const [copied, setCopied] = useState(false);

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(trip.url);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch (err) {
            console.error("Copy failed", err);
        }
    };
    console.log("TripCard trip:", trip);
    return (
        <div className="flex bg-white shadow rounded-2xl overflow-hidden">
            {/* รูปหลัก */}
            <div className="w-48 h-36 flex-shrink-0">
                <img
                    src={trip.photos?.[0]}
                    alt={trip.title}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* เนื้อหา */}
            <div className="flex-1 p-4 flex flex-col justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-gray-800 mb-1">
                        <a
                            href={trip.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                        >
                            {trip.title}
                        </a>
                    </h2>
                    <p className="text-sm text-gray-500 mb-2">
                        {truncate(trip.description, 120)}
                    </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-2">
                    {trip.tags?.map((tag, i) => (
                        <Tag key={i} label={tag} onClick={() => onTagClick(tag)} />
                    ))}
                </div>

                {/* รูปย่อย */}
                <div className="flex gap-2">
                    {trip.photos?.slice(1, 4).map((p, i) => (
                        <img
                            key={i}
                            src={p}
                            alt=""
                            className="w-16 h-12 object-cover rounded"
                        />
                    ))}
                </div>
            </div>

            {/* ปุ่มลิงก์ */}
            <div className="flex items-center pr-4">
                <button
                    onClick={copyLink}
                    className="p-2 rounded-full hover:bg-gray-100"
                >
                    <Link size={20} className="text-blue-500" />
                </button>
                {copied && (
                    <span className="ml-2 text-xs text-gray-500">คัดลอกแล้ว</span>
                )}
            </div>
        </div>
    );
}

export default TripCard;
