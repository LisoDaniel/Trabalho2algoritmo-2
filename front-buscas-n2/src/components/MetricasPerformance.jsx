import React from 'react';
import { Timer, Zap, Search, Database, Info } from 'lucide-react';

export const MetricasPerformance = ({ tempos, tipoBusca }) => {
    if (!tempos) return null;

    const eBuscaTextual = tipoBusca === 'textual';

    return (
        <div className="bg-white dark:bg-surface-dark rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
                <Timer className="text-primary" size={20} />
                <h3 className="text-gray-900 dark:text-white font-bold text-lg">Performance</h3>
            </div>

            <div className="space-y-4">
                {/* Sequencial */}
                <div className="group">
                    <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-gray-600 dark:text-gray-400 flex items-center gap-1.5">
                            <Search size={14} /> Sequencial
                        </span>
                        <span className="font-mono font-medium text-gray-900 dark:text-white">
                            {tempos.sequencial}s
                        </span>
                    </div>
                    <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-yellow-500 rounded-full transition-all duration-500"
                            style={{ width: '100%' }}
                        ></div>
                    </div>
                </div>

                {/* Binária */}
                {tempos.binaria && (
                    <div className="group">
                        <div className="flex justify-between text-sm mb-1.5">
                            <span className="text-gray-600 dark:text-gray-400 flex items-center gap-1.5">
                                <Zap size={14} /> Binária
                            </span>
                            <span className="font-mono font-medium text-green-600 dark:text-green-400">
                                {tempos.binaria}s
                            </span>
                        </div>
                        <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-green-500 rounded-full transition-all duration-500"
                                style={{ width: '5%' }} // Visual representation only
                            ></div>
                        </div>
                    </div>
                )}

                {/* Hash */}
                {tempos.hash && (
                    <div className="group">
                        <div className="flex justify-between text-sm mb-1.5">
                            <span className="text-gray-600 dark:text-gray-400 flex items-center gap-1.5">
                                <Database size={14} /> Hash Map
                            </span>
                            <span className="font-mono font-medium text-blue-600 dark:text-blue-400">
                                {tempos.hash}s
                            </span>
                        </div>
                        <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-blue-500 rounded-full transition-all duration-500"
                                style={{ width: '1%' }} // Visual representation only
                            ></div>
                        </div>
                    </div>
                )}
            </div>

            {/* Explanation for textual search */}
            {eBuscaTextual && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-start gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                        <Info size={16} className="text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                        <p className="text-xs text-blue-700 dark:text-blue-300">
                            <span className="font-semibold">Busca textual:</span> Apenas o algoritmo sequencial é usado para buscas por nome ou CPF, pois busca binária e hash requerem chaves numéricas ordenadas.
                        </p>
                    </div>
                </div>
            )}

            {tipoBusca && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                        Tipo de busca: <span className="font-semibold text-gray-700 dark:text-gray-300">{tipoBusca}</span>
                    </p>
                </div>
            )}
        </div>
    );
};
