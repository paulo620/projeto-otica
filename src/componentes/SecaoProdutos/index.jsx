import Image from "next/image";
import instilos from "./SecaoProdutos.module.css";

export default function SecaoProdutos() {
  return (
    <div id="produtos" className={instilos.secaoProdutos}>
      <div className={instilos.conteudo}>
        <div className={instilos.texto}>
          <h2>Nossos produtos</h2>
          <p>Trabalhamos com óculos de grau, óculos de sol, lentes transition nos modelos masculino, feminino e infantil.</p>
          <p>Todos os nossos preços são acessiveis e contam com a melhor qualidade do mercado.</p>
        </div>
        <div className={instilos.produto}>
          <div className={instilos.produtoItem}>
            <div className={instilos["produtoItem-Card"]}>
              <h4>Óculos de Grau</h4>
              <Image src="/oculos01.png" alt="Óculos de Grau" width={200} height={200} />
              <span className={instilos.preco}>R$ 500,00</span>
            </div>
            <div className={instilos["produtoItem-Card"]}>
              <h4>Óculos de Sol</h4>
              <Image src="/oculos02.png" alt="Óculos de Sol" width={200} height={200} />
              <span className={instilos.preco}>R$ 700,00</span>
            </div>
          </div>
          <div className={instilos.produtoItem}>
            <div className={instilos["produtoItem-Card"]}>
              <h4>Lentes Transition</h4>
              <Image src="/oculos03.png" alt="Lentes Transition" width={200} height={200} />
              <span className={instilos.preco}>R$ 750,00</span>
            </div>
            <div className={instilos["produtoItem-Card"]}>
              <h4>Óculos Infantil</h4>
              <Image src="/oculos04.png" alt="Óculos Infantil" width={200} height={200} />
              <span className={instilos.preco}>R$ 500,00</span>
            </div>
            <div className={instilos.garatia}>
              <h4>Garantia e Benefícios</h4>
              <p>Todos os nossos produtos incluem:</p>
              <ul>
                <li>- Garantia de 1 ano.</li>
                <li>- Manutenção preventiva.</li>
                <li>- Descontos especiais na compra de uma segunda unidade.</li>
                <li>- Flexibilidade de pagamento.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
