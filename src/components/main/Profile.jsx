import { FaFacebook, FaGithub, FaLinkedin, FaInstagramSquare, FaFileDownload } from "react-icons/fa";
import { LuMapPin } from "react-icons/lu";
import { MdEmail } from "react-icons/md";
import PortfolioImage from "../PortfolioImage";

export function ProfileLinks() {
  return (
    <aside className="min-w-0 border-t border-neutral-800/80 p-6 md:border-t-0 md:border-l" aria-labelledby="connect-heading">
      <h3 id="connect-heading" className="mb-3 text-base font-semibold text-white">Quick Info</h3>
      <p className="profile-location">
        <LuMapPin size={20} aria-hidden="true" />
        Rizal, Philippines
      </p>
      <a className="resume-link" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
        <FaFileDownload aria-hidden="true" />
        Resume
      </a>
      <div className="profile-connect">
        <h3>Connect</h3>
        <div className="social-links">
          <a href="https://github.com/lindtseyyy" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub size={20} aria-hidden="true" /></a>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=giousalvador@gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Email"><MdEmail size={20} aria-hidden="true" /></a>
          <a href="https://www.facebook.com/rhemgiou" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook size={20} aria-hidden="true" /></a>
          <a href="https://www.linkedin.com/in/rhemsalvador" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin size={20} aria-hidden="true" /></a>
          <a href="https://www.instagram.com/_rhemmm/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagramSquare size={20} aria-hidden="true" /></a>
        </div>
      </div>
    </aside>
  );
}

const Profile = () => (
  <section className="profile">
    <PortfolioImage src="/formal-portrait.webp" alt="Rhem Giou Salvador" className="profile-photo" />
    <h1>Rhem Giou Salvador</h1>
    <nav className="profile-nav" aria-label="Portfolio sections">
      <a href="#about-heading">About</a>
      <a href="#skills-heading">Skills</a>
      <a href="#education-heading">Education</a>
      <a href="#certifications-heading">Certifications</a>
      <a href="#leadership-heading">Leadership</a>
      <a href="#projects-heading">Projects</a>
    </nav>
  </section>
);

export default Profile;
