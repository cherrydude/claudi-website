import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "gatsby";

import "@fontsource/lato/300.css";

import { slide as Menu } from "react-burger-menu";

import "../../static/assets/css/main.css";
import "../../static/assets/css/noscript.css";
import "../../static/assets/css/fontawesome-all.min.css";

import MyForm from "./kontakt";
import MyFooter from "../components/footer";
import MyMenu from "../components/menu";

import ubermich from "../../static/img/PROFIL/UeberMich_new.jpg";

const ueberMich = () => (
  <>
    <MyMenu />
    <Helmet>
      <title>Lichtbild-Enthusiastin - Claudia Nürnberger</title>
    </Helmet>
    <header></header>
    <main>
      <div className="divided">
        <section className="wrapper style1 align-center">
          <img id="uebermichPic" src={ubermich}></img>
        </section>
        <section />
        <footer className="wrapper style1 align-center randDesktop">
          <MyFooter />
        </footer>
      </div>
    </main>
  </>
);
export default ueberMich;
