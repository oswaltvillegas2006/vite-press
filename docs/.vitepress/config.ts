export default {
  title: 'TechForge Docs',
  description: 'Documentação do Sistema de e-Commerce e Montagem de PCs',
  themeConfig: {
    nav: [
      { text: 'Início', link: '/' },
      { text: 'Documentação', link: '/documentacao' }
    ],
    sidebar: [
      {
        text: 'Documentação do Projeto',
        items: [
          { text: '1. Introdução e Minimundo', link: '/documentacao#1-introducao' },
          { text: '2. Descrição do Projeto', link: '/documentacao#2-descricao-do-projeto' },
          { text: '3. Recursos e Funcionalidades', link: '/documentacao#3-principais-recursos-e-funcionalidades' },
          { text: '4. Modelagem e Diagramas', link: '/documentacao#4-modelagem-e-diagramas' },
          { text: '5. Protótipos de Tela', link: '/documentacao#5-prototipos-de-telas' },
          { text: '6. Gestão (Cronograma, Riscos e Custos)', link: '/documentacao#6-gestao-do-projeto' },
          { text: '7. Canvas Sebrae', link: '/documentacao#7-canvas-sebrae' },
          { text: '8. Considerações Finais', link: '/documentacao#8-consideracoes-finais' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/' } // Adicione o link real do seu GitHub aqui
    ]
  }
}