import React, { useState } from 'react';
import { Search } from 'lucide-react';

export const BarraBuscaLateral = ({ aoBuscar, carregando }) => {
    const [termo, setTermo] = useState('');

    const lidarComEnvio = (e) => {
        e.preventDefault();
        aoBuscar(termo);
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-gray-900 dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">
                    Busca de Usuário
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-base font-normal leading-normal">
                    Busque por usuários pelo ID, Nome ou CPF.
                </p>
            </div>

            <form onSubmit={lidarComEnvio} className="flex flex-col space-y-4">
                <label className="flex flex-col w-full">
                    <div className="flex w-full items-stretch rounded-lg h-12 shadow-sm">
                        <div className="text-gray-500 dark:text-gray-400 flex bg-white dark:bg-surface-dark border border-gray-300 dark:border-gray-700 items-center justify-center pl-4 rounded-l-lg border-r-0">
                            <Search size={20} />
                        </div>
                        <input
                            type="text"
                            className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-white dark:bg-surface-dark focus:border-primary h-full placeholder:text-gray-500 dark:placeholder-gray-400 px-4 text-base font-normal leading-normal transition-all"
                            placeholder="Digite ID, Nome ou CPF..."
                            value={termo}
                            onChange={(e) => setTermo(e.target.value)}
                        />
                    </div>
                </label>

                <button
                    type="submit"
                    disabled={carregando}
                    className="flex min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
                >
                    <span className="truncate">{carregando ? 'Buscando...' : 'Buscar'}</span>
                </button>
            </form>
        </div>
    );
};
