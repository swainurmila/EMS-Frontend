import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "reactstrap";
import { ArrowDropDown } from "@mui/icons-material";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [languageOpen, setLanguageOpen] = useState(false);
  const languages = [
    { code: "en", label: "English" },
    { code: "hi", label: "हिन्दी" },
  ];

  // Get current language label
  const currentLanguage = languages.find((lang) => lang.code === i18n.language) || languages[0];

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    setLanguageOpen(false);
  };

  return (
    <Dropdown isOpen={languageOpen} toggle={() => setLanguageOpen(!languageOpen)} className="dropdown-button">
      <DropdownToggle tag="button" className="nav-link">
        {currentLanguage.label} <ArrowDropDown />
      </DropdownToggle>
      <DropdownMenu end>
        {languages.map(({ code, label }) => (
          <DropdownItem key={code} onClick={() => changeLanguage(code)}>
            {label}
          </DropdownItem>
        ))}
      </DropdownMenu>
    </Dropdown>
  );
};

export default LanguageSwitcher;
