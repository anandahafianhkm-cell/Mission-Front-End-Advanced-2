import Input from "../atoms/Input";
import Button from "../atoms/Button";

export default function Register({ onSwitch }) {
    return (
        <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md border border-gray-100">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Pendaftaran Akun</h2>
                <p className="text-gray-500 text-sm mt-2">Lengkapi data diri untuk mulai belajar</p>
            </div>

            <form className="space-y-5">
                <Input label="Nama Lengkap" type="text" placeholder="Iyan Hafian" name="fullname" />
                <Input label="E Mail" type="text" placeholder="Iyan@example.com" name="email" />
                <div className="space-y-1 text-left">
                    <label className="text-sm font-semibold text-gray-700">
                        No.HP <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-2">
                        <div className="flex items-center gap-2 border-gray-300 rounded-lg px-3 bg-white shadow-sm">
                            <img
                                src="https://flagcdn.com/w20/id.png"
                                alt="Indonesia"
                                className="w-5 h-auto object-contain"
                            />
                            <span className="text-sm font-medium text-gray-700">+62</span>
                            <span className="text-gray-400 text-[10px]">▼</span>
                        </div>

                        <input
                        type="tel"
                        placeholder="8123456789"
                        name="phone"
                        className="flex-grow border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:border-[#3ECF4C] focus:ring-1 focus:ring-[#3ECF4C] transition-all text-sm shadow-sm"
                        ></input>
                    </div>
                </div>



             
                <Input label="Kata Sandi" type="password" placeholder="********" name="password" />

                <div className="pt-2 space-y-3">
                    <Button
                        text="Daftar"
                        variant="primary"
                        style={{ backgroundColor: '#3ECF4C' }}
                        onClick={(e) => {
                            e.preventDefault();
                            alert("Pendaftaran Berhasil Silahkan Masuk");
                            onSwitch();
                        }}
                    />
                    <Button
                        text="Masuk"
                        variant="secondary"
                        style={{
                            backgroundColor: '#E8F9E9',
                            color: '#3ECF4C',
                            borderColor: '#3ECF4C'


                        }}
                        onClick={(e) => {
                            e.preventDefault();
                            onSwitch();
                        }}
                    />
                </div>
            </form>
        </div>
    )
}