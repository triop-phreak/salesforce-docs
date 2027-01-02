---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ea06c19f3a588b7d3958577bdde4c5ccf63ae08db6128c0fabb5723f2baf6fc
title: Primeiros passos com o Tableau Knowledge
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/tableau_knowledge_start.md
canonical_url: https://help.tableau.com/current/online/pt-br/tableau_knowledge_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f0547b6f74605278a4bafb462cd811a37d4b522e050d549b576810d257f47e3
description: Introduces AI in Tableau features in Tableau Cloud for admins, analysts, and business users with trust layer security.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Primeiros passos com o Tableau Knowledge

Use este guia para começar a usar o Tableau Knowledge.Os procedimentos explicados neste guia orientam você nas etapas iniciais de configuração e explicam como criar seu primeiro grafo de conhecimento.

**Observação:** o Tableau Knowledge está disponível atualmente apenas em inglês.

## Licenciamento e funções

O Tableau Knowledge está disponível no Tableau Cloud+ e no Tableau+.

Sua função no site do Tableau Cloud determina as ações que você pode executar:

| Tarefa | Função no site do Tableau Cloud necessária |
| --- | --- |
| Criar, alterar ou excluir um gráfico de conhecimento | Creator (Administrador de site) do Tableau Cloud, Explorer (Administrador de site) do Tableau Cloud e Creator do Tableau Cloud |
| Consultar um grafo de conhecimento como usuário ou por meio de um agente | Tableau Cloud Explorer ou Tableau Cloud Viewer |

**Observação:** se um usuário não tiver permissões de exibição para um ativo especificado, ele não aparecerá em seu gráfico de conhecimento.

## Ativar o Tableau Knowledge

O Tableau Cloud inclui o Tableau Knowledge como um recurso, mas o Tableau Cloud o oculta até que você o ative.

Para ativar o Tableau Knowledge:

1. Se não tiver uma organização do Salesforce, crie uma agora.Para obter informações sobre como configurar uma organização do Salesforce, consulte [Ative a IA no seu site do Tableau Cloud](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm).
2. No Tableau Cloud, clique em Configurações.
3. Localize a seção Configurações de inteligência artificial por recurso.
4. Encontre a linha que diz Tableau Knowledge.
5. Na coluna Ações (…), clique nas reticências e defina o Tableau Knowledge como Ativado.
6. Na parte superior da página Configurações, selecione Salvar para salvar as configurações.
7. A guia Tableau Knowledge aparece no painel de navegação esquerdo.

## Abra a página inicial do Tableau Knowledge

