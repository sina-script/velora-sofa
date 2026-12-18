import React from "react";
import Header from "../common/Header/Header";
import Footer from "../common/Footer/Footer";
import { Outlet, useLocation, useMatches } from "react-router";

function RootLayout() {
  const matches = useMatches();
  const handleObj = matches.find((match) => {
    return match.handle;
  })?.handle;

  return (
    <>
      {!handleObj && <Header />}
      <main>
        <Outlet />
      </main>
      {!handleObj && <Footer />}
    </>
  );
}

export default RootLayout;
