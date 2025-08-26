// app/layout.tsx (mise à jour avec lien vers login)
import { LogIn } from "lucide-react";
import { Inter } from "next/font/google";
import Link from "next/link";
import { ReactNode } from "react";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Le Frigoriste",
  description: "Entreprise de froid industriel, commercial et climatisation",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang='fr'>
      <body className={inter.className}>
        <header className='bg-white shadow-md'>
          <div className='container mx-auto px-4 py-4 flex justify-between items-center'>
            <Link href='/' className='text-xl font-bold'>
              Le Frigoriste
            </Link>
            <nav className='flex items-center space-x-4'>
              <Link href='/services' className='hover:text-sky-500'>
                Services
              </Link>
              <Link href='/contrats' className='hover:text-sky-500'>
                Contrats
              </Link>
              <Link href='/depannage' className='hover:text-sky-500'>
                Dépannage
              </Link>
              <Link href='/contact' className='hover:text-sky-500'>
                Contact
              </Link>
              <Link
                href='/login'
                className='flex items-center gap-1 hover:text-sky-500'
              >
                <LogIn className='size-4' /> Connexion
              </Link>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer className='border-t border-slate-200 bg-white mt-16'>
          <div className='container mx-auto px-4 py-10 text-sm text-slate-600 grid md:grid-cols-3 gap-6'>
            <div>
              <p className='font-medium text-slate-900'>Le Frigoriste</p>
              <p className='mt-2'>
                SIREN 123 456 789 • Certificat n° FG-0000000
              </p>
            </div>
            <div className='grid gap-1'>
              <Link href='/services' className='hover:underline'>
                Services
              </Link>
              <Link href='/contrats' className='hover:underline'>
                Contrats
              </Link>
              <Link href='/contact' className='hover:underline'>
                Contact
              </Link>
            </div>
            <div className='md:text-right'>
              © {new Date().getFullYear()} – Tous droits réservés.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