Para abrir a página inicial do Tableau Knowledge, clique em Tableau Knowledge no painel de navegação esquerdo.Se não estiver lá, consulte [Ativar o Tableau Knowledge](#turn-on).O Tableau Knowledge é aberto em uma nova janela.Para retornar ao Tableau Cloud, clique no botão Retornar ao Tableau Cloud na parte inferior da página.

## Explorar a página inicial do Tableau Knowledge

Ao abrir a página inicial do Tableau Knowledge, você vê uma visão geral da integridade dos seus gráficos.As métricas são relevantes _apenas_ para o grafo de conhecimento selecionado.O painel não mostra dados se você ainda não criou ou ativou um gráfico.

Este painel tem várias seções:

1. **Seletor de gráfico de conhecimento**—o seletor mostra até 5 gráficos de conhecimento.O grafo de conhecimento padrão é o primeiro.Selecionar um gráfico altera o restante da página para ser relevante para o gráfico selecionado.Apenas um gráfico de conhecimento pode ser o gráfico de conhecimento padrão.Para mais informações, consulte [Gráfico de conhecimento padrão](https://help.tableau.com/current/online/pt-br/tableau_knowledge_about.htm#default-graph).
    
    **Observação:** somente os nós que você tem permissão para visualizar aparecem no gráfico de conhecimento.
2. **Métricas**—na seção de métricas, você encontra estes pontos de dados:
    
    - **Cobertura de contexto**—a porcentagem de entidades que têm contexto de negócios mínimo para um agente de inteligência artificial interpretar e responder a perguntas sobre elas.
    - **Total de nós**—o número total de nós incluídos no gráfico.
    - **Relacionamentos**—o número total de arestas incluídas no grafo em todos os nós do grafo.
    - **Problemas** — o número de problemas levantados para o grafo de conhecimento.Use o Tableau Agent for Knowledge para obter sugestões ou o menu Chat para corrigir esses problemas e manter esse número o mais baixo possível.Para obter mais informações, consulte [Tableau Agent para Knowledge](https://help.tableau.com/current/online/pt-br/tableau_knowledge_about.htm#assistant).
3. **Índice de integridade**—uma porcentagem que indica o quão saudável é seu grafo de conhecimento.Quanto maior esse número, melhor.O sistema calcula essa porcentagem pela média da taxa de conclusão de cada item na seção Cartão de pontuação de qualidade.
4. **Cartão de pontuação de qualidade**—fornece um detalhamento da pontuação de integridade.Essas métricas compõem a pontuação de integridade:
    
    - **Certificação**—as fontes de dados publicadas exigem revisão e certificação, portanto, são confiáveis.Este gráfico indica a porcentagem de fontes certificadas.
    - **Propriedade**—cada tipo de entidade requer um proprietário.O gráfico representa a porcentagem de ativos próprios.
    - **Descrições**—quando as entidades têm descrições, os agentes entendem para que servem.Este gráfico representa a porcentagem de nós que têm descrições.
    - **Nós conectados**—nós órfãos confundem os agentes, enquanto nós conectados ajudam os agentes a entender os relacionamentos entre os nós.O gráfico representa a porcentagem de nós conectados.
5. **Ações recomendadas** — uma lista de sugestões geradas por IA propostas pelo Tableau Agent for Knowledge para melhorar o desempenho do seu grafo de conhecimento.Clique em qualquer um dos botões para visualizar o problema que requer sua atenção.

## Criar seu primeiro gráfico de conhecimento

1. Na página inicial do Tableau Knowledge, clique em Gerenciar gráficos.
2. Na parte superior da página Gráfico de conhecimento, clique em \+ Criar gráfico.
3. A primeira etapa é selecionar as pastas de trabalho para incluir no gráfico.Para incluir uma pasta de trabalho, clique na guia Pastas de trabalho.As pastas de trabalho disponíveis aparecem no widget.Você também pode pesquisar ou filtrar os resultados no widget.Para selecionar uma pasta de trabalho, clique na caixa de seleção.
4. A próxima etapa é selecionar fontes de dados publicadas para incluir no gráfico.Para incluir uma fonte, clique na guia Fontes de dados publicadas.As fontes de dados publicadas disponíveis aparecem no widget.Você também pode pesquisar ou filtrar os resultados no widget.Para selecionar uma origem, clique na caixa de seleção.
5. Quando terminar de selecionar, clique em Continuar.
6. No campo Nome do gráfico, dê um nome exclusivo ao gráfico.
7. Adicione uma descrição opcional.
8. Clique em Criar gráfico na parte inferior da página.
9. Atualize a página Gráficos de conhecimento.Seu novo gráfico de conhecimento é exibido.Aguarde até que esteja pronto.Depois de pronto, vá para a próxima etapa: [Definir o gráfico de conhecimento como padrão](#set-as-default).

## Definir o gráfico de conhecimento como padrão

Como você tem apenas um gráfico criado, torne o gráfico seu gráfico de conhecimento padrão.Para mais informações, consulte [Gráfico de conhecimento padrão](https://help.tableau.com/current/online/pt-br/tableau_knowledge_about.htm#default-graph).

Sem definir um gráfico de conhecimento padrão, você verá uma mensagem de erro.Para removê-lo, defina o gráfico de conhecimento como padrão.

Para definir o gráfico de conhecimento como padrão:

1. Na página inicial do Tableau Knowledge, clique em Gerenciar gráficos.
2. A página mostra um bloco com o gráfico de conhecimento que você criou.
3. Nesse bloco, clique no menu Mais (3 pontos verticais).
4. Selecione Definir como padrão.
5. Confirme se, na página Gerenciar gráficos, o bloco do gráfico de conhecimento mostra um ícone Padrão.

## Navegue pelo seu gráfico de conhecimento

As exibições de gráfico e explorer permitem navegar pelo gráfico de conhecimento e também pesquisar um nó específico ou fazer drill down no gráfico e explorar nós individuais.

**Quando estiver na exibição de gráfico**

Para pesquisar um nó:

Na barra de pesquisa, insira o nome de um nó.À medida que você digita, os resultados da pesquisa aparecem.Clique em um e vá diretamente para o nó.

Para ampliar:

Na barra de navegação, clique no ícone +.

Para reduzir o zoom:

Na barra de navegação, clique no ícone -.

Para fazer drill down:

Clique duas vezes em um nó.

**Quando estiver na exibição Explorer**

Para explorar o gráfico:

O gráfico é representado como uma árvore vertical com cada nó recolhido.Para fazer drill down, expanda o nó relevante.

Para pesquisar um nó:

Na barra de pesquisa, insira o nome de um nó.À medida que você digita, os resultados da pesquisa aparecem.Clique em um e vá diretamente para o nó.

## Adicionar preferências globais da empresa

As preferências da empresa globais são aplicáveis a todo o gráfico de conhecimento.Adicionar preferências globais da empresa permite que os agentes:

- Entender como os dados são usados em toda a organização
- Esclarecer a terminologia específica
- Alinhar e explicar os princípios pelos quais a empresa atua

É possível criar uma preferência da empresa definindo uma única instrução em linguagem natural ou carregar um arquivo com suas preferências da empresa.Para cada preferência no arquivo, o Tableau Knowledge gera uma preferência da empresa.

Se estiver usando um arquivo, siga as diretrizes a seguir:

- Separe cada preferência da empresa com uma linha em branco — uma preferência por parágrafo.
- Salve o arquivo em qualquer um dos formatos compatíveis: PDF, DOCX, TXT, MD ou CSV.

Para adicionar uma preferência global da empresa:

1. No Tableau Knowledge, clique em Gerenciar gráficos no menu de navegação do lado esquerdo.
2. Clique no botão Adicionar +.
3. Selecione Adicionar preferências da empresa.
4. Escolha como deseja continuar.Você pode selecionar Adicionar preferência para adicionar uma única instrução ou selecionar Carregar arquivo para carregar um arquivo de preferências.
5. Se você escolheu Adicionar preferência, preencha os campos da seguinte forma:
    
    1. Título\- é possível dar um título à preferência da empresa para facilitar a identificação.
    2. Escopo - este campo não pode ser alterado.Deve exibir Todas as entidades (global)
    3. Preferência - adicione instruções para o agente.Por exemplo, “Ao perguntar sobre receita, sempre some o TOTAL\_AMOUNT.”
    
    Salve suas preferências.
6. Se você escolheu Fazer upload de um documento:
    
    1. Arraste e solte um arquivo na janela de upload ou use o botão Procurar para localizar seu arquivo.
    2. Preencha os campos da seguinte forma:
        
        1. Título - você pode dar um título à preferência da empresa para facilitar a identificação.
        2. Escopo - não altere, deve exibir Todas as entidades (global)
    
    Salve suas preferências.

## Conectar seu gráfico de conhecimento ao Tableau Model Context Protocol (MCP)

Conectar seu gráfico de conhecimento ao servidor Tableau MCP permite que o Tableau Agent e outros agentes consultem seu gráfico de conhecimento.Para dar os primeiros passos com um servidor Tableau MCP, leia o guia [Primeiros passos](https://tableau.github.io/tableau-mcp/docs/getting-started).

## Saiba mais

Quando estiver na página inicial, clique no botão Iniciar tour, que abre um tour pela tela de todos os elementos do menu e fornece ajuda contextual para as páginas do Tableau Knowledge.

## Consulte também

- [Sobre o Tableau Knowledge](https://help.tableau.com/current/online/pt-br/tableau_knowledge_about.htm)
- [Ajuda do Tableau Cloud](https://help.tableau.com/current/online/pt-br/tableau-online-home.htm)
- [Tableau Cloud: Tableau MCP Server](https://tableau.github.io/tableau-mcp/docs/intro)
- [Ajuda do Salesforce: Tableau](https://help.salesforce.com/s/articleView?id=analytics.tableau.htm&type=5)