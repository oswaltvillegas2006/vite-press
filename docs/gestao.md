# 4. Gestão Estratégica do Projeto

## Cronograma e Ciclo de Entregas
[cite_start]As etapas do projeto foram separadas de forma iterativa para garantir que a arquitetura estivesse madura antes do início da prototipação visual.

| Sprint / Fase | Atividades Associadas | Artefato Gerado | Status |
| :--- | :--- | :--- | :--- |
| **Sprint 1** | [cite_start]Elicitação de Requisitos e escrita do Minimundo  | Escopo Inicial | Concluído |
| **Sprint 2** | [cite_start]Modelagem UML (Caso de Uso, Classes, ER) [cite: 25, 29] | Diagramas Técnicos | Concluído |
| **Sprint 3** | [cite_start]Prototipação UI/UX de alta fidelidade no Figma [cite: 30] | [cite_start]5 Telas Principais [cite: 30] | Concluído |
| **Sprint 4** | [cite_start]Codificação do site VitePress e Deploy Vercel  | Documentação Online | Concluído |

## Análise de Riscos e Mitigações
[cite_start]Planejamento preventivo contra vulnerabilidades técnicas ou operacionais do projeto.

| Risco Mapeado | Impacto | Ação de Mitigação Planejada |
| :--- | :--- | :--- |
| Divergência nas tabelas de soquetes de fabricantes (Intel/AMD) | Alto | Utilizar bancos de dados públicos e consolidados via API externa |
| Sobrecarga no tempo de renderização tridimensional no Figma | Médio | Fragmentar o arquivo do protótipo em páginas isoladas por módulo |
| Erros de compilação de pacotes Node durante o build na Vercel | Baixo | Isolar dependências utilizando estritamente as configurações do VitePress |

## Custos e Orçamento Geral
[cite_start]Demonstrativo financeiro necessário para a sustentabilidade da aplicação a curto e médio prazo.

| Recurso / Item | Tipo de Custo | Provedor | Custo Mensal / Anual |
| :--- | :--- | :--- | :--- |
| Infraestrutura de Deploy | Gratuito (Hobby) | Vercel Serverless | R$ 0,00 |
| Banco de Dados Relacional | Gratuito (Free Tier) | Supabase PostgreSQL | R$ 0,00 |
| Registro de Domínio Comercial | Fixo Anual | Registro.br | R$ 40,00 / ano |
| **Custo de Operação Inicial**| **-** | **Total Geral** | **R$ 40,00** |