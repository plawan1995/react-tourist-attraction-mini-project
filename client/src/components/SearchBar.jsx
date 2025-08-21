import { Search } from "lucide-react";

function SearchBar({ keywords, setKeywords }) {
  return (
    <div className="flex items-center bg-white shadow rounded-full px-4 py-2">
      <Search className="text-gray-400 mr-2" size={20} />
      <input
        type="text"
        value={keywords}
        onChange={(e) => setKeywords(e.target.value)}
        className="flex-1 outline-none text-gray-700"
        placeholder="หาที่เที่ยวแล้วไปกัน..."
      />
    </div>
  );
}

export default SearchBar;
