const Footer = () => {
  return (
    <div className="mt-32 py-4 flex md:flex-row flex-col gap-6 md:gap-0 justify-between items-center border-t">
        <h1 className="text-2xl font-bold footer-title">Portofolio</h1>
        <div className="flex gap-7">
            <a className="footer-link" href="#beranda">Beranda</a>
            <a className="footer-link" href="#tentang">Tentang</a>
            <a className="footer-link" href="#proyek">Proyek</a>
        </div>
        <div className="flex items-center gap-3">
            <a className="footer-link" href="https://github.com/j45t1n0505" target="_blank" rel="noopener noreferrer">
                <i className="ri-github-fill ri-2x"></i>
            </a>
            <a className="footer-link" href="https://www.instagram.com/j45t1n/" target="_blank" rel="noopener noreferrer">
                <i className="ri-instagram-fill ri-2x"></i>
            </a>
            <a className="footer-link" href="#">
                <i className="ri-redit-fill ri-2x"></i>
            </a>
            <a className="footer-link" href="https://youtu.be/dQw4w9WgXcQ?si=RWpDSZ0k3d_vBohB" target="_blank" rel="noopener noreferrer">
                <i className="ri-youtube-fill ri-2x"></i>
            </a>
        </div>
    </div>
  );
};

export default Footer;