import Image from "next/image";
import estiolos from "./SecaoContatos.module.css";

export default function SecaoContatos() {
    return (
        <div id="contato" className={estiolos.container_contatos}>
            <div className={estiolos.contatos_texto}>
                <div className={estiolos.texto_contatos}>
                    <h2>FALE CONOSCO</h2>
                    <p className={estiolos.paragrafo_contatos}>Não perca tempo, venha conhecer uma das nossas lojas ou entre em contato através de nossas redes sociais ou pelos nossos canais de atendimento:</p>
                </div>
            </div>
            <div className={estiolos.container_blocos}>
                <div className={estiolos.contatos}>
                    <h4>Contatos</h4>
                    <div>
                        <p>Nova Iguaçu, RJ</p>
                        <Image src="/local.png" alt="Localização" width={20} height={20} />
                    </div>
                    <div>
                        <p>(21) 99999-9999</p>
                        <Image src="/telefone.png" alt="Telefone" width={20} height={20} />
                    </div>
                    <div>
                        <p>contato@otica.com</p>
                        <Image src="/email.png" alt="Email" width={20} height={20} />
                    </div>
                </div>
                <div className={estiolos.redes_sociais}>
                    <h4>Nossa Rede Social</h4>
                    <div>
                        <p>/OticaVida</p>
                        <Image src="/fb.png" alt="Facebook" width={20} height={20} />
                    </div>
                    <div>
                        <p>@OticaVida</p>
                        <Image src="/ig.png" alt="Instagram" width={20} height={20} />
                    </div>
                    <div>
                        <p>@OticaVida</p>
                        <Image src="/tt.png" alt="Twitter" width={20} height={20} />
                    </div>
                </div>
            </div>

        </div>
    )
}