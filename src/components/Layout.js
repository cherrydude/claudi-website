import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "gatsby";

import { slide as Menu } from "react-burger-menu";

import "@fontsource/lato/300.css";

import "../../static/assets/css/main.css";
import "../../static/assets/css/noscript.css";
import "../../static/assets/css/fontawesome-all.min.css";

import MyFooter from "./footer";
import MyForm from "../pages/kontakt";
import MyMenu from "./menu";

export const Layout = ({ children }) => (
  <>
    <Helmet>
      <title>Lichtbild-Enthusiastin - Claudia Nürnberger</title>
      <link to="/favicon.ico" rel="shortcut icon" type="image/x-icon" />
    </Helmet>
    <MyMenu />
    <header>
      <script
        src="https://cloud.ccm19.de/app.js?apiKey=4eb723f314aae45c8767e1506e1f54b1f4c7cbc64b115536&amp;domain=6262c2b93793a54f241795e5"
        referrerpolicy="origin"
      ></script>
      <script
        src="https://kit.fontawesome.com/d829a07913.js"
        crossOrigin="anonymous"
      ></script>
      {/* <script id="Cookiebot" src="https://consent.cookiebot.com/uc.js" data-cbid="a908ea04-7fd8-4f63-9f62-8af48669c6c7" data-blockingmode="auto" type="text/javascript"></script> */}
      {/* <script type="text/javascript" id="cookiebanner"
  src="https://cdn.jsdelivr.net/gh/dobarkod/cookie-banner@1.2.2/dist/cookiebanner.min.js" data-message="Diese Webseite benutzt Cookies, um Dir die bestmögliche Nutzerfreundlichkeit zu bieten. Wenn Du diese Webseite weiterhin nutzen, wird von Deinem Einverständnis ausgegangen."></script> */}
    </header>
    {/* <CookieConsent
          location="bottom"
          buttonText="Annehmen"
          declineButtonText=""
          cookieName="">
Diese Webseite benutzt Cookies, um Dir die bestmögliche Nutzerfreundlichkeit zu bieten. Wenn Du diese Webseite weiterhin nutzen, wird von Deinem Einverständnis ausgegangen.
</CookieConsent> */}

    {children}

    <section className="wrapper style1 align-center kontakt">
      <MyForm />
    </section>

    <footer className="wrapper style1 align-center randDesktop">
      <MyFooter />
    </footer>
  </>
);
export default Layout;
