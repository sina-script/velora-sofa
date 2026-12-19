import React from "react";
import Header from "../common/Header/Header";
import Footer from "../common/Footer/Footer";
import {
  Outlet,
  useLocation,
  useMatches,
  ScrollRestoration,
} from "react-router";

function RootLayout() {
  const matches = useMatches();
  const handleObj = matches.find((match) => {
    return match.handle;
  })?.handle;


  return (
    <>
      <ScrollRestoration />
      {handleObj?.hideHeader ? "" : <Header />}
      <main>
        <Outlet />
      </main>
      {handleObj?.hideFooter ? "" : <Footer />}
    </>
  );
}

export default RootLayout;
