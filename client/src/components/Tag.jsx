function Tag({ label, onClick }) {
    return (
        <button
            onClick={onClick}
            className="bg-gray-200 px-2 py-1 rounded-full text-sm hover:bg-gray-300"
        >
            {label}
        </button>
    );
}

export default Tag;
