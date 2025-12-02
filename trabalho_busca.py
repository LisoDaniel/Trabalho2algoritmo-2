import time
import random
import string

class ComparadorDeBuscas:
    def __init__(self, quantidade_registros=100000):
        """
        Construtor: Inicializa e popula a base de dados ao criar a classe.
        Recomendado usar 100.000+ registros para notar diferença nos tempos.
        """
        print(f"--- Inicializando e populando base com {quantidade_registros} registros ---")
        # Esta lista será a fonte principal (simulando a tabela)
        # Ela precisa estar ORDENADA pelo ID para a busca binária funcionar
        self.lista_ordenada = []

        # Este dicionário será a versão HashMap da mesma fonte
        self.tabela_hash = {}

        self._popular_base(quantidade_registros)
        print("Base populada e estruturas preparadas.\n")

    def _gerar_cpf(self):
        """Gera um CPF falso (apenas números)"""
        return ''.join(random.choice(string.digits) for _ in range(11))

    def _popular_base(self, quantidade):
        # Listas para geração realista e rápida
        primeiros_nomes = [
            "Miguel", "Arthur", "Gael", "Théo", "Heitor", "Ravi", "Davi", "Bernardo", 
            "Noah", "Gabriel", "Helena", "Alice", "Laura", "Maria", "Sophia", "Manuela", 
            "Maitê", "Liz", "Cecília", "Isabella", "Carlos", "Daniel", "Lucas", "Marcos",
            "Ana", "Beatriz", "Clara", "Julia", "Luana", "Rafael", "Gustavo", "Dana"
        ]
        sobrenomes = [
            "Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira", "Alves", 
            "Pereira", "Lima", "Gomes", "Costa", "Ribeiro", "Martins", "Carvalho", 
            "Almeida", "Lopes", "Soares", "Fernandes", "Vieira", "Barbosa", "Moura", "Tomazzeti"
        ]

        print(f"--- Gerando {quantidade} registros realistas... ---")
        
        for i in range(1, quantidade + 1):
            # Escolhe aleatoriamente
            nome = random.choice(primeiros_nomes)
            sobrenome = random.choice(sobrenomes)
            nome_completo = f"{nome} {sobrenome}"
            
            # Gera email baseado no nome (simples, removendo espaços)
            email = f"{nome.lower()}.{sobrenome.lower()}@teste.com"
            
            registro = {
                'id': i,
                'nome': nome_completo,
                'email': email,
                'cpf': self._gerar_cpf() # Mantém a função de CPF que já existe
            }

            # 1. Adicionando na LISTA
            self.lista_ordenada.append(registro)

            # 2. Adicionando no HASHMAP
            self.tabela_hash[i] = registro

    # ==================================================================
    # AS 3 FUNCIONALIDADES DE BUSCA
    # ==================================================================

    def busca_sequencial(self, id_alvo):
        """
        1. PESQUISA SEQUENCIAL (Linear Search)
        Complexidade: O(n) - Percorre a lista item por item.
        """
        for registro in self.lista_ordenada:
            if registro['id'] == id_alvo:
                return registro
        return None

    def busca_indexada_binaria(self, id_alvo):
        """
        2. PESQUISA INDEXADA (Binary Search)
        Complexidade: O(log n) - Divide a lista ao meio repetidamente.
        Pré-requisito: A lista PRECISA estar ordenada pelo ID.
        """
        inicio = 0
        fim = len(self.lista_ordenada) - 1

        while inicio <= fim:
            meio = (inicio + fim) // 2
            registro_meio = self.lista_ordenada[meio]

            if registro_meio['id'] == id_alvo:
                return registro_meio # Encontrou
            elif registro_meio['id'] < id_alvo:
                inicio = meio + 1 # Descarta a metade esquerda
            else:
                fim = meio - 1 # Descarta a metade direita
        return None

    def busca_hashmap(self, id_alvo):
        """
        3. PESQUISA POR HASHMAP (Dicionário Python)
        Complexidade: O(1) médio - Acesso direto à memória via chave.
        """
        # O método .get() do dicionário faz a busca hash instantânea
        return self.tabela_hash.get(id_alvo)


# ==================================================================
# ÁREA DE EXECUÇÃO (Simulação do uso)
# ==================================================================
if __name__ == "__main__":
    # 1. Instancia a classe e gera os dados (usando 100k para teste real)
    app = ComparadorDeBuscas(quantidade_registros=100000)

    # Solicita o ID ao usuário
    try:
        entrada = input("Digite o ID para buscar (ex: 500): ")
        ID_ALVO = int(entrada)
    except ValueError:
        print("ID inválido! Usando valor padrão 98765.")
        ID_ALVO = 98765

    print(f">>> Iniciando testes buscando pelo ID: {ID_ALVO} <<<")
    print("-" * 60)

    # --- Teste 1: Sequencial ---
    inicio_seq = time.perf_counter()
    resultado_seq = app.busca_sequencial(ID_ALVO)
    fim_seq = time.perf_counter()
    tempo_seq = fim_seq - inicio_seq
    print(f"1. Busca Sequencial:\t {tempo_seq:.8f} segundos")
    
    if resultado_seq:
        print(f"   [ENCONTRADO] Nome: {resultado_seq['nome']} | CPF: {resultado_seq['cpf']} | Email: {resultado_seq['email']}")
    else:
        print("   [NÃO ENCONTRADO]")

    # --- Teste 2: Indexada (Binária) ---
    inicio_bin = time.perf_counter()
    resultado_bin = app.busca_indexada_binaria(ID_ALVO)
    fim_bin = time.perf_counter()
    tempo_bin = fim_bin - inicio_bin
    print(f"2. Busca Indexada:\t {tempo_bin:.8f} segundos")
    
    if resultado_bin:
        print(f"   [ENCONTRADO] Nome: {resultado_bin['nome']} | CPF: {resultado_bin['cpf']} | Email: {resultado_bin['email']}")

    # --- Teste 3: HashMap ---
    inicio_hash = time.perf_counter()
    resultado_hash = app.busca_hashmap(ID_ALVO)
    fim_hash = time.perf_counter()
    tempo_hash = fim_hash - inicio_hash
    print(f"3. Busca HashMap:\t {tempo_hash:.8f} segundos")
    
    if resultado_hash:
        print(f"   [ENCONTRADO] Nome: {resultado_hash['nome']} | CPF: {resultado_hash['cpf']} | Email: {resultado_hash['email']}")

    print("-" * 60)
    print("\n--- Conclusão do Teste (Exemplo de análise) ---")
    if tempo_bin > 0:
        qtd_vezes_mais_rapido = tempo_seq / tempo_bin
        print(f"A busca Indexada foi aprox. {qtd_vezes_mais_rapido:.0f}x mais rápida que a Sequencial.")
    print("A busca por HashMap é virtualmente instantânea.")