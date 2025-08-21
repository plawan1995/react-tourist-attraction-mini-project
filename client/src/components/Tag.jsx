function Tag({ label, onClick }) {
    return (
        <button
            onClick={onClick}
            className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-blue-100 hover:text-blue-600 transition"
        >
            #{label}
        </button>
    );
}

export default Tag;