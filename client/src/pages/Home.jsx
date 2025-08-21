import { useEffect, useState } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import TripCard from "../components/TripCard";

function Home() {
    const [trips, setTrips] = useState([]);
    const [keywords, setKeywords] = useState("");

    const fetchTrips = async (query = "") => {
        try {
            const result = await axios.get(
                `http://localhost:4001/trips?keywords=${query}`
            );
            console.log("API result:", result.data.data);
            if (result.status === 200) {
                setTrips(result.data.data)
            }


            // // ✅ ตรวจสอบว่าเป็น array เลย หรือหุ้มอยู่ใน object
            // if (Array.isArray(result.data)) {
            //     setTrips(result.data);
            // } else if (result.data.trips && Array.isArray(result.data.trips)) {
            //     setTrips(result.data.trips);
            // } else {
            //     setTrips([]);
            // }
        } catch (err) {
            console.error("Error fetching trips", err);
            setTrips([]);
        }
    };

    // ✅ initial load
    useEffect(() => {
        fetchTrips();
    }, []);

    // ✅ auto search: ทุกครั้งที่ keywords เปลี่ยน
    useEffect(() => {
        if (keywords !== "") {
            fetchTrips(keywords);
        } else {
            fetchTrips();
        }
    }, [keywords]);
    console.log("cat", trips)

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-6 text-blue-500 text-center">
                    เที่ยวไหนดี
                </h1>

                {/* ✅ พิมพ์แล้วค้นหาเลย */}
                <SearchBar
                    keywords={keywords}
                    setKeywords={setKeywords}
                />

                <div className="grid gap-6 mt-6">
                    {trips.length > 0 ? (
                        trips.map((trip) => (
                            <TripCard
                                key={trip.eid || trip.id}
                                trip={trip}
                                onTagClick={(tag) => {
                                    if (!keywords.includes(tag)) {
                                        const newKeywords = keywords
                                            ? `${keywords} ${tag}`
                                            : tag;
                                        setKeywords(newKeywords);
                                        fetchTrips(newKeywords);
                                    }
                                }}
                            />
                        ))
                    ) : (
                        <p className="text-gray-500 text-center">
                            ไม่พบผลลัพธ์การค้นหา
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Home;
