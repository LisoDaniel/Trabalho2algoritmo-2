import React, { useState, useEffect, useCallback } from 'react';
import { Cabecalho } from './components/Cabecalho';
import { BarraBuscaLateral } from './components/BarraBuscaLateral';
import { TabelaUsuarios } from './components/TabelaUsuarios';
import { MetricasPerformance } from './components/MetricasPerformance';
import { buscarUsuarios } from './services/servicoUsuario';

const ITENS_POR_PAGINA = 10;

const App = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [termoBusca, setTermoBusca] = useState('');
  const [paginaAtual, setPaginaAtual] = useState(1);
  const [totalItens, setTotalItens] = useState(0);
  const [tempos, setTempos] = useState(null);
  const [tipoBusca, setTipoBusca] = useState(null);

  const carregarUsuarios = useCallback(async (termo, pagina) => {
    setCarregando(true);
    // Resetar métricas ao iniciar nova busca
    if (pagina === 1) {
      setTempos(null);
      setTipoBusca(null);
    }

    try {
      const resultado = await buscarUsuarios(termo, pagina, ITENS_POR_PAGINA);
      setUsuarios(resultado.usuarios);
      setTotalItens(resultado.total);
      if (resultado.tempos) setTempos(resultado.tempos);
      if (resultado.tipo_busca) setTipoBusca(resultado.tipo_busca);
    } catch (erro) {
      console.error('Falha ao buscar usuários', erro);
      setUsuarios([]);
      setTotalItens(0);
      setTempos(null);
    } finally {
      setCarregando(false);
    }
  }, []);

  // Carga inicial ou mudança de página
  useEffect(() => {
    if (termoBusca) {
      carregarUsuarios(termoBusca, paginaAtual);
    } else {
      // Opcional: Carregar dados iniciais ou limpar
      setUsuarios([]);
      setTotalItens(0);
      setTempos(null);
    }
  }, [paginaAtual, carregarUsuarios]); // Removido termoBusca da dependência para evitar busca dupla ao submeter

  const lidarComBusca = (novoTermo) => {
    setTermoBusca(novoTermo);
    setPaginaAtual(1); // Resetar para primeira página na nova busca
    carregarUsuarios(novoTermo, 1);
  };

  const lidarComMudancaPagina = (pagina) => {
    setPaginaAtual(pagina);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalPaginas = Math.ceil(totalItens / ITENS_POR_PAGINA);

  return (
    <div className="relative flex min-h-screen w-full flex-col font-display">
      <div className="layout-container flex h-full grow flex-col">
        <Cabecalho />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8 bg-background-light dark:bg-background-dark">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Coluna Esquerda: Busca e Filtros */}
              <div className="lg:col-span-1 flex flex-col gap-6">
                <BarraBuscaLateral aoBuscar={lidarComBusca} carregando={carregando} />
                <MetricasPerformance tempos={tempos} tipoBusca={tipoBusca} />
              </div>

              {/* Coluna Direita: Tabela de Resultados */}
              <div className="lg:col-span-2">
                <TabelaUsuarios
                  usuarios={usuarios}
                  carregando={carregando}
                  paginacao={!carregando && totalItens > 0 ? {
                    paginaAtual,
                    totalPaginas,
                    totalItens,
                    itensPorPagina: ITENS_POR_PAGINA,
                    aoMudarPagina: lidarComMudancaPagina
                  } : null}
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
