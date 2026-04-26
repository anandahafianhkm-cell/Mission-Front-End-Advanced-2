export default function Navbar({ isLoggedIn, onNavigate, currentPage }) {
    return (
        <nav className="flex justify-between items-center px-10 py-4 bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
            {/* SISI KIRI: Logo sebagai tombol Home */}
            <div 
                className="flex items-center cursor-pointer"
                onClick={() => onNavigate("dashboard")}
            >
                <img src="/Images/Logo.png" alt="Logo VideoBelajar" className="h-8 w-auto" />
            </div>

            {/* SISI KANAN: Menu & Profil */}
            {isLoggedIn && (
                <div className="flex items-center gap-10">
                    <div className="flex gap-8 font-medium">
                        <button
                            onClick={() => onNavigate("allproducts")}
                            className={`${currentPage === "allproducts" ? "text-[#28B380] font-bold" : "text-gray-600"}  transition-colors cursor-pointer`}
                        >
                            Kategori
                        </button>
                    </div>

                    {/* Avatar - Klik untuk Logout (Flow Figma) */}
                    <div 
                        className="w-10 h-10 rounded-full overflow-hidden border-2 border-orange-500 cursor-pointer"
                        onClick={() => {
                            if(confirm("Apakah anda ingin logout?")) onNavigate("login");
                        }}
                    >
                        <img src="/Images/Avatar.png" alt="User" className="w-full h-full object-cover" />
                    </div>
                </div>
            )}
        </nav>
    );
}