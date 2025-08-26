import React, {useState, useEffect, useRef} from "react";
import "./NavBar.css";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("EN");
  const navRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const languages = ["EN", "AZE", "DE", "RU", "FR", "ES"];

  return (
    <div className="navBarContainer">
      <div className="navHeadingBox">
        <h1 className="navHeading">Portfolio</h1>
      </div>
      <div className="navLinksBox">
        <ul className="navLinksList">
          <li className="navLinksListItem">
            <button className="linksListItemButton">About Me</button>
          </li>
          <li className="navLinksListItem">
            <button className="linksListItemButton">Skills</button>
          </li>
          <li className="navLinksListItem">
            <button className="linksListItemButton">My Projects</button>
          </li>
          <li className="navLinksListItem">
            <button className="linksListItemButton">Contact</button>
          </li>
        </ul>
      </div>
      <div className="navLanguageBox" ref={navRef}>
        <div
          className="selectedNavLanguageBox"
          onClick={() => setIsOpen(!isOpen)}
        >
          <p className="selectedNavLanguage">{selectedLang}</p>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="31"
            height="16"
            viewBox="0 0 31 16"
            fill="none"
          >
            <g clipPath="url(#clip0_107_31)">
              <path
                d="M21.8187 3.14502L23.1389 4.47613L15.8911 11.6733C15.775 11.7893 15.637 11.8812 15.4852 11.9437C15.3334 12.0062 15.1708 12.0381 15.0066 12.0375C14.8425 12.0369 14.6801 12.0038 14.5287 11.9402C14.3774 11.8766 14.2401 11.7837 14.1249 11.6668L6.92646 4.41654L8.25633 3.09642L15.0126 9.9013L21.8187 3.14502Z"
                fill="white"
              />
            </g>
            <defs>
              <clipPath id="clip0_107_31">
                <rect
                  width="15"
                  height="30"
                  fill="white"
                  transform="translate(30.0549 0.110275) rotate(90.2106)"
                />
              </clipPath>
            </defs>
          </svg>
        </div>
        {isOpen && (
          <ul id="navLanguage">
            {languages.map((lang) => (
              <li
                key={lang}
                className="navLanguageListItem"
                onClick={() => {
                  setSelectedLang(lang);
                  setIsOpen(false);
                }}
              >
                {lang}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default NavBar;
