import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaHome } from 'react-icons/fa';
import Card from '../components/Card';
import { contentfulClient } from '../lib/contentfulClient';
import { ligas } from '../data/homeData'; 
import Footer from '../components/Footer';

interface Produto {
    id: string; 
    title: string;
    price: number;
    locality: string;
    imageUrl: string;
}

function LigaPage() {
    const { ligaSlug } = useParams();
    const liga = ligas.find(l => l.slug === ligaSlug); 
    const [produtos, setProdutos] = useState<Produto[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProdutosDaLiga = async () => {
            if (!liga || !ligaSlug) {
                setLoading(false);
                return;
            }
            
            setLoading(true); 
            try {
                const query: any = {
                    content_type: 'produto', 
                    'fields.ligaSlug': ligaSlug,
                    order: ['fields.title'] 
                };

                const produtosRes = await contentfulClient.getEntries(query);
                
                const produtosMapeados: Produto[] = produtosRes.items.map((item: any) => ({
                    id: item.sys.id,
                    title: item.fields.title,
                    price: item.fields.price,
                    locality: item.fields.locality,
                    imageUrl: item.fields.productImage?.fields?.file?.url 
                            ? `https:${item.fields.productImage.fields.file.url}`
                            : '' 
                }));
                setProdutos(produtosMapeados);
            } catch (error) {
                console.error(`Erro ao buscar produtos para a liga ${ligaSlug}:`, error);
            } finally {
                setLoading(false);
            }
        };

        fetchProdutosDaLiga();
    }, [ligaSlug, liga]);

    
    if (!liga) {
        // Envolvemos em um wrapper de layout para o footer funcionar
        return (
            <div className="flex flex-col min-h-screen text-white">
                <main className="flex-grow p-8">
                    <h1 className="text-white">Liga não Encontrada! (404)</h1>
                </main>
                <Footer />
            </div>
        );
    }
    
    if (loading) {
        // Envolvemos em um wrapper de layout para o footer funcionar
        return (
            <div className="flex flex-col min-h-screen text-white">
                <main className="flex-grow p-8">
                    <h1 className="text-white">Carregando produtos da {liga.title}...</h1>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        // 1. Container principal: Define a altura mínima da tela e a direção flex
        <div className="flex flex-col min-h-screen text-white">
            
            {/* 2. Conteúdo principal: Deixa ele "crescer" para empurrar o footer */}
            <main className="flex-grow p-8"> 

                <Link
                    to="/"
                    className="inline-flex items-center gap-2 mb-8 px-4 py-2 
                               text-white bg-[#F24F00] rounded-lg 
                               hover:bg-[#C76E00] transition duration-200 
                               font-semibold tracking-wider"
                >
                    <FaHome size={18} />
                    Voltar para o Início
                </Link>

                <div className="flex items-center gap-4 mb-6">
                    <img src={liga.imageUrl} alt={liga.title} className="w-16 h-16" />
                    <h1 className="text-4xl font-bold">{liga.title}</h1>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-3 gap-6 p-4 max-w-7xl w-full '>
                    {produtos.length > 0 ? (
                        produtos.map((produto) => (
                            <Card key={produto.id} {...produto} />
                        ))
                    ) : (
                        <div className="md:col-span-3 text-center p-10">
                            <p className="text-gray-400">Nenhum produto encontrado para esta liga no momento.</p>
                        </div>
                    )}
                </div>
            </main> 
            {/* Fim do conteúdo principal */}

            {/* 3. Footer: Fica fora do 'main' e do 'p-8',
                   ocupando a largura total e sendo empurrado para baixo */}
            <Footer />
        </div>
    );
}

export default LigaPage;