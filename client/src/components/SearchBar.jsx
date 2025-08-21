function SearchBar({ keywords, setKeywords, onSearch }) {
    return (
      <div className="flex gap-2">
        <input
          type="text"
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
          className="flex-1 border rounded-lg px-3 py-2"
          placeholder="ค้นหาสถานที่..."
        />
        <button
          onClick={onSearch}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          ค้นหา
        </button>
      </div>
    );
  }
  
  export default SearchBar;
  