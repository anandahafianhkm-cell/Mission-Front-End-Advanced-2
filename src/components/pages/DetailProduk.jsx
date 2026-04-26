import { useState } from "react";
import Footer from "../moleculs/Footer";
import Navbar from "../organisms/Navbar";
import Card from "../moleculs/Card";

const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars.push(<span key={i} className="text-yellow-400 text-lg">★</span>);
        } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
            stars.push(<span key={i} className="relative text-gray-300 text-lg inline-block">★<span className="absolute top-0 left-0 overflow-hidden w-[50%] text-yellow-400">★</span></span>);
        } else {
            stars.push(<span key={i} className="text-gray-300 text-lg">★</span>);
        }
    }
    return stars;
};

const benefits = [
    { icon: "Images/Vector 1.jpg", label: "Ujian Akhir" },
    { icon: "Images/Vector 2.png", label: "7 Dokumen" },
    { icon: "Images/Vector 3.png", label: "Pretest" },
    { icon: "Images/Vector 4.png", label: "49 Video" },
    { icon: "Images/Vector 5.png", label: "Sertifikat" },
];

const bahasaPengantar = [
    { icon: "Images/Vector 6.png", label: "Bahasa Indonesia" },
];

const kurikulum = [
    {
        id: 1,
        judul: "The basics of user experience design",
        info: [
            { icon: "Images/Play.png", label: "Video" },
            { icon: "Images/Time.png", label: "12 Menit" }
        ]
    },
    {
        id: 2,
        judul: "Jobs in the field of user experience",
        info: [
            { icon: "Images/Play.png", label: "Video" },
            { icon: "Images/Time.png", label: "12 Menit" }
        ]
    },
    {
        id: 3,
        judul: "The product development life cycle",
        info: [
            { icon: "Images/Play.png", label: "Video" },
            { icon: "Images/Time.png", label: "12 Menit" }
        ]
    }
];

const kurikulumDua = [
    {
        id: 1,
        judul: "The basics of user experience design",
        info: [
            { icon: "Images/Play.png", label: "Video" },
            { icon: "Images/Time.png", label: "12 Menit" }
        ]
    },
    {
        id: 2,
        judul: "Jobs in the field of user experience",
        info: [
            { icon: "Images/Play.png", label: "Video" },
            { icon: "Images/Time.png", label: "12 Menit" }
        ]
    },
    {
        id: 3,
        judul: "The produk development life cycle",
        info: [
            { icon: "Images/Play.png", label: "Video" },
            { icon: "Images/Time.png", label: "12 Menit" }
        ]
    }
];

const kurikulumTiga = [
    {
        id: 1,
        judul: "The basics of user experience design",
        info: [
            { icon: "Images/Play.png", label: "Video" },
            { icon: "Images/Time.png", label: "12 Menit" }
        ]
    },
    {
        id: 2,
        judul: "Jobs in the field of user experience",
        info: [
            { icon: "Images/Play.png", label: "Video" },
            { icon: "Images/Time.png", label: "12 Menit" }
        ]
    },
    {
        id: 3,
        judul: "The produk development life cycle",
        info: [
            { icon: "Images/Play.png", label: "Video" },
            { icon: "Images/Time.png", label: "12 Menit" }
        ]
    }
];

const kurikulumEmpat = [
    {
        id: 1,
        judul: "The basics of user experience design",
        info: [
            { icon: "Images/Play.png", label: "Video" },
            { icon: "Images/Time.png", label: "12 Menit" }
        ]
    },
    {
        id: 2,
        judul: "Jobs in the field of user experience",
        info: [
            { icon: "Images/Play.png", label: "Video" },
            { icon: "Images/Time.png", label: "12 Menit" }
        ]
    },
    {
        id: 3,
        judul: "The produk development life cycle",
        info: [
            { icon: "Images/Play.png", label: "Video" },
            { icon: "Images/Time.png", label: "12 Menit" }
        ]
    }
];

