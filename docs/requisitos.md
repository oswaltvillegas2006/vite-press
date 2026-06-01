# 2. Recursos do Sistema e Modelagem Estruturada

## Principais Recursos e Funcionalidades
[cite_start]A plataforma é dividida em módulos interdependentes que servem tanto ao cliente final quanto à equipe técnica de backend:
* [cite_start]**Filtro de Compatibilidade Avançado**: Mapeia barramentos elétricos, dissipação térmica (TDP) e dimensões físicas.
* [cite_start]**Persistência de Configurações**: Permite ao usuário salvar "listas de desejos" de máquinas montadas para compras futuras.
* [cite_start]**Controle de Inventário Reverso**: Quando um cliente inicia uma montagem, o estoque temporariamente reserva as peças para evitar que o componente esgote durante o processo de checkout.
* [cite_start]**Módulo Financeiro Integrado**: Simula o faturamento por PIX (com descontos progressivos) ou cartão de crédito em até 12 parcelas.

## Modelagem e Diagramas Técnicos

### I. Diagrama de Caso de Uso
[cite_start]Mapeia o escopo funcional e o comportamento do sistema a partir de múltiplos atores especializados.

![Diagrama de Caso de Uso](/imagens/caso_de_uso.png)

### II. Diagrama de Classes
[cite_start]Essencial para demonstrar a estrutura de orientação a objetos subjacente ao carrinho e ao validador de compatibilidade.

![Diagrama de Classes](/imagens/diagrama_classes.png)

### III. Diagrama de Entidade e Relacionamento (ER)
[cite_start]Garante a consistência relacional e integridade referencial dos dados transacionais da loja.

![Diagrama ER](/imagens/diagrama_er.png)