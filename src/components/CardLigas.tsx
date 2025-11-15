import { FiArrowUpRight } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom' 

interface CardLigasProps {
    imageUrl: string
    imageBgUrl: string
    title: string
    description: string
    slug: string 
}

const CardLigas = ({ imageUrl, imageBgUrl, title, description, slug }: CardLigasProps) => {
 
    const navigate = useNavigate()

    const handleNavigate = () => {
    if (!slug) {
    
      console.warn('Liga sem slug:', title)
      return
    }
    navigate(`/liga/${encodeURIComponent(slug)}`)
  }

    return (
        <div className="border border-dashed border-[#1a1a1a] border-2 text-white 
                 p-4 w-full h-80 shadow-lg flex flex-col mb-4 rounded-xl"> 

            <div className="flex justify-between items-start">
                <div className="border border-dashed border-[#1a1a1a] border-2 rounded-full 
                     max-w-[60px] max-h-[60px] w-15 h-15 flex items-center justify-center 
                     p-2 mt-5">
                    <img src={imageUrl} alt={`${title} Icon`} />
                </div>

                <img
                    className="w-32 h-32 object-cover"
                    src={imageBgUrl}
                    alt={`${title} background`}
                />
            </div>

            
            <div className="mt-4 w-full">
                <h1 className="roboto-mono text-xl font-bold">{title}</h1>
                <p className="roboto text-sm text-gray-400 break-words">
                    {description}
                </p>
            </div>

            <button 
                className='text-black p-2 bg-[#F24F00] rounded-xl flex items-center gap-1 cursor-pointer hover:bg-[#C76E00] hover:text-black transition tracking-wider font-semibold mt-auto w-max'
                onClick={handleNavigate}
            >
                Veja
                <FiArrowUpRight size={16} />
            </button>

        </div>
    )
}

export default CardLigas