const reviews = [
    {
        id: 1,
        foto: "/Images/Profil Senior Talent.png",
        nama: "Gregorius Edrik Lawanto",
        position: "Senior Talent Acquisition of WingsGroup",
        komentar: "Berkarier di bidang HR selama lebih dari 3 tahun. Saat ini bekerja sebagai Senior Talent Acquisition Specialist di Wings Group Indonesia (Sayap Mas Utama) selama hampir 1 tahun.",
        rating: 3.5
    },
    {
        id: 2,
        foto: "/Images/Profil Senior Talent.png",
        nama: "Gregorius Edrik Lawanto",
        position: "Senior Talent Acquisition of WingsGroup",
        komentar: "Berkarier di bidang HR selama lebih dari 3 tahun. Saat ini bekerja sebagai Senior Talent Acquisition Specialist di Wings Group Indonesia (Sayap Mas Utama) selama hampir 1 tahun.",
        rating: 3.5
    },
];

const relatedProducts = [
    {
        id: 1,
        title: "Big 4 Auditor Financial Analyst",
        description: "Mulai transformasi dengan instruktur profesional dan harga yang terjangkau",
        price: "300.000",
        imageUrl: "/Images/Gambar-1-Beranda.png",
        mentorName: "Jenna Ortega",
        mentorRole: "Senior Accountant di Gojek",
        rating: "4.9",
        reviews: "120"
    },
    {
        id: 2,
        title: "Big 4 Auditor Financial Analyst",
        description: "Bikin tampilan website modern tanpa ribet pakai CSS manual",
        price: "300.000",
        imageUrl: "/Images/Gambar-2-Beranda.png",
        mentorName: "Jenna Ortega",
        mentorRole: "Senior Accountant di Gojek",
        rating: "4.9",
        reviews: "120"
    },
    {
        id: 3,
        title: "Big 4 Auditor Financial Analyst",
        description: "Gabungkan kekuatan backend Laravel dan Frontend react",
        price: "300.000",
        imageUrl: "/Images/Gambar-3-Beranda.png",
        mentorName: "Jenna Ortega",
        mentorRole: "Senior Accountant di Gojek",
        rating: "4.9",
        reviews: "120"
    }
];




export default function DetailProduk({ product }) {
    const [isOpenIntroduction, setIsOpenIntroduction] = useState(true);
    const [isOpenUniversal, setIsOpenUniversal] = useState(true);
    const [isOpenDesign, setIsOpenDesign] = useState(true);
    const [isOpenUx, setIsOpenUx] = useState(true);
    if (!product) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <p className="text-gray-500 font-bold">Silahkan untuk memilih coourse yang anda inginkan terlebih dahulu ya</p>
            </div>

        );
    }


    return (


        <div className="bg-[#FFFDF5] min-h-screen font-sans text-gray">
            <div className="max-w-7xl mx-auto px-4 md:px-10 py-10">

                {/* Navigasi Atas */}
                <nav className="text-sm text-gray-500 mb-6">
                    Beranda / Desain / <span className="text-gray-900 font-[400]">Gapai Karier Impianmu sebagai Seorang UI/UX Designer & Product Manager</span>
                </nav>

                {/* Gambar Atas ...*/}
                <div className="relative w-full h-[350px] md:h-[450px] rounded-3xl overflow-hidden shadow-2xl">
                    <img
                        src="/Images/Background Image-Beranda-Hero Atas.jpg"
                        alt="Hero Banner"
                        className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60 flex flex-col items-start justify-center px-6">
                        <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-tight max-w-4xl tracking-tight">
                            Revolusi Pembelajaran: Temukan Ilmu Baru melalui Platform Video Interaktif!
                        </h1>
                        <p className="text-4xl md:text-2xl font-[500] leading-relaxed text-white text-left mt-4">
                            Belajar bersama tutor profesional di Video Course.
                            <br /> Kapanpun, di manapun.
                        </p>
                        <div>
                            <span className="text-xl text-yellow-400">★★★★★</span>
                            <span className="ml-2 text-sm text-blue-100">3.5(86)</span>
                        </div>
                    </div>
                </div>

                {/* Deskripsi dan Sisi Kanan*/}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <div className="mt-8 grid grid-cols-1 lg:grid-cols-1 gap-8">
                            <div className="lg:col-span-2 space-y-8 border border-gray-400 rounded-lg p-4">
                                <h1 className="font-semibold">Deskripsi</h1>
                                <p className="text-justify">
                                    Foundations of User Experience (UX) Design adalah yang pertama dari rangkaian tujuh kursus yang akan membekali Anda dengan keterampilan yang dibutuhkan untuk melamar pekerjaan tingkat pemula dalam desain pengalaman pengguna. Desainer UX fokus pada interaksi yang dilakukan orang dengan produk seperti situs web, aplikasi, seluler, dan objek fisik. Desaigner UX membuat interaksi sehari-hari itu dapat digunakan, menyenangkan, dan dapat diakses. Peran seorang desainer UX tingkat pemula mungkin termasuk berempati dengan pengguna, menentukan poin rasa sakit mereka, memunculkan ide untuk solusi desain, membuat wireframe, protoipe, dan market, dan menguji desain untuk mendapatkan umpan balik.
                                </p>
                            </div>
                        </div>

                        {/* Belajar bersama Tutor Profesional */}
                        <div className="bg-white p-3 mt-2 rounded-2xl border border-gray-500 shadow-sm max-w-4xl">
                            <h2 className="text-2xl font-semibold mb-6">Belajar bersama Tutor Profesional</h2>

                            {/* Tutor  */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-1 mt-1">
                                {/* Tutor 1 */}
                                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 md:p-6 space-y-4">
                                    <div className="space-y-4">
                                        <div className="flex grid-cols-2 align items-center border-5">
                                            <img src="/Images/Profil Senior Talent.png" alt="Gregorius Edrik Lawanto" className="w-16 h-16 rounded-full object-cove flex-shrink-0" />
                                            <div className="flex-grid-rows-2 m-3">
                                                <h3 className="font-semibold text-lg">Gregorius Edrik Lawanto</h3>
                                                <p className="text-gray-600 text-sm">Senior Talent Acquisition di WingsGroup</p>
                                            </div>
                                        </div>
                                        <div className="flex-grid-rows-2 border-2">
                                            <p>Berkarier di bidang HR selama lebih dari 3 tahun. Saat ini bekerja sebagai Senior Talent Acquisition Specialist di Wings Group Indonesia (Sayap Mas Utama) selama hampir 1 tahun.</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Tutor 2 */}
                                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 md:p-6 space-y-4">
                                    <div className="space-y-4">
                                        <div className="flex grid-cols-2 align items-center border-5">
                                            <img src="/Images/Profil Senior Talent.png" alt="Gregorius Edrik Lawanto" className="w-16 h-16 rounded-full object-cove flex-shrink-0" />
                                            <div className="flex-grid-rows-2 m-3">
                                                <h3 className="font-semibold text-lg">Gregorius Edrik Lawanto</h3>
                                                <p className="text-gray-600 text-sm">Senior Talent Acquisition di WingsGroup</p>
                                            </div>
                                        </div>
                                        <div className="flex-grid-rows-2 border-2">
                                            <p>Berkarier di bidang HR selama lebih dari 3 tahun. Saat ini bekerja sebagai Senior Talent Acquisition Specialist di Wings Group Indonesia (Sayap Mas Utama) selama hampir 1 tahun.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                    {/* Uji Coba Sisi Kanan */}
                    <div className="lg:col-span-1 mt-8">
                        {/* Judul */}
                        <h2 className="font-bold text-lg">Gapai Karier Impianmu sebagai Seorang UI/UX Designer & Product Manager</h2>

                        {/* Harga dan Diskon */}
                        <div className="flex items-center gap-4 mb-3 mt-4">
                            <span className="text-xl text-green-600 font-bold">Rp 250K</span>
                            <span className="text-xl text-gray-600 line-through">Rp 500K</span>
                            <span className="bg-[#FFBD3B] text-white font-bold px-3 py-1 rounded-md">Diskon 50%</span>
                        </div>

                        <h1 className="text-blue-600 font-bold text-xl">Penawaran spesial tersisa 2 hari lagi!</h1>
                        <button className="bg-[#3ECF4C] w-full text-white px-3 py-3 rounded-md font-bold mt-4">Beli Sekarang</button>

                        <h1 className="mt-4 font-bold text-xl">Kelas ini Sudah Termasuk</h1>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 mt-5">
                            {benefits.map((item, index) => (
                                <div key={index} className="flex items-center gap-3 text-gray-700">
                                    <img
                                        src={item.icon}
                                        alt={item.label}
                                        className="w-6 h-6 md:w-7 md:h-7 object-contain flex-shrink-0"
                                    />
                                    <p className="font-medium">{item.label}</p>
                                </div>
                            ))}
                        </div>

                        <h1 className="mt-4 font-bold text-xl mt-8">Bahasa Pengantar</h1>
                        <div className="flex">
                            {bahasaPengantar.map((item, index) => (
                                <div key={index} className="flex items-center gap-3 text-gray-700 mt-3">
                                    <img
                                        src={item.icon}
                                        alt={item.label}
                                        className="w-6 h-6 md:w-7 md:h-7 object-contain flex-shrink-0"
                                    />
                                    <p className="font-medium">{item.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>


                    {/* Masuk bagian Kamu Akan Mempelajari */}
                    <div className="lg:col-span-2 border-2 min-h-100">
                        <h2 className="mt-2 font-bold text-lg p-2">Kamu akan Mempelajari</h2>
                        <div>
                            <div className="flex items-center justify-between p-2" onClick={() => setIsOpenIntroduction(!isOpenIntroduction)}>
                                <h1 className="mt-2 text-green-600 font-bold text-lg">Introduction to Course 1: Foundation of User Experience Design</h1>
                                <span className={`text-[15px] text-gray-400 transition-transform duration-300 cursor-pointer ${isOpenIntroduction ? "rotate-180" : ""}`}>▲</span>
                            </div>
                            {isOpenIntroduction && (
                                <div className="flex flex-col justify-between mt-3">
                                    {kurikulum.map((items) => (
                                        <div
                                            key={items.id}
                                            className="flex flex-row items-center justify-between p-4 border-1 border-gray-300 mt-4"
                                        >
                                            <h3 className="">{items.judul}</h3>
                                            <div className="flex flex-row gap-4 items-center">
                                                {items.info.map((detail, index) => (
                                                    <div key={index} className="flex items-center gap-2">
                                                        <div className="w-6 h-6 flex items-center justify-center">
                                                            <img src={detail.icon} alt="" className="max-w-full max-h-full object-contain" />
                                                        </div>
                                                        <span className="text-sm font-medium text-gray-600">{detail.label}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div>
                            <div className="flex items-center justify-between p-2" onClick={() => setIsOpenUniversal(!isOpenUniversal)}>
                                <h1 className="mt-2 text-green-600 font-bold text-lg">Universal design, inclusive design, adn equity-focused design</h1>
                                <span className={`text-[15px] text-gray-400 transition-transform duration-300 cursor-pointer ${isOpenUniversal ? "rotate-180" : ""}`}>▲</span>
                            </div>
                            {isOpenUniversal && (
                                <div className="flex flex-col justify-between mt-3">
                                    {kurikulumDua.map((items) => (
                                        <div
                                            key={items.id}
                                            className="flex flex-row items-center justify-between p-4 border-1 border-gray-300 mt-4"
                                        >
                                            <h3 className="">{items.judul}</h3>
                                            <div className="flex flex-row gap-4 items-center">
                                                {items.info.map((detail, index) => (
                                                    <div key={index} className="flex item-center gap-2">
                                                        <div className="w-6 h-6 flex items-center justify-center">
                                                            <img src={detail.icon} alt="" className="max-w-full max-h-full object-contain" />
                                                        </div>
                                                        <span className="text-sm font-medium text-gray-600">{detail.label}</span>
                                                    </div>
                                                ))}

                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                        </div>

                        <div>
                            <div className="flex items-center justify-between p-2" onClick={() => setIsOpenDesign(!isOpenDesign)}>
                                <h1 className="mt-2 text-green-600 font-bold text-lg">Introduction to Design sprints</h1>
                                <span className={`text-[15px] text-gray-400 transition-transform duration-300 cursor-pointer ${isOpenDesign ? "rotate-180" : ""}`}>▲</span>
                            </div>
                            {isOpenDesign && (
                                <div className="flex flex-col justify-between mt-3">
                                    {kurikulumTiga.map((items) => (
                                        <div
                                            key={items.id}
                                            className="flex flex-row items-center justify-between p-4 border-1 border-gray-300 mt-4"
                                        >
                                            <h3 className="">{items.judul}</h3>
                                            <div className="flex flex-row gap-4 items-center">
                                                {items.info.map((detail, index) => (
                                                    <div key={index} className="flex item-center gap-2">
                                                        <div className="w-6 h-6 flex items-center justify-center">
                                                            <img src={detail.icon} alt="" className="max-w-full max-h-full object-contain" />
                                                        </div>
                                                        <span className="text-sm font-medium text-gray-600">{detail.label}</span>
                                                    </div>
                                                ))}

                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div>
                            <div className="flex items-center justify-between p-2" onClick={() => setIsOpenUx(!isOpenUx)}>
                                <h1 className="mt-2 text-green-600 font-bold text-lg">Introduction to UX research</h1>
                                <span className={`text-[15px] text-gray-400 transition-transform duration-300 cursor-pointer ${isOpenUx ? "rotate-180" : ""}`}>▲</span>
                            </div>
                            {isOpenUx && (
                                <div className="flex flex-col justify-between mt-3">
                                    {kurikulumTiga.map((items) => (
                                        <div
                                            key={items.id}
                                            className="flex flex-row items-center justify-between p-4 border-1 border-gray-300 mt-4"
                                        >
                                            <h3 className="">{items.judul}</h3>
                                            <div className="flex flex-row gap-4 items-center">
                                                {items.info.map((detail, index) => (
                                                    <div key={index} className="flex item-center gap-2">
                                                        <div className="w-6 h-6 flex items-center justify-center">
                                                            <img src={detail.icon} alt="" className="max-w-full max-h-full object-contain" />
                                                        </div>
                                                        <span className="text-sm font-medium text-gray-600">{detail.label}</span>
                                                    </div>
                                                ))}

                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                            {reviews.map((rev) => (
                                <div key={rev.id} className="p-6 border border-gray-200 rounded-2xl bg-white shadow-sm">
                                    <div className="flex items-center gap-4 mb-4">
                                        <img src={rev.foto} className="w-12 h-12 rounded-full" alt="" />
                                        <div>
                                            <h4 className="font-bold text-sm">{rev.nama}</h4>
                                            <p className="text-xs text-gray-500">{rev.position}</p>
                                        </div>
                                    </div>
                                    <p className="text-gray-600 text-sm mb-4 italic">{rev.komentar}</p>
                                    <div className="flex justify-between items-center mt-auto">
                                        <div className="flex items-center gap-2">
                                            {renderStars(rev.rating)}
                                            <span className="font-bold text-sm text-gray-600">{rev.rating}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="border-2 border-solid border-black-500 mt-20">
                    <div className="mb-8">
                        <h2 className="text-3xl font-extrabold text-gray-800 tracking-light">Video Pembelajaran Lainnya</h2>
                        <p className="text-gray-500 mt-1 font-medium">Ekspansi Pengetahuan Anda dengan Rekomendasi Spesial Kami</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {relatedProducts.map((course) => (
                            <Card
                                key={course.id}
                                title={course.title}
                                description={course.description}
                                price={course.price}
                                imageUrl={course.imageUrl}
                                mentorName={course.mentorName}
                                mentorRole={course.mentorRole}
                                rating={course.rating}
                                reviews={course.reviews}
                            />
                        ))}
                    </div>
                </div>
                <div>
                    <Footer />
                </div>

            </div>

        </div>
    )
}

