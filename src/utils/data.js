import {
    LuLayoutDashboard,
    LuHandCoins,
    LuLogOut,
    LuWallet,
    LuNewspaper,
    LuBrainCircuit,
    LuWalletMinimal
} from "react-icons/lu";

export const SIDE_MENU_DATA = [
    {
        id: "01",
        label: "Dashboard",
        icon: LuLayoutDashboard,
        path: "/dashboard",
    },
    {
        id: "02",
        label: "Income",
        icon: LuWallet,
        path: "/income",
    },
    {
        id: "03",
        label: "Expenses",
        icon: LuHandCoins,
        path: "/expense",
    },
    {
        id: "04",
        label: "News",
        icon: LuNewspaper,
        path: "/news"
    },
    {
        id: "05",
        label: "Ask AI",
        icon: LuBrainCircuit,
        path: "/ask"
    },
    {
        id: "06",
        label: "Logout",
        icon: LuLogOut,
        path: "logout", // Handle logout separately
    }
]