import { Poppins } from "next/font/google";
import Navbar from "./components/Navbar"
import "./globals.css" 

export const metadata={
    title:"My Store",
    description: "A Simple Product Store Built With Next.js"
}

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function layout({children}) {
  return (
    <html lang="en">
        <body className={poppins.className}>
          <Navbar />
          {children}
        </body>
    </html>
  )
}
