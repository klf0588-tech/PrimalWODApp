import "./globals.css";
export const metadata = { title: "PRIMAL | Forged for the Relentless", description: "Gym operations, training and community." };
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}