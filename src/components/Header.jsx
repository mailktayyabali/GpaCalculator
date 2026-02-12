const Header = () => {
    return (
        <header className="mb-10 text-center relative z-10">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2 text-slate-800">
                GPA <span className="font-light text-slate-500">Calculator</span>
            </h1>
            <p className="text-slate-400 text-sm md:text-base font-normal tracking-wide max-w-lg mx-auto">
                Your Grade Tracking
            </p>
        </header>
    );
};

export default Header;
