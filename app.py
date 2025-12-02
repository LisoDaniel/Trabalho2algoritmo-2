from flask import Flask, request, jsonify
from flask_cors import CORS
import time
from trabalho_busca import ComparadorDeBuscas

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend to access the API

# Initialize the database when the server starts
print("Inicializando banco de dados...")
base_dados = ComparadorDeBuscas(quantidade_registros=100000)
print("Banco de dados pronto!\n")

@app.route('/pesquisar', methods=['GET'])
def pesquisar():
    """
    Endpoint para pesquisar com termo genérico (ID, Nome ou CPF):
    - Se termo for numérico: busca por ID (usa os 3 algoritmos)
    - Se termo for texto: busca textual em nome e CPF
    - Retorna lista padronizada de resultados + tempos
    """
    try:
        # Pega o termo da query string
        termo = request.args.get('termo', type=str)
        
        if not termo:
            return jsonify({"erro": "Parâmetro 'termo' é obrigatório"}), 400
        
        # Verifica se o termo é numérico (busca por ID)
        if termo.isdigit():
            id_alvo = int(termo)
            
            # === BUSCA NUMÉRICA (ID) - Usa os 3 algoritmos ===
            
            # 1. Busca Sequencial
            inicio_seq = time.perf_counter()
            resultado_seq = base_dados.busca_sequencial(id_alvo)
            fim_seq = time.perf_counter()
            tempo_seq = fim_seq - inicio_seq
            
            # 2. Busca Binária
            inicio_bin = time.perf_counter()
            resultado_bin = base_dados.busca_indexada_binaria(id_alvo)
            fim_bin = time.perf_counter()
            tempo_bin = fim_bin - inicio_bin
            
            # 3. Busca HashMap
            inicio_hash = time.perf_counter()
            resultado_hash = base_dados.busca_hashmap(id_alvo)
            fim_hash = time.perf_counter()
            tempo_hash = fim_hash - inicio_hash
            
            # Verifica se encontrou
            if not resultado_hash:
                return jsonify({
                    "tipo_busca": "numerico",
                    "resultados": [],
                    "tempos": {
                        "sequencial": f"{tempo_seq:.8f}",
                        "binaria": f"{tempo_bin:.8f}",
                        "hash": f"{tempo_hash:.8f}"
                    },
                    "comparacao": {"seq_vs_bin": 0}
                }), 404
            
            # Lógica para pegar os 25 a partir do alvo
            indice_alvo = id_alvo - 1
            inicio_fatia = indice_alvo
            fim_fatia = min(len(base_dados.lista_ordenada), indice_alvo + 25)
            lista_vizinhos = base_dados.lista_ordenada[inicio_fatia:fim_fatia]
            
            # Calcula quantas vezes a binária foi mais rápida
            comparacao = {
                "seq_vs_bin": int(tempo_seq / tempo_bin) if tempo_bin > 0 else 0
            }
            
            # Monta a resposta padronizada
            resposta = {
                "tipo_busca": "numerico",
                "resultados": lista_vizinhos,
                "registro_principal": resultado_hash,
                "tempos": {
                    "sequencial": f"{tempo_seq:.8f}",
                    "binaria": f"{tempo_bin:.8f}",
                    "hash": f"{tempo_hash:.8f}"
                },
                "comparacao": comparacao
            }
            
            return jsonify(resposta), 200
        
        else:
            # === BUSCA TEXTUAL (Nome ou CPF) - Apenas Sequencial ===
            termo_lower = termo.lower()
            # Normaliza o termo removendo caracteres não numéricos para busca de CPF
            termo_numerico = ''.join(c for c in termo if c.isdigit())
            
            inicio_textual = time.perf_counter()
            resultados_encontrados = []
            
            # Percorre toda a lista buscando no nome e CPF
            for registro in base_dados.lista_ordenada:
                # Verifica se o termo está no nome (case insensitive) OU no CPF
                # Para CPF, compara tanto o termo original quanto o normalizado
                if (termo_lower in registro['nome'].lower() or 
                    termo in registro['cpf'] or 
                    (termo_numerico and termo_numerico in registro['cpf'])):
                    resultados_encontrados.append(registro)
            
            fim_textual = time.perf_counter()
            tempo_textual = fim_textual - inicio_textual
            
            # Monta a resposta padronizada
            resposta = {
                "tipo_busca": "textual",
                "resultados": resultados_encontrados,
                "tempos": {
                    "sequencial": f"{tempo_textual:.8f}",
                    "binaria": None,  # Não se aplica para busca textual
                    "hash": None      # Não se aplica para busca textual
                },
                "total_encontrados": len(resultados_encontrados)
            }
            
            return jsonify(resposta), 200
        
    except Exception as e:
        return jsonify({"erro": str(e)}), 500


@app.route('/health', methods=['GET'])
def health():
    """Endpoint para verificar se o servidor está rodando"""
    return jsonify({"status": "OK", "registros": len(base_dados.lista_ordenada)}), 200


if __name__ == '__main__':
    print("\n🚀 Servidor Flask iniciado!")
    print("📍 Acesse: http://localhost:5000/pesquisar?termo=500")
    print("💡 Para parar: Ctrl+C\n")
    app.run(debug=True, host='0.0.0.0', port=5000)
