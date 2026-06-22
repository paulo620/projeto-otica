import Image from "next/image";
import estilos from "./SecaoSobre.module.css";


export default function SobreNos() {
    return (
        <div id="sobre" className={estilos.container}>
            <div className={estilos.container_texto}>
                <h3>QUEM SOMOS NÓS</h3>
                <p>Somos uma empresa dedicada a oferecer soluções visuais de alta qualidade para nossos clientes. Com anos de experiência no mercado, nossa missão é proporcionar uma visão clara e confortável para todos.</p>
            </div>
            <div className={estilos.container_imagens}>
                <div className={estilos.filiais}>
                    <div>
                        <Image src="/loja.png" alt="Nossas filiais" width={550} height={300} />
                    </div>
                    <div className={estilos.texto_filiais}>
                        <h3>NOSSAS FILIAIS</h3>
                        <p>Nossa equipe possui treinamento especializado para te atender da melhor forma possível.</p>
                    </div>
                    
                </div>
                <div className={estilos.filiais} >
                    
                    <div className={estilos.texto_filiais}>
                        <h3>ATENDIMENTO FLEXÍVEL</h3>
                        
                        <p>Hoje temos mais de 20 filiais pelo Brasil e na América Latina.</p>
                    </div>
                    <div>
                        <Image src="/atendimento.png" alt="Atendimento flexível" width={500} height={300} />
                    </div>
                    
                </div>
            </div>
        </div>
    )
}