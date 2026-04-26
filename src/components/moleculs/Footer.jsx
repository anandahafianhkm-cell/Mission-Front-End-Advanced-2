import React from 'react';

export default function Footer() {
    return (
        <footer className="w-full bg-white border-t border-gray-200 pt-16 pb-8 mt-20">
            <div className="max-w-7xl mx-auto px-4 md:px-10">
                
                {/* Bagian Atas: Grid 4 Kolom */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 text-left">
                    
                    {/* Kolom 1: Logo & Slogan (Lebih Lebar) */}
                    <div className="md:col-span-5 space-y-5">
                        <img src="/Images/Logo.png" alt="VideoBelajar" className="h-8" />
                        <div className="space-y-3">
                            <h4 className="font-bold text-gray-800 text-lg leading-tight">
                                Gali Potensi Anda Melalui Pembelajaran <br /> Video di hariesok.id!
                            </h4>
                            <p className="text-gray-600 text-sm">
                                Jl. Usman Effendi No. 50 Lowokwaru, Malang
                            </p>
                            <p className="text-gray-600 text-sm font-semibold">+62-877-7123-1234</p>
                        </div>
                    </div>

                    {/* Kolom 2: Kategori */}
                    <div className="md:col-span-2 space-y-4">
                        <h4 className="font-bold text-gray-800">Kategori</h4>
                        <ul className="space-y-2 text-gray-500 text-sm">
                            <li className="hover:text-orange-500 cursor-pointer">Digital & Teknologi</li>
                            <li className="hover:text-orange-500 cursor-pointer">Pemasaran</li>
                            <li className="hover:text-orange-500 cursor-pointer">Manajemen Bisnis</li>
                            <li className="hover:text-orange-500 cursor-pointer">Pengembangan Diri</li>
                            <li className="hover:text-orange-500 cursor-pointer">Desain</li>
                        </ul>
                    </div>

                    {/* Kolom 3: Perusahaan */}
                    <div className="md:col-span-2 space-y-4">
                        <h4 className="font-bold text-gray-800">Perusahaan</h4>
                        <ul className="space-y-2 text-gray-500 text-sm">
                            <li className="hover:text-orange-500 cursor-pointer">Tentang Kami</li>
                            <li className="hover:text-orange-500 cursor-pointer">FAQ</li>
                            <li className="hover:text-orange-500 cursor-pointer">Kebijakan Privasi</li>
                            <li className="hover:text-orange-500 cursor-pointer">Ketentuan Layanan</li>
                            <li className="hover:text-orange-500 cursor-pointer">Bantuan</li>
                        </ul>
                    </div>

                    {/* Kolom 4: Komunitas */}
                    <div className="md:col-span-3 space-y-4">
                        <h4 className="font-bold text-gray-800">Komunitas</h4>
                        <ul className="space-y-2 text-gray-500 text-sm">
                            <li className="hover:text-orange-500 cursor-pointer">Tips Sukses</li>
                            <li className="hover:text-orange-500 cursor-pointer">Blog</li>
                        </ul>
                    </div>
                </div>

                <hr className="my-10 border-gray-200" />

                {/* Bagian Bawah: Copyright & Sosmed */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-5">
                    <p className="text-gray-400 text-sm">
                        @2023 hariesok.id All Rights Reserved.
                    </p>
                    
                    <div className="flex gap-3">
                        {['LinkedIn', 'Facebook', 'Instagram', 'Twitter'].map((item) => (
                            <div key={item} className="w-9 h-9 border border-gray-300 rounded-full flex items-center justify-center text-[10px] font-bold text-gray-500 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all cursor-pointer">
                                {item.substring(0, 2).toUpperCase()}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}