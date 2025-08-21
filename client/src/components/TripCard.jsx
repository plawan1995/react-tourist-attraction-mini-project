function TripCard({ trip, onTagClick }) {
    return (
        <div className="flex bg-white rounded-2xl shadow-md overflow-hidden p-4 mb-6">
            {/* รูปใหญ่ซ้าย */}
            <div className="w-40 h-32 flex-shrink-0">
                <img
                    src={trip.photos?.[0]}
                    alt={trip.title}
                    className="w-full h-full object-cover rounded-xl"
                />
            </div>

            {/* เนื้อหาขวา */}
            <div className="ml-4 flex flex-col justify-between flex-1">
                {/* ชื่อเรื่อง */}
                <h2 className="text-lg font-semibold mb-1">{trip.title}</h2>

                {/* คำบรรยาย */}
                <p className="text-gray-600 text-sm line-clamp-2 mb-2">
                    {trip.description}
                </p>

                {/* เจ้าของโพสต์ */}
                <p className="text-xs text-gray-400 mb-2">โดย {trip.owner}</p>

                {/* Gallery รูปเล็ก */}
                <div className="flex gap-2 overflow-x-auto">
                    {trip.photos?.slice(1, 4).map((photo, i) => (
                        <img
                            key={i}
                            src={photo}
                            alt="gallery"
                            className="w-16 h-12 object-cover rounded-md"
                        />
                    ))}
                </div>

                {/* Tag ด้านล่าง */}
                <div className="flex gap-2 mt-3 flex-wrap">
                    {trip.tags?.map((tag, idx) => (
                        <span
                            key={idx}
                            onClick={() => onTagClick(tag)}
                            className="px-2 py-1 bg-blue-100 text-blue-600 text-xs rounded-full cursor-pointer hover:bg-blue-200"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default TripCard;