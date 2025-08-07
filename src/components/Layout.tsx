import React from "react";
import Navigation from "./Navigation";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main>
        <header>
          <h1>
            <span>Summit & Scala:</span> Coding Adventures of a Hiking Dev
          </h1>
          <p>Scala/Spark dev and trainer</p>
        </header>
        <nav>
          <Navigation />
        </nav>
        <article id="content">{children}</article>
      </main>
    </>
  );
}
