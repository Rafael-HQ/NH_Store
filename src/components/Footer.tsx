
import { Instagram, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white py-10 mt-10">
      <div className="max-w-7xl mx-auto px-4">

 
        <div className="flex items-center justify-between">

      
          <div className="flex flex-col">
            <h1 className="text-4xl font-bold tracking-wide">NH STORE</h1>

            <p className="text-xs text-gray-500 mt-2">
              © {new Date().getFullYear()} Todos os direitos reservados.
            </p>
          </div>

    
          <div className="flex gap-6">
            <a
              href="#"
              className="transition-colors duration-200 text-gray-400 hover:text-pink-500"
            >
              <Instagram size={30} />
            </a>

            <a
              href="#"
              className="transition-colors duration-200 text-gray-400 hover:text-green-500"
            >
              <MessageCircle size={30} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
