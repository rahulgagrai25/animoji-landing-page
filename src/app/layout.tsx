
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import NavBar from "./Components/NavBar";
import Sec1 from "./Components/Sec1";
import "./globals.css";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header/>
        <NavBar/>
        <span className="text-6xl text-gray-100 flex justify-center top-10 relative">MEET YOUR&nbsp;<span className="cursive"> ANIMOJI </span></span>
        <Hero/>
        <Sec1/>
        {children}
      </body>
    </html>
  );
}
