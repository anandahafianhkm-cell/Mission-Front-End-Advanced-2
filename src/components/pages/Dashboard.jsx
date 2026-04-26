import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setData, addItem, deleteItem, updateItem } from "../../store/redux/dataSlice";
import Card from "../moleculs/Card";
import Footer from "../moleculs/Footer";
import { getAllCourses, updateCourse, deleteCourse, addCourse } from "../../services/api/coursesApi";

export default function Dashboard({ onExplore, onSeeDetail }) {
    const dispatch = useDispatch();
    const courses = useSelector((state) => state.data.items);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [currentId, setCurrentId] = useState(null);
    const [formData, setFormData] = useState({
        title: "",
        desc: "",
        price: "",
        imageUrl: "/Images/Gambar-7-Beranda.png",
        mentorName: "",
        mentorRole: "",
        rating: "5",
        reviews: "0",

    });
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await getAllCourses();
                dispatch(setData(data));
            } catch (error) {
                console.error("Gagal memuat data:", error)
            }
        };
        loadData();
    }, [dispatch]);

    const handleDelete = async (id) => {
        if (!id) {
            console.error("ID Kosong!");
            return;
        }
        if (window.confirm("Yakin ingin menghapus kursus ini?")) {
            try {
                await deleteCourse(id);
                dispatch(deleteItem(id));
                console.log(`Berhasil menghapus ID: ${id}`);
            } catch (error) {
                console.error("Gagal menghapus data di server", error);
                alert("Gagal menghapus data di server. Cek terminal json-server kamu.");

            }
        }
    };

    const handleOpenAdd = () => {
        setIsEditMode(false);
        setFormData({ title: "", desc: "", price: "", imageUrl: "/Images/Gambar-7-Beranda.png", mentorName: "", mentorRole: "", rating: "5", reviews: "0" });
        setIsModalOpen(true);
    };

    const handleOpenEdit = (course) => {
        setIsEditMode(true);
        setCurrentId(course.id);
        setFormData(course);
        setIsModalOpen(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            if (isEditMode) {
                const updatedData = await updateCourse(currentId, formData);
                dispatch(updateItem(updatedData));
            } else {
                const dataDariServer = await addCourse(formData);
                dispatch(addItem(dataDariServer));
            }
            setIsModalOpen(false);
        } catch (error) {
            alert("Gagal menyimpan data");
        }
    };



    return (
        <div className="w-full bg-white">
            <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 space-y-12">

                {/* 1. HERO BANNER SECTION (FIXED: GELAP & TEKS TENGAH) */}
                <section className="relative w-full h-[350px] md:h-[450px] rounded-3xl overflow-hidden shadow-2xl">
                    <img
                        src="/Images/Background Image-Beranda-Hero Atas.jpg"
                        alt="Hero Banner"
                        className="w-full h-full object-cover"
                    />
                    {/* Overlay Hitam Lebih Gelap (bg-black/60) & Teks Tengah Sempurna */}
                    <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center px-10 text-white text-center space-y-5">
                        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight max-w-4xl tracking-tight">
                            Revolusi Pembelajaran: Temukan Ilmu Baru melalui Platform Video Interaktif!
                        </h1>
                        <p className="text-gray-100 max-w-2xl text-lg md:text-xl font-medium">
                            Temukan ilmu baru yang menarik dan mendalam melalui koleksi video pembelajaran berkualitas tinggi. Tidak hanya itu, Anda juga dapat berpartisipasi dalam latihan interaktif yang akan meningkatkan pemahaman Anda.
                        </p>
                        <button
                            onClick={onExplore}
                            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3 rounded-xl transition-all shadow-lg active:scale-95 mt-4"
                        >
                            Temukan Video Course untuk Dipelajari
                        </button>
                    </div>
                </section>

                {/* 2. JUDUL & TOMBOL AKSI */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-800 tracking-tight">Koleksi Video Pembelajaran Unggulan</h2>
                        <p className="text-gray-500 mt-1 font-medium">Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!</p>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={handleOpenAdd}
                            className="bg-[#3ECF4C] hover:bg-green-600 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md active:scale-95"
                        >
                            + Tambah Kursus
                        </button>
                        <button
                            onClick={onExplore}
                            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md active:scale-95"
                        >
                            Lihat Semua
                        </button>
                    </div>
                </div>

                {/* 3. FILTER TABS */}
                <div className="flex gap-10 border-b border-gray-100 overflow-x-auto pb-4 scrollbar-hide">
                    {["Semua Kelas", "Pemasaran", "Desain", "Pengembangan Diri", "Bisnis"].map((tab, index) => (
                        <button
                            key={index}
                            className={`whitespace-nowrap text-sm font-bold transition-all ${index === 0
                                ? "text-orange-500 border-b-4 border-orange-500 pb-4"
                                : "text-gray-400 hover:text-gray-800 pb-4"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* 4. COURSE GRID (3 KOLOM) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {courses.map((course) => (
                        <div key={course.id} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
                            <div className="flex-grow cursor-pointer" onClick={() => onSeeDetail(course)}>
                                <Card
                                    title={course.title}
                                    description={course.desc}
                                    price={course.price}
                                    imageUrl={course.imageUrl}
                                    mentorName={course.mentorName}
                                    mentorRole={course.mentorRole}
                                    rating={course.rating}
                                    reviews={course.reviews}
                                />
                            </div>

                            <div className="p-5 grid grid-cols-2 gap-4 bg-gray-50/50 border-t border-gray-50">
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleOpenEdit(course); }}
                                    className="bg-white text-blue-600 py-2.5 rounded-xl text-xs font-black border border-blue-100"
                                >
                                    EDIT
                                </button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleDelete(course.id); }}
                                    className="bg-white text-blue-600 py-2.5 rounded-xl text-xs font-black border border-red-100"
                                >
                                    HAPUS
                                </button>
                            </div>
                        </div>
                    ))}

                </div>

                {/* 5. NEWSLETTER SECTION */}
                <div className="relative w-full rounded-[40px] overflow-hidden mt-20 min-h-[350px] flex items-center justify-center shadow-2xl">
                    <div className="absolute inset-0">
                        <img
                            src="/Images/Background-Images-Newsletter.jpg"
                            alt="Newsletter Background"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/70"></div> {/* Newsletter juga dibuat lebih gelap */}
                    </div>

                    <div className="relative z-10 w-full max-w-2xl px-8 text-center text-white space-y-8">
                        <div className="space-y-3">
                            <h4 className="text-orange-400 uppercase tracking-[0.3em] text-xs font-black">Newsletter</h4>
                            <h2 className="text-3xl md:text-5xl font-black">Mau Belajar Lebih Banyak?</h2>
                            <p className="text-gray-300 text-sm md:text-lg font-medium">
                                Daftarkan email kamu untuk mendapatkan info kursus terbaru, promo menarik, dan tips belajar gratis setiap minggunya!
                            </p>
                        </div>

                        <div className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
                            <input
                                type="email"
                                placeholder="Masukkan Emailmu"
                                className="flex-grow px-6 py-4 rounded-2xl text-gray-900 outline-none focus:ring-4 focus:ring-orange-500/50 font-medium"
                            />
                            <button className="bg-[#FFBD3A] hover:bg-orange-500 text-white font-black px-10 py-4 rounded-2xl transition-all shadow-lg active:scale-95">
                                SUBSCRIBE
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Test */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
                        <h2 className="text-2xl font-bold mb-6 text-gray-800">
                            {isEditMode ? "Edit Kursus" : "Tambah Kursus Baru"}
                        </h2>
                        <form onSubmit={handleSave} className="space-y-4">
                            <input
                                className="w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-orange-500"
                                placeholder="Judul Kursus"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                required
                            />
                            <textarea
                                className="w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-orange-500"
                                placeholder="Deskripsi"
                                value={formData.desc}
                                onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                                required
                            />
                            <input
                                className="w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-orange-500"
                                placeholder="Harga (Contoh: 250.000)"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                required
                            />
                            <input
                                className="w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-orange-500"
                                placeholder="Nama Mentor"
                                value={formData.mentorName}
                                onChange={(e) => setFormData({ ...formData, mentorName: e.target.value })}
                                required
                            />

                            <div className="flex gap-4 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-300 transition-all"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 bg-orange-500 text-white py-3 rounded-xl font-bold hover:bg-orange-600 shadow-lg transition-all"
                                >
                                    Simpan
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            <Footer />
        </div>
    );
}