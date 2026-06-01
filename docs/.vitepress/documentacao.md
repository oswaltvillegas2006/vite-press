# Documentação Técnica do Sistema TechForge

Este documento apresenta a especificação completa do software **TechForge**, desenvolvido para a disciplina de Desenvolvimento de Sistemas 1 do Curso Técnico em Informática Integrado.

---

## 1. Introdução

### Minimundo
O sistema TechForge é uma plataforma de e-commerce e montagem personalizada de computadores voltada para entusiastas de hardware, gamers e profissionais de tecnologia. A plataforma surge para resolver a complexidade que usuários enfrentam ao tentar montar um computador por conta própria, garantindo a compatibilidade de peças. O cliente pode se cadastrar no sistema, navegar por categorias de produtos (como processadores, placas de vídeo, memórias, etc.) ou utilizar a ferramenta 'Forge Builder' (Montador Inteligente). Essa ferramenta valida automaticamente se a placa-mãe escolhida suporta o processador selecionado, se a fonte de alimentação possui potência suficiente para a GPU e se o gabinete comporta os componentes. Após a escolha, o usuário adiciona o computador montado ou as peças individuais ao carrinho de compras. O checkout processa o pagamento de forma simulada e gera um pedido de venda. O administrador do sistema possui um painel de controle onde gerencia o estoque de peças, atualiza preços, visualiza relatórios de vendas e altera o status dos pedidos (em montagem, testando, enviado). O sistema também enviará notificações atualizando o cliente sobre o status de sua máquina na linha de montagem da TechForge.

---

## 2. Descrição do Projeto
A **TechForge** opera como uma aplicação web robusta que une um e-commerce tradicional de hardware a um assistente inteligente de montagem. O principal diferencial competitivo é o algoritmo de validação em tempo real que mitiga os erros comuns de montagem de computadores (como incompatibilidade de socket ou falta de conectores de energia), oferecendo uma experiência guiada, informativa e segura tanto para leigos quanto para técnicos.

---

## 3. Principais Recursos e Funcionalidades
* **Módulo de Autenticação**: Cadastro e login de clientes e administradores com níveis distintos de permissão.
* **Assistente Forge Builder**: Interface de passo a passo para escolha de peças com filtros restritivos baseados em compatibilidade técnica de hardware.
* **Catálogo Dinâmico**: Visualização detalhada de componentes de hardware com especificações técnicas indexadas.
* **Carrinho de Compras e Checkout**: Agrupamento de itens de hardware ou da máquina completa montada com cálculo automático de frete e prazos.
* **Painel de Gestão (Backoffice)**: Controle de inventário, cadastro de novas peças, atualização de valores e atualização do status operacional dos pedidos de computadores.

---

## 4. Modelagem e Diagramas

### I. Diagrama de Caso de Uso
O diagrama mapeia as interações dos atores (Cliente e Administrador) com as fronteiras do sistema TechForge.

> **Instrução**: Substitua a imagem abaixo pelo link ou arquivo gerado na ferramenta de diagramação.

![Diagrama de Caso de Uso](/imagens/caso_de_uso.png)

* **Principais Casos de Uso**: `Montar Computador`, `Finalizar Compra`, `Gerenciar Estoque`, `Atualizar Status do Pedido`.

### II. Diagrama de Classes
*Exigido para a apresentação prática no Vercel.*

![Diagrama de Classes](/imagens/diagrama_classes.png)

### III. Diagrama de Entidade e Relacionamento (ER)
O modelo abaixo assegura a integridade dos dados e o relacionamento do inventário com as vendas.

![Diagrama ER](/imagens/diagrama_er.png)

* **Entidades Principais**: `Usuario`, `Produto`, `ComponenteHardware`, `Pedido`, `ItemPedido`.

---

## 5. Protótipos de Telas
Conforme os critérios de avaliação, a listagem abaixo desconsidera as telas padrão de Login e Cadastro de Usuário, focando nas cinco interfaces principais da aplicação:

### 1. Home / Vitrine Virtual
Interface inicial apresentando componentes em destaque, banners promocionais e acesso direto ao montador virtual.
* *[Link/Imagem do Figma do Protótipo da Home]*

### 2. Ferramenta de Montagem (Forge Builder)
Tela principal de montagem onde o usuário escolhe categoria por categoria (CPU, GPU, RAM) com a barra lateral de compatibilidade ativa.
* *[Link/Imagem do Figma do Protótipo do Forge Builder]*

### 3. Detalhes do Componente
Exibição técnica da peça, detalhando sockets, consumo energético (TDP), dimensões e avaliações de compradores.
* *[Link/Imagem do Figma do Protótipo de Detalhes]*

### 4. Carrinho de Compras Integrado
Exibição das peças avulsas ou do computador montado como um "Combo TechForge", detalhando descontos à vista.
* *[Link/Imagem do Figma do Protótipo do Carrinho]*

### 5. Dashboard Administrativo (Painel de Pedidos)
Visão exclusiva do administrador para gerenciar a fila de montagem dos computadores vendidos e atualizar níveis de estoque.
* *[Link/Imagem do Figma do Protótipo do Dashboard]*

---

## 6. Gestão do Projeto

### I. Cronograma e Entrega
A execução foi dividida em quatro sprints focadas na modelagem, prototipação e entrega da documentação estruturada.

| Atividade / Entrega | Responsável | Prazo | Status |
| :--- | :--- | :--- | :--- |
| Levantamento de Requisitos e Minimundo | Grupo | Semana 1 | Concluído |
| Modelagem de Diagramas (UML, ER e Classes) | Grupo | Semana 2 | Concluído |
| Prototipação de Telas de Média/Alta Fidelidade | Grupo | Semana 3 | Concluído |
| Construção do VitePress e Deploy na Vercel | Grupo | Semana 4 | Concluído |

### II. Riscos e Mitigação
Mapeamento dos possíveis impedimentos técnicos e estratégias adotadas.

| Risco Identificado | Impacto | Estratégia de Mitigação |
| :--- | :--- | :--- |
| Complexidade na lógica de compatibilidade de hardware | Alto | Simplificar na primeira versão mapeando apenas Socket de CPU e Slots de RAM |
| Atraso na prototipação das telas no Figma | Médio | Utilizar uma biblioteca de componentes UI pré-pronta no Figma |
| Problemas de build no deploy do VitePress na Vercel | Baixo | Realizar testes locais de build antes de enviar os commits para a branch principal |

### III. Custos e Orçamento
Estimativa financeira para viabilização do projeto de software e hospedagem.

| Item de Custo | Categoria | Valor Estimado |
| :--- | :--- | :--- |
| Hospedagem de Aplicação e Banco (Vercel/Supabase) | Infraestrutura | R$ 0,00 (Plano Hobby) |
| Domínio Personalizado (`techforge.com.br`) | Infraestrutura | R$ 40,00 / ano |
| Ferramenta de Prototipação (Figma) | Software | R$ 0,00 (Plano Estudantil) |
| **Custo Total Estimado** | **-** | **R$ 40,00** |

---

## 7. Canvas Sebrae
*Item obrigatório para a explanação durante a banca de defesa da nota.*

| Parceiros-Chave | Atividades-Chave | Proposta de Valor | Relação com Clientes | Segmentos de Mercado |
| :--- | :--- | :--- | :--- | :--- |
| - Distribuidores de Hardware<br>- Criadores de Conteúdo Tech | - Desenvolvimento do Algoritmo<br>- Atualização do Banco de Peças | - Montagem de PCs sem erros<br>- Transparência técnica de compatibilidade | - Suporte técnico especializado<br>- Plataforma self-service intuitiva | - Gamers e Entusiastas<br>- Arquitetos, Designers e Editores |
| **Recursos-Chave** | | **Canais** | | **Estrutura de Custos** |
| - Base de dados de hardware atualizada<br>- Desenvolvedores | | - Plataforma Web (Vercel)<br>- Redes Sociais e Fóruns | | - Marketing digital<br>- Manutenção de servidores |
| **Fontes de Receita**: Venda direta de computadores montados, peças avulsas e taxas de serviço de montagem premium. | | | | |

---

## 8. Considerações Finais
O projeto TechForge cumpre integralmente os objetivos acadêmicos da disciplina, aplicando as teorias de engenharia de software e análise de sistemas em uma solução mercadológica real. A utilização do ecossistema moderno composto por VitePress, GitHub e Vercel permitiu à equipe experimentar o fluxo de trabalho real de Documentação como Código (Doc-as-Code), otimizando a atualização das especificações técnicas de forma integrada com o código-fonte.