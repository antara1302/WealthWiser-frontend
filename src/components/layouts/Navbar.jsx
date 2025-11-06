import { useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { FaChartLine } from "react-icons/fa";
import SideMenu from "./SideMenu";

function Navbar({ activeMenu }) {
    const [openSideMenu, setOpenSideMenu] = useState(false);
    return (
        <div className="flex gap-5 bg-white border border-b border-gray-200/60 backdrop-blur-[2px] py-4 px-7 sticky top-0 z-30">
            <button className="block lg:hidden text-black"
                onClick={() => {
                    setOpenSideMenu(!openSideMenu)
                }} >
                {openSideMenu ? <HiOutlineX className="text-2xl" /> : <HiOutlineMenu className="text-2xl" />}
            </button>
            <div className="flex items-center gap-2">
                <div className="bg-blue-600 p-2 rounded-lg flex items-center justify-center">
                    <FaChartLine className="text-white text-xl" />
                </div>
                <h2 className="text-lg font-semibold text-black tracking-wide">
                    WealthWiser
                </h2>
            </div>
            {openSideMenu && <div className="fixed top-[61px] -ml-4 text-white ">
                <SideMenu activeMenu={activeMenu} />
            </div>}
        </div>
    )
}

export default Navbar;