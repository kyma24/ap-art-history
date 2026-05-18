
export default function Button({children, styles, onClick}: {
    children: React.ReactNode,
    styles?: string,
    onClick: () => void
}) {
    return (
        <button 
            onClick={onClick}
            className={`text-md hover:cursor-pointer hover:text-gray-300 transition-all duration-300 ease-in-out ${styles}`}
        >
            {children}
        </button>
    );
}