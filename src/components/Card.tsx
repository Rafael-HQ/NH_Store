
import { FiArrowUpRight } from 'react-icons/fi';
import { whatsappNumber } from '../lib/contentfulClient'; 

interface CardProps {
    id: string;
    title: string;
    price: number;
    locality: string;
    imageUrl: string;
}

const Card = ({ title, price, locality, imageUrl }: CardProps) => {
    

    const message = `Olá! Tenho interesse na blusa "${title}" (${locality}). Preço: R$${price.toFixed(2)}. Gostaria de saber mais.`;
    const encodedMessage = encodeURIComponent(message);
    
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    return (
        <div className="border border-dashed border-[#1a1a1a] border-2 text-white p-4 w-full shadow-lg rounded-xl">
            <img
                src={imageUrl}
                alt={title}
                className="w-full h-70 object-cover rounded-md mb-3"
            />
            <div className='flex justify-between items-center mb-3'>
                <p className="text-gray-400 text-sm bg-[#1a1a1a] p-1 rounded-xl">{locality}</p>

                <a 
                    href={whatsappLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className='text-white p-2 border border-dashed border-[#F24F00] bg-[#1a1a1a] rounded-xl flex items-center gap-1 cursor-pointer hover:bg-[#F24F00] hover:text-black transition'
                >
                    Comprar agora
                    <FiArrowUpRight size={16} />
                </a>
                
            </div>

            <h1 className="text-base font-semibold mb-1 roboto-mono">{title}</h1>

            <div className='flex items-center gap-2'>
                <p className="text-gray-400 text-sm text-base">Preço •</p>
                <p>R${price.toFixed(2)}</p>
            </div>
        </div>
    );
};

export default Card;