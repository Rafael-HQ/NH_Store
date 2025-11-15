import { createClient } from 'contentful';


const space = import.meta.env.VITE_CONTENTFUL_SPACE_ID;
const accessToken = import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN;
const whatsapp = import.meta.env.VITE_WHATSAPP_NUMBER;


if (!space || !accessToken) {

  throw new Error(
    'ERRO CRÍTICO: As variáveis VITE_CONTENTFUL_SPACE_ID ou VITE_CONTENTFUL_ACCESS_TOKEN não foram encontradas. Verifique seu arquivo .env e reinicie o servidor.'
  );
}
export const whatsappNumber = whatsapp || ''; 

export const contentfulClient = createClient({
  space: space,
  accessToken: accessToken,
});