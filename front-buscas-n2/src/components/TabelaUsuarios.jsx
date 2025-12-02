import React from 'react';
import { Check, X } from 'lucide-react';
import { Paginacao } from './Paginacao';

const StatusBadge = ({ status }) => {
    const isActive = status === 'Ativo';
    return (
        <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${isActive
                ? 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300 border border-green-200 dark:border-green-800'
                : 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300 border border-red-200 dark:border-red-800'
                }`}
        >
            {isActive ? <Check size={10} strokeWidth={3} /> : <X size={10} strokeWidth={3} />}
            {status}
        </span>
    );
};

export const TabelaUsuarios = ({ usuarios, carregando, paginacao }) => {
    if (carregando) {
        return (
            <div className="w-full h-64 flex items-center justify-center bg-white dark:bg-surface-dark rounded-xl border border-gray-200 dark:border-gray-800">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (usuarios.length === 0) {
        return (
            <div className="w-full h-64 flex flex-col items-center justify-center bg-white dark:bg-surface-dark rounded-xl border border-gray-200 dark:border-gray-800 p-8 text-center">
                <p className="text-gray-500 dark:text-gray-400 mb-2">Nenhum usuário encontrado</p>
                <p className="text-sm text-gray-400 dark:text-gray-600">Tente ajustar seus termos de busca.</p>
            </div>
        );
    }

    return (
        <div className="border rounded-xl bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="min-w-full text-sm text-left text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-white/5 dark:text-gray-400 border-b border-gray-200 dark:border-gray-800">
                        <tr>
                            <th scope="col" className="px-6 py-4 font-semibold">ID</th>
                            <th scope="col" className="px-6 py-4 font-semibold">Nome Completo</th>
                            <th scope="col" className="px-6 py-4 font-semibold">CPF</th>
                            <th scope="col" className="px-6 py-4 font-semibold">Email</th>
                            <th scope="col" className="px-6 py-4 font-semibold">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                        {usuarios.map((usuario, index) => (
                            <tr
                                key={usuario.id}
                                className={`${index % 2 === 0 ? 'bg-white dark:bg-surface-dark' : 'bg-gray-50/50 dark:bg-white/5'} hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors`}
                            >
                                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                    {usuario.id}
                                </td>
                                <td className="px-6 py-4">{usuario.nomeCompleto}</td>
                                <td className="px-6 py-4 font-mono text-xs tracking-wide opacity-90">{usuario.cpf}</td>
                                <td className="px-6 py-4">{usuario.email}</td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={usuario.status} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination inside the table container */}
            {paginacao && paginacao.totalItens > 0 && (
                <Paginacao
                    paginaAtual={paginacao.paginaAtual}
                    totalPaginas={paginacao.totalPaginas}
                    totalItens={paginacao.totalItens}
                    itensPorPagina={paginacao.itensPorPagina}
                    aoMudarPagina={paginacao.aoMudarPagina}
                />
            )}
        </div>
    );
};
