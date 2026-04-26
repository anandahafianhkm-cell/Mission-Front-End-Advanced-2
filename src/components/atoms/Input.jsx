export default function Input({label, type="text", placeholder, name}) {
    return (
        <div className="flex flex-col w-full gap-2 mb-4">
            <label className="text-sm font-semibold text-gray-700 text-left">
                {label} <span className="text-red-500">*</span>
            </label>
            <input
            type={type}
            name={name}
            placeholder={placeholder}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#808080] transition-all"
            required
            />
        </div>
    );
}