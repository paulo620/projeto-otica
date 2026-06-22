import Image from "next/image";
import Link from "next/link";
import estilos from "./SecaoTopo.module.css"; 

export default function SecaoTopo() {
  return (
  <div className={estilos.secaoTopo}>
    <div className={estilos.conteudoTopo}>
    <div>
      <Image src="/logo.png" alt="Logomarca" width={120} height={40} />
    </div>
    <nav className={estilos.navegacao}>
        <Link href="#produtos">Produtos</Link>
        <Link href="#sobre">Sobre</Link>
        <Link href="#contato">Contato</Link>
    </nav>
    </div>
    
  </div>
    
  );
}