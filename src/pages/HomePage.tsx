import React, { useState, useEffect } from 'react';
import Nav from '../components/Nav'
import Card from '../components/Card'
import CardLigas from '../components/CardLigas'
import { MarqueeDemo } from '../components/Reviews'
import type { Review } from '../components/Reviews'
import Footer from '../components/Footer'
import { contentfulClient } from '../lib/contentfulClient'
import logo from "../assets/Logo_NHStore.png"
import { ligas } from '../data/homeData'; 


interface Produto {
    id: string;
    title: string;
    price: number;
    locality: string;
    imageUrl: string;
}

interface Liga {
    slug: string;
    title: string;
    description: string;
    imageUrl: string;
    imageBgUrl: string; 
}

const HomePage = () => {
    const [destaques, setDestaques] = useState<Produto[]>([]);
    const [ligasData, setLigasData] = useState<Liga[]>(ligas); 
    const [reviewsData, setReviewsData] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {

                const destaquesRes = await contentfulClient.getEntries({
                    content_type: 'produto',
                    'fields.isFeatured': true, 
                    limit: 6, 
                    order: ['fields.title'] 
                });
                const destaquesMapeados: Produto[] = destaquesRes.items.map((item: any) => ({
                    id: item.sys.id,
                    title: item.fields.title,
                    price: item.fields.price,
                    locality: item.fields.locality,
                    imageUrl: item.fields.productImage?.fields?.file?.url 
                                ? `https:${item.fields.productImage.fields.file.url}` 
                                : '' 
                }));
                setDestaques(destaquesMapeados);

   
                const reviewsRes = await contentfulClient.getEntries({
                    content_type: 'review',
                    limit: 10,
                    order: ['-sys.createdAt'] 
                });
                const reviewsMapeadas: Review[] = reviewsRes.items.map((item: any) => ({
                    name: item.fields.name,
                    username: item.fields.username,
                    body: item.fields.body,
                    img: item.fields.profileImage?.fields?.file?.url 
                            ? `https:${item.fields.profileImage.fields.file.url}` 
                            : `https://avatar.vercel.sh/${item.fields.username}`, 
                }));
                setReviewsData(reviewsMapeadas);

            } catch (error) {
                console.error("Erro ao buscar dados do Contentful (Destaques/Reviews):", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return <div className="p-8 text-white">Carregando conteúdo...</div>;
    }

    return (
        <>
            <div className='w-full h-full mb-20'>
                <Nav />

                <div className='flex flex-col items-center min-h-screen max-w-7xl mx-auto border border-dashed border-[#1a1a1a] border-2 rounded-xl'>

                    <div className="flex items-center justify-between w-full px-4 p-10 max-w-7xl border-b-2 border-dashed border-[#1a1a1a]">

                        <div className="flex flex-col">
                            <h1 className="text-4xl font-bold roboto p-3 tracking-wide">DESTAQUES DO MÊS</h1>
                            <p className="text-gray-400 roboto p-3 text-sm">Estas são as melhores ofertas para você</p>
                        </div>
                        <div className="flex items-center justify-center">
                            <img
                                src={logo}
                                alt="Logo NH Store"
                                className="w-24 h-24 rounded-lg object-contain sm:w-32 sm:h-32"
                            />
                        </div>
                    </div>
            
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-6 p-4 max-w-7xl w-full '>
                        {destaques.map((produto) => (
                            <Card key={produto.id} {...produto} />
                        ))}
                    </div>
                </div>
            </div>

            <div className='w-full h-full'>
                <div className='flex flex-col items-center min-h-screen max-w-7xl mx-auto border border-dashed border-[#1a1a1a] border-2 rounded-xl'>
                    <div className="flex items-center justify-between w-full px-4 p-10 max-w-7xl border-b-2 border-dashed border-[#1a1a1a]">
                        <div className="flex flex-col">
                            <h1 className="text-4xl font-bold roboto p-3 tracking-wide">NOSSAS LIGAS</h1>
                            <p className="text-gray-400 roboto p-3 text-sm">Explore nossas camisas de ligas exclusivas</p>
                        </div>
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 px-4 max-w-7xl w-full'>
                        {ligasData.map((liga, index) => (
                            <CardLigas key={index} {...liga} /> 
                        ))}
                    </div>
                </div>
            </div>

            <div>
                <div className='flex flex-col items-center min-h-40 mx-auto rounded-xl p-10'>
                    <h1 className='roboto-mono text-4xl font-bold p-3 tracking-wide mb-10'>Alguns de nossos clientes</h1>
                    <MarqueeDemo reviews={reviewsData} />
                </div>
            </div>
            <Footer />
        </>
    )
}

export default HomePage