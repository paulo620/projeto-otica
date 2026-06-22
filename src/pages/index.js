import Head from "next/head";
import SecaoTopo from "@/componentes/SecaoTopo";
import SecaoCapa from "@/componentes/SecaoCapa";
import SecaoProdutos from "@/componentes/SecaoProdutos";
import SecaoSobre from "@/componentes/SecaoSobre";
import SecaoContatos from "@/componentes/SecaoContatos";
import Rodape from "@/componentes/Rodape";


export default function Home() {
  return (
    <div>
      <Head>
        <title>Ótica Visão Clara</title>
        <meta name="description" content="Encontre os melhores óculos e lentes para sua visão perfeita." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div>
        <SecaoTopo/>
        <SecaoCapa/>
        <SecaoProdutos/>
        <SecaoSobre/>
        <SecaoContatos/>
        <Rodape/>
      </div>
      
    </div>
  );
}
