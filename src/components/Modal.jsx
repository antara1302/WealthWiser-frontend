function Modal({ children, isOpen, onClose, title }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/40 backdrop-blur-sm">
            {/* Modal container */}
            <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                    <button
                        type="button"
                        className="text-gray-400 hover:bg-gray-100 hover:text-gray-700 rounded-full p-1 transition"
                        onClick={onClose}
                    >
                        <svg
                            className="w-4 h-4"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 14 14"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M1 1l12 12M13 1L1 13" />
                        </svg>
                    </button>
                </div>

                {/* Body */}
                <div className="p-5">{children}</div>
            </div>
        </div>
    );
}

export default Modal;
