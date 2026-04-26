import Input from "../atoms/Input";
import Button from "../atoms/Button";

export default function Login({ onSwitch, onLogin }) {
    return (
        <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md border border-gray-100">
            {/* Header Form */}
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Masuk ke Akun</h2>
                <p className="text-gray-500 text-sm mt-2">
                    "Yuk, lanjutin belajarmu bersama di videoBelajar."
                </p>
            </div>

            {/* Form Input */}
            <form className="space-y-4 text-left">
                <Input
                    label="E Mail"
                    type="email"
                    placeholder="iyan@example.com"
                    name="email"
                />

                <div className="space-y-1">
                    <Input
                        label="Kata Sandi"
                        type="password"
                        placeholder="**********"
                        name="password"
                    />
                    <div className="text-right">
                        <a href="#" style={{ color: '#333333' }} className="text-xs text-primary font-semibold hover:underline">
                            Lupa Password
                        </a>
                    </div>
                </div>

                {/* Tombol Aksi */}
                <div className="pt-2 space-y-3">
                    <Button
                        text="Masuk"
                        variant="primary"
                        onClick={(e) => {
                            e.preventDefault(); // Mencegah browser refresh
                            onLogin();          // Menjalankan fungsi pindah halaman
                        }}
                        style={{ backgroundColor: '#3ECF4C' }}
                        className="w-full py-2.5 bg-[#3ECF4C] text-white font-semibold rounded-md hover:bg-green-600 transition-all"
                    />
                    <Button text="Daftar" variant="secondary" onClick={(e) => {
                        e.preventDefault();
                        onSwitch();
                    }}
                        style={{
                            backgroundColor: '#E8F9E9',
                            color: '#3ECF4C',
                            borderColor: '#3ECF4C'
                        }}
                    />
                </div>
            </form>

            {/* Test Tulisan Atau */}

            <div className="relative flex py-4 items-center">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="flex-shrink mx-4 text-gray-400 text-xs">Atau</span>
                <div className="flex-grow border-t border-gray-300"></div>
            </div>

            {/* Test Tombol Login Google */}
            <button
                type="button"
                className="w-full py-2.5 border border-gray-300 rounded-lg flex items-center justify-center gap-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-all shadow-sm bg-white"
            >
                <img
                    src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                    alt="google"
                    className="w-5 h-5"

                />
                <span>Masuk dengan Google</span>

            </button>


        </div>
    );
}