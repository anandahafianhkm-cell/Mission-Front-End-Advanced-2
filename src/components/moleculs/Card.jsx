import Button from "../atoms/Button"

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

export default function Card({ title, description, price, imageUrl, mentorName, mentorRole, mentorImage, rating, reviews }) {
    return (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200 hover:shadow-md transition-shadow flex flex-col h-full text-left">

            {/* Gambar Kursus */}
            <div className="relative h-44 w-full overflow-hidden">
                <img
                    src={imageUrl || "https://via.placeholder.com/300x100"}
                    alt={title}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
            console.log("Error loading image at:", imageUrl);
            e.target.src = "https://via.placeholder.com/300x160?text=Cek+Konsol+Browser";
        }}
                />
            </div>


            <div className="p-4 flex flex-col flex-grow space-y-3">
                {/* Judul dan Deskripsi */}
                <div>
                    <h3 className="font-bold text-lg text-gray-800 line-clamp-2 min-h-[2.5rem]">{title}</h3>
                    <p className="text-gray-500 text-xs line-clamp-2 mt-1">{description}</p>
                </div>

                {/* Info Mentor */}
                <div className="flex items-center gap-2">
                    <img
                        src={mentorImage || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"}
                        alt={mentorName}
                        className="w-9 h-9 rounded-md object-cover"
                    />
                    <div className="flex flex-col">
                        <span className="text-xs font-bold text-gray-800 leading-none">{mentorName || "Nama Mentor"}</span>
                        <span className="text-[10px] text-gray-400">{mentorRole || "Senior Tutor"}</span>
                    </div>
                </div>

                {/* Rating dan Harga */}
                <div className="flex justify-between items-center mt-auto pt-2">
                    {/* Rating Bintang */}
                    <div className="flex items-center gap-1">
                        <div>
                            {renderStars(Number(rating))}
                        </div>
                        <span className="text-xs font-bold text-gray-700">{rating || "4,5"}</span>
                        <span className="text-[10px] text-gray-400">({reviews || "0"})</span>
                    </div>

                    {/* Harga */}
                    <div className="text-[#3ECF4C] font-extrabold text-lg">
                        Rp {price?.toLocaleString('id-ID') || "0"}
                    </div>
                </div>         
            </div>
        </div>
    );
}