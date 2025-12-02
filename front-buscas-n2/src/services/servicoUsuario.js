// Serviço para lidar com chamadas de API
const API_URL = 'https://trabalho2algoritmo-2.onrender.com';

export const buscarUsuarios = async (termo, pagina = 1, limite = 4) => {
    try {
        if (!termo) {
            return { usuarios: [], total: 0 };
        }

        const resposta = await fetch(`${API_URL}/pesquisar?termo=${encodeURIComponent(termo)}`);

        if (!resposta.ok) {
            if (resposta.status === 404) {
                return { usuarios: [], total: 0 };
            }
            throw new Error('Resposta da rede não foi ok');
        }

        const dados = await resposta.json();

        let todosResultados = dados.resultados.map(item => ({
            id: item.id,
            nomeCompleto: item.nome,
            cpf: item.cpf,
            email: item.email,
            status: 'Ativo'
        }));

        const total = todosResultados.length;
        const inicio = (pagina - 1) * limite;
        const fim = inicio + limite;
        const usuariosPaginados = todosResultados.slice(inicio, fim);

        return {
            usuarios: usuariosPaginados,
            total: total,
            tempos: dados.tempos,
            tipo_busca: dados.tipo_busca
        };

    } catch (erro) {
        console.error("Erro ao buscar usuários:", erro);
        throw erro;
    }
};
