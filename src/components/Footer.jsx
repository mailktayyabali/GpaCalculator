const Footer = () => {
    return (
        <footer className="mt-16 py-8 text-center border-t border-slate-200/40">
            <p className="text-slate-400 font-medium text-xs tracking-wide">
                Designed for Precision & Elegance
            </p>
            <p className="text-slate-300 text-[10px] mt-1">
                © {new Date().getFullYear()} GPA Calculator Pro
            </p>
        </footer>
    );
};

export default Footer;
