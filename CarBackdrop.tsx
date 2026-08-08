import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 md:flex-row md:items-start md:justify-between md:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-ink-muted">
            Veículos revisados, procedência garantida e preço abaixo da Fipe.
          </p>
        </div>

        <div className="flex gap-16 text-sm">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">Navegação</span>
            <Link to="/" className="text-ink-muted hover:text-lime">Home</Link>
            <Link to="/carros" className="text-ink-muted hover:text-lime">Cars</Link>
            <Link to="/sobre" className="text-ink-muted hover:text-lime">Sobre Nós</Link>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">Admin</span>
            <Link to="/admin" className="text-ink-muted hover:text-lime">Painel Admin</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-line px-5 py-6 text-center font-mono text-xs text-ink-muted md:px-8">
        © {new Date().getFullYear()} Achados Automotivos. Todos os direitos reservados.
      </div>
    </footer>
  );
}
