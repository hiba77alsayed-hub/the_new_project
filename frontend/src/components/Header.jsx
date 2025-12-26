import React, { useState, useEffect } from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// new
import { useSimpleLanguage } from "../context/SimpleLanguageContext";
import { t } from "../utils/simpleTranslations";

import { FaLeaf, FaBars, FaTimes } from "react-icons/fa";

import "./Header.css";

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { language, toggleLanguage } = useSimpleLanguage();
  const [expanded, setExpanded] = useState(false);

  // Update document direction when language changes
  useEffect(() => {
    document.body.setAttribute("dir", language === "ar" ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", language);
  }, [language]);

  const handleLogout = () => {
    logout();
    navigate("/login");
    setExpanded(false);
  };

  return (
    <Navbar variant="dark" expand="lg" expanded={expanded} className="custom-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-3 mx-4">
          <FaLeaf className="brand-icon" />
          <i className="bi bi-tree me-2">AgriBloom</i>
        </Navbar.Brand>

        <Navbar.Toggle onClick={() => setExpanded(!expanded)} />

        <Navbar.Collapse>
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/" onClick={() => setExpanded(false)}>
              {t("nav.home", language)}
            </Nav.Link>

            <Nav.Link as={Link} to="/articles" onClick={() => setExpanded(false)}>
              {t("nav.articles", language)}
            </Nav.Link>

            <Nav.Link as={Link} to="/specialists" onClick={() => setExpanded(false)}>
              {t("nav.specialists", language)}
            </Nav.Link>

            <Nav.Link as={Link} to="/services" onClick={() => setExpanded(false)}>
              {t("nav.services", language)}
            </Nav.Link>

            {user && (
              <Nav.Link
                as={Link}
                to={user.role === "user" ? "/my-consultations" : "/specialist-consultations"}
                onClick={() => setExpanded(false)}
              >
                {t("nav.consultations", language)}
              </Nav.Link>
            )}
          </Nav>

          <Nav>
            {/* Language Switcher */}

            {/* Auth */}
            {user ? (
              <>
                <span
                  style={{ margin: "0 1rem" }}
                  className="nav-link text-light me-3"
                >{`Welcome, ${user.username}`}</span>
                <Button variant="light" onClick={handleLogout}>
                  {t("nav.logout", language)}
                </Button>
                <Button
                  style={{ margin: "0 1rem" }}
                  variant="outline-light"
                  className={language === "ar" ? "ms-3" : "me-3"}
                  onClick={toggleLanguage}
                >
                  {language === "ar" ? "English" : "العربية"}
                </Button>
              </>
            ) : (
              <>
                <Button
                  style={{ margin: "0 1rem" }}
                  variant="outline-light"
                  className={language === "ar" ? "ms-3" : "me-3"}
                  onClick={toggleLanguage}
                >
                  {language === "ar" ? "English" : "العربية"}
                </Button>
                <Button style={{ margin: "0 1rem" }} as={Link} to="/login" variant="outline-light" className="me-2">
                  {t("nav.login", language)}
                </Button>
                <Button as={Link} to="/register" variant="light">
                  {t("nav.register", language)}
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
