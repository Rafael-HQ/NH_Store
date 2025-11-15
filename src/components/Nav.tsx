import { useState } from "react";
import { Menu, X } from "lucide-react";
import { whatsappNumber } from '../lib/contentfulClient'

const Nav = () => {
  const [open, setOpen] = useState(false);

  const message = `Olá! Tenho interesse em saber mais sobre a loja.`;
  const encodedMessage = encodeURIComponent(message);

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

  return (
    <nav className="flex items-center justify-between bg-[#0F0F0F] text-white min-h-[80px] px-6 md:px-12 relative">
      
      <h1 className="font-bold text-xl">NH STORE</h1>

      {/* DESKTOP */}
      <div className="hidden md:flex items-center gap-4">

        <a href="/" className="inline-block bg-[#1a1a1a] rounded-md font-roboto-mono hover:bg-neutral-700 transition px-6 py-3 cursor-pointer">
          Home
        </a>

        <a href="/produtos" className="inline-block rounded-md border border-dashed border-[#1a1a1a] hover:bg-[#1a1a1a] transition px-6 py-3 cursor-pointer">
          Produtos
        </a>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="font-roboto-mono bg-[#F24F00] text-black px-6 py-3 rounded-md tracking-wider font-semibold hover:bg-[#C76E00] transition cursor-pointer"
        >
          Contato
        </a>

      </div>

      <button className="md:hidden" onClick={() => setOpen(!open)}>
        {open ? <X size={32} /> : <Menu size={32} />}
      </button>

      {open && (
        <div className="absolute top-[80px] left-0 w-full bg-[#0F0F0F] flex flex-col items-start gap-4 p-6 md:hidden border-t border-neutral-800">

          <a href="/" className="w-full inline-block bg-[#1a1a1a] rounded-md font-roboto-mono hover:bg-neutral-700 transition px-6 py-3 cursor-pointer">
            Home
          </a>

          <a href="/produtos" className="w-full inline-block rounded-md border border-dashed border-[#1a1a1a] hover:bg-[#1a1a1a] transition px-6 py-3 cursor-pointer">
            Produtos
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full font-roboto-mono bg-[#F24F00] text-black px-6 py-3 rounded-md tracking-wider font-semibold hover:bg-[#C76E00] transition cursor-pointer"
          >
            Contato
          </a>

        </div>
      )}

    </nav>
  );
};

export default Nav;
