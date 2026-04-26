export default function Button({ text, variant = "primary", type = "button", onClick, style, className}) {

    
    const variants = {
        primary: "bg-primary text-white hover:bg-yellow-600",
        secondary: "bg-white text-primary border border-primary hover:bg-gray-50",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            style={style}
            className={`w-full py-2.5 rounded-lg font-semibold transition-all ${variants[variant]} ${className || ""}`}>
            {text}
        </button>
    );
}