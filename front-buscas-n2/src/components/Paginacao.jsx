import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const Paginacao = ({
    paginaAtual,
    totalPaginas,
    totalItens,
    itensPorPagina,
    aoMudarPagina,
}) => {
    const itemInicial = Math.min((paginaAtual - 1) * itensPorPagina + 1, totalItens);
    const itemFinal = Math.min(paginaAtual * itensPorPagina, totalItens);

    if (totalItens === 0) return null;

    // Calcular quais números de página mostrar
    const obterNumerosPagina = () => {
        const paginas = [];
        const maxVisivel = 5; // Máximo de botões de página para mostrar

        if (totalPaginas <= maxVisivel) {
            // Mostrar todas as páginas se o total for menor que o máximo
            for (let i = 1; i <= totalPaginas; i++) {
                paginas.push(i);
            }
        } else {
            // Mostrar páginas limitadas com reticências
            if (paginaAtual <= 3) {
                // Perto do início
                for (let i = 1; i <= 4; i++) paginas.push(i);
                paginas.push('...');
                paginas.push(totalPaginas);
            } else if (paginaAtual >= totalPaginas - 2) {
                // Perto do fim
                paginas.push(1);
                paginas.push('...');
                for (let i = totalPaginas - 3; i <= totalPaginas; i++) paginas.push(i);
            } else {
                // No meio
                paginas.push(1);
                paginas.push('...');
                paginas.push(paginaAtual - 1);
                paginas.push(paginaAtual);
                paginas.push(paginaAtual + 1);
                paginas.push('...');
                paginas.push(totalPaginas);
            }
        }

        return paginas;
    };

    const numerosPagina = obterNumerosPagina();

    return (
        <nav
            aria-label="Navegação da tabela"
            className="flex flex-col sm:flex-row items-center justify-between p-4 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-surface-dark gap-4"
        >
            <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
                Mostrando <span className="font-semibold text-gray-900 dark:text-white">{itemInicial}-{itemFinal}</span> de{' '}
                <span className="font-semibold text-gray-900 dark:text-white">{totalItens}</span>
            </span>

            <ul className="inline-flex items-center -space-x-px h-8 text-sm">
                <li>
                    <button
                        onClick={() => aoMudarPagina(paginaAtual - 1)}
                        disabled={paginaAtual === 1}
                        className="flex items-center justify-center px-3 h-8 ms-0 leading-tight text-gray-500 bg-white border border-e-0 border-gray-300 rounded-s-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-surface-dark dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <span className="sr-only">Anterior</span>
                        <ChevronLeft size={16} />
                        <span className="hidden sm:inline sm:ml-1">Anterior</span>
                    </button>
                </li>

                {numerosPagina.map((pagina, index) => (
                    <li key={index}>
                        {pagina === '...' ? (
                            <span className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 dark:bg-surface-dark dark:border-gray-700 dark:text-gray-400">
                                ...
                            </span>
                        ) : (
                            <button
                                onClick={() => aoMudarPagina(pagina)}
                                className={`flex items-center justify-center px-3 h-8 leading-tight border ${pagina === paginaAtual
                                    ? 'text-primary bg-primary/10 border-primary hover:bg-primary/20 z-10'
                                    : 'text-gray-500 bg-white border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-surface-dark dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white'
                                    }`}
                            >
                                {pagina}
                            </button>
                        )}
                    </li>
                ))}

                <li>
                    <button
                        onClick={() => aoMudarPagina(paginaAtual + 1)}
                        disabled={paginaAtual === totalPaginas}
                        className="flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-e-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-surface-dark dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <span className="hidden sm:inline sm:mr-1">Próximo</span>
                        <ChevronRight size={16} />
                        <span className="sr-only">Próximo</span>
                    </button>
                </li>
            </ul>
        </nav>
    );
};
