import { useState } from "react";
import { FaUserCircle } from "react-icons/fa";

const AvatarPicker = ({ onSelect }) => {
    const [selected, setSelected] = useState(null);
    const [open, setOpen] = useState(false);

    // Seeds for random avatar styles
    const seeds = [
        "Leo", "Olivia", "Milo", "Ava", "Charlie", "Sophia", "Lucas", "Emma",
        "Noah", "Isabella", "Ethan", "Mia"
    ];

    const avatars = seeds.map(
        (seed) => `https://api.dicebear.com/7.x/adventurer/svg?seed=${seed}`
    );

    const handleSelect = (avatarUrl) => {
        setSelected(avatarUrl);
        onSelect(avatarUrl);
        setOpen(false);
    };

    return (
        <div className="relative w-full flex flex-col items-center">
            {/* Avatar Trigger */}
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className={`flex items-center justify-center w-24 h-24 rounded-full bg-white shadow-md border-2 ${selected ? "border-blue-500" : "border-gray-300"
                    } focus:ring-2 focus:ring-blue-500 transition duration-200`}
            >
                {selected ? (
                    <img
                        src={selected}
                        alt="Selected avatar"
                        className="w-20 h-20 rounded-full"
                    />
                ) : (
                    <FaUserCircle className="w-14 h-14 text-gray-400" />
                )}
            </button>

            <span className="mt-2 text-gray-600 text-sm font-medium">
                {selected ? "Avatar Selected ✅" : "Choose an avatar"}
            </span>

            {/* Dropdown Panel */}
            {open && (
                <div className="absolute z-10 mt-4 w-80 bg-white border border-gray-200 rounded-2xl shadow-2xl p-5 grid grid-cols-4 gap-4 max-h-60 overflow-y-auto">
                    {avatars.map((url, index) => (
                        <button
                            key={index}
                            type="button"
                            onClick={() => handleSelect(url)}
                            className={`flex items-center justify-center w-16 h-16 rounded-full border-2 ${selected === url ? "border-blue-500" : "border-transparent"
                                } hover:scale-110 transition-transform duration-200`}
                        >
                            <img
                                src={url}
                                alt={`Avatar ${index + 1}`}
                                className="w-14 h-14 rounded-full"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AvatarPicker;
