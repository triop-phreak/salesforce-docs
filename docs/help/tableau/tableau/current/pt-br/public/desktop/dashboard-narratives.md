---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4a154f62b2b28c242cd243d95a2a78d8399e260bab80d166e4a0efa5d0e67e2
title: Explorar seus painéis com o Tableau Agent
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/dashboard-narratives.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/dashboard-narratives.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d381e5dd430cb135094adaa9aefb83fd13593c9b912318e8264aab22c2a2d072
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Explorar seus painéis com o Tableau Agent

O Tableau Agent em painéis é um assistente de IA que pode ajudar usuários corporativos a:

- Obter um resumo do que é o painel
- Obter informações sobre as visualizações no painel
- Fazer perguntas detalhadas usando linguagem natural

Como autor de painel, você pode ativar ou desativar cada recurso no nível do painel.Você também pode configurar o Dashboard Insights para incluir ou excluir determinadas planilhas ou se concentrar apenas em alguns tipos de informações.

No momento, o Tableau Agent em painéis não pode ajudar você a criar um painel

## Introdução

Antes de começar a usar o Tableau Agent em painéis, há algumas coisas a serem configuradas.

### Requisitos gerais

- Certifique-se de que as fontes de dados e pastas de trabalho estejam otimizadas para o consumo de inteligência artificial.Para obter mais informações, consulte [Práticas recomendadas do Tableau Agent](https://help.tableau.com/current/online/pt-br/web_author_einstein_best_practice.htm).
- Ative o Tableau Agent em Painéis para o seu site.
    
    - **Tableau Cloud**: requer o Tableau Cloud+, Tableau+ ou um site de avaliação do Tableau Cloud.Para obter mais informações, consulte [Ativar a IA para o Tableau no seu site de nuvem](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm).
    - **Tableau Server** (versão 2026.3 e posteriores): atualmente na versão beta.Exige que você opte por participar e tenha o Tableau Server+.Se estiver usando um gateway personalizado com autenticação OAuth, o Tableau Agent em Painéis não estará disponível.Para obter mais informações, consulte [Ativar a IA no seu site do Tableau Server](https://help.tableau.com/current/server/pt-br/sites_gai_server.htm).
- Conceda as permissões Acesso à IA e Consultar dados completos para seus usuários do painel.Para obter mais informações, consulte [Pré-requisitos](https://help.tableau.com/current/pro/desktop/pt-br/dashboard_narratives_overview.htm#prerequisites).

### Requisitos do consumidor do painel

Para acessar o Tableau Agent em painéis como um usuário que consome um painel, é necessário que as seguintes condições sejam atendidas:

- Você deve estar em um painel.Os recursos do Tableau Agent em Painéis não estão disponíveis em planilhas ou histórias.
- Você deve estar conectado a um site do Tableau Cloud com Tableau Cloud+, Tableau+, a um site de avaliação do Tableau Cloud ou a um site do Tableau Server (versão 2026.3 ou posterior) com Tableau Server+.O Tableau Agent em painéis deve estar ativado.
- Você deve ter as permissões Acesso à IA e Consultar dados completos em cada pasta de trabalho onde deseja usar o Tableau Agent em painéis.No Tableau Cloud, a partir da versão 2026.3.1, se você abrir um painel e não tiver acesso, poderá solicitá-lo (se habilitado pelo administrador).Um e-mail será enviado diretamente ao autor da pasta de trabalho para conceder acesso a você.
- O painel deve incluir pelo menos uma visualização e essa visualização não pode estar vazia.

**Observação**: cada capacidade (Visão geral do painel, Informações do painel, e Perguntas e respostas sobre painéis) pode ser ativada ou desativada pelo criador do painel.Os recursos ativados determinam o que você tem acesso no seu painel.

## Consumidores do painel

Como consumidor do painel, use esses recursos para obter um resumo sobre seus painéis, obter informações e se aprofundar nos dados fazendo suas próprias perguntas.

### Visão geral do painel

O recurso Visão geral do painel ajuda você a entender do que se trata o painel.Em sua essência, esse recurso responde à pergunta “este painel é o que preciso para minha pergunta analítica?”.

Em geral, esse recurso é mais útil para novos usuários em um painel ou para aqueles que procuram um resumo de alto nível sobre o que ele contém.O resumo pode ser alterado sempre que os dados subjacentes forem atualizados.

![Um painel do Tableau com o Tableau Agent aberto e mostrando um resumo do painel](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_overview_264.1.png)

#### Obter visão geral do painel

1. Em um painel, clique no ícone do Tableau Agent ![Ícone do Tableau Agent.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_desktop_agent_icon.png) para abrir o painel do Tableau Agent e clique em Entendi.
2. No painel do Tableau Agent, selecione Obter visão geral do painel.A partir da versão 2026.3.1, você também pode solicitar uma visão geral digitando na caixa de texto.
    
    ![Tela de boas-vindas do Tableau Agent para consumidores do painel.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. Para atualizar a visão geral do painel, na caixa de texto, clique no botão + e selecione Obter visão geral do painel no menu Ações ou solicite uma nova visão geral digitando na caixa de texto.
    
    ![Painel do Tableau Agent mostrando o menu Ações.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_actions_menu_264.1.png)

### Dashboard Insights

O Dashboard Insights ajuda você a entender a análise em um painel.Esse recurso analisa visualizações específicas no painel e fornece informações de linguagem natural dos dados, visualização por visualização. O Dashboard Insights é útil para quem procura uma compreensão mais profunda da história analítica no painel.As informações podem mudar sempre que os dados subjacentes são atualizados.

**Observação**: o Dashboard Insights só tem acesso aos dados usados no painel (aqueles que estão disponíveis quando você baixa o painel).Os campos não utilizados na sua fonte de dados não são acessíveis pelo Tableau Agent e não são incluídos nas informações que ele cria

![Um painel com o Tableau Agent aberto mostrando uma lista de informações.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_insights_264.1.png)

#### Obter o Dashboard Insights

1. Se você abrir o painel do Tableau Agent pela primeira vez, em um painel, clique no ícone do Tableau Agent ![Ícone do Tableau Agent.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_desktop_agent_icon.png).Em seguida, clique em Entendi.
2. Selecione Obter o Dashboard Insights.A partir da versão 2026.3.1, você também pode solicitar informações digitando na caixa de texto.
    
    ![Tela de boas-vindas do Tableau Agent para consumidores do painel.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. Se você estiver em um painel existente e já tiver solicitado uma visão geral do painel, faça um dos seguintes procedimentos:
    
    - Clique no botão + e selecione Obter Dashboard Insights no menu Ações.
    - Solicite insights do painel digitando na caixa de texto.
        
        ![Painel do Tableau Agent mostrando o menu Ações.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_actions_menu_264.1.png)

### Perguntas e respostas sobre painéis

As perguntas e respostas sobre painéis permitem que você se aprofunde nos dados em seu painel, bem como na fonte de dados subjacente.Usando a caixa de texto, você pode fazer perguntas sobre seus dados usando linguagem natural.

#### Tipos de perguntas compatíveis

Há várias ações principais disponíveis no Tableau Agent para atender às solicitações e dúvidas dos usuários, incluindo:

- **Analisar por dimensões**: “mostre-me a distribuição das admissões no pronto-socorro por especialidade e gravidade da triagem.”
- **Filtrar por dimensões ou medidas**: “quantas dessas visitas foram de pacientes menores de 18 anos que acabaram sendo internados?”
- **Trabalhar com datas**: “qual foi o tempo de espera médio durante a primeira semana de junho de 2025?”
- **Comparar várias medidas e dimensões**: “por local, como nossas pontuações de CSAT se comparam com os tempos de espera de maio, junho e julho deste ano em relação ao ano passado?”
- **Obter hipóteses baseadas em dados sobre os motivos de algo ter acontecido**: “o que contribuiu para a melhora dos índices de CSAT no Meadowbrook em maio?”
- **Explorar os detalhes**: “quantas das avaliações de CSAT altas ocorreram em turnos em que havia um cão de terapia presente?”

Evite perguntar sobre conhecimento geral ou fatores fora do painel.Por exemplo, o Tableau Agent não conseguiria responder com precisão à pergunta “Meu lucro é afetado pelo mercado de ações?”, a menos que você tenha dados de estoque em sua fonte de dados.

![Um painel do Tableau com o Tableau Agent aberto e mostrando o texto e os resultados da tabela em resposta a uma pergunta sobre os dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_Q_A_264.1.png)

#### Amostragem de valores de dados

Para melhorar as respostas, o Tableau Agent precisa entender não apenas os nomes dos campos do seu conjunto de dados, mas também os valores de texto específicos contidos nesses campos.A partir da versão 2026.3.1, ao iniciar o Tableau Agent, ele amostrará automaticamente seus dados.

**Como funciona a amostragem**

1. **Verificação automática em segundo plano**: quando você abre o Tableau Agent em uma sessão de painel, o Tableau Agent inicia a amostragem de campos de texto em segundo plano.Depois de amostrados, os valores de dados são armazenados em cache e reutilizados em sessões subsequentes para otimizar o desempenho, com uma nova verificação automática após 24 horas (ou quando a estrutura da fonte de dados for alterada).
2. **Notificações de status**: o Tableau Agent exibe um indicador em linha enquanto a verificação está ativamente em andamento.Depois de concluída, esse indicador é descartado automaticamente.
3. **Interação imediata**: não é necessário esperar que a amostragem termine antes de fazer uma pergunta.No entanto, se aguardar até que a verificação seja concluída, as respostas podem ser aprimoradas.

**Quais dados são amostrados?**

- **Dimensões de texto**: até 50 dimensões categóricas/de texto por fonte de dados.
- **Limite de valor**: até 100 valores de amostra distintos por campo de texto.
- **Campos excluídos**: campos ocultos, colunas de ID/chave (por exemplo: campos que terminam em \_id ou \_uuid), medidas numéricas e datas são excluídas.
- **Segurança e segurança em nível de linha (RLS)**: a amostragem é executada estritamente com suas credenciais de usuário ativas, garantindo que a RLS seja preservada.Valores não autorizados nunca são amostrados ou expostos.

#### Filtros

A partir da versão 2026.3, o Tableau Agent pode sugerir filtros de painel relevantes, na forma de um Chip de filtro, como contexto adicional ao fazer uma pergunta na caixa de texto.

**O que está incluído em um chip de filtro**:

- **Incluído**: filtros com um controle visível no painel (incluindo controles de parâmetro que afetam ou direcionam um filtro de visualização) ou filtros compartilhados entre planilhas de painel.
- **Excluído**: filtros locais da visualização sem um controle visível de interface do usuário ou compartilhamento entre planilhas.No entanto, os filtros locais da visualização ainda são passados em segundo plano como contexto para o mecanismo de inteligência artificial.

**Observação**: o Tableau Agent usa todos os filtros incluídos no painel ao criar visões gerais ou informações do painel.

![Painel do Tableau Agent mostrando o chip de filtro na caixa de texto.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_qa_filter_chip.png)

- Na caixa de texto, clique no Chip de filtro para ver a lista de filtros incluídos.
- Você pode substituir os filtros de contexto do painel se sua pergunta fizer referência a um campo dessa visualização específica.
- O contexto do filtro é capturado a partir de um instantâneo do estado da pasta de trabalho quando sua pergunta é enviada, e não atualizado em tempo real.Se alterar um filtro após fazer uma pergunta, mas antes de obter uma resposta, a resposta reflete o estado do filtro no momento do envio, e o chip deve indicar isso.
- Clique no X do chip de filtro se não quiser incluir esses filtros como contexto para sua solicitação.

#### Fazer perguntas sobre seus dados

1. Se você abrir o painel do Tableau Agent pela primeira vez, em um painel, clique no ícone do Tableau Agent ![Ícone do Tableau Agent.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_desktop_agent_icon.png).Em seguida, clique em Entendi.
2. Na caixa de texto, digite sua pergunta usando linguagem natural.
    
    **Observação**: as perguntas e respostas sobre painéis exigem que você tenha as permissões Acesso à IA e Consultar dados completos para usar esse recurso.A partir da versão 2026.3.1, se habilitado pelo administrador, você pode solicitar acesso diretamente no painel do Tableau Agent.Um e-mail será enviado automaticamente para o autor da pasta de trabalho para conceder acesso a você.Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/online/pt-br/permissions.htm#DashboardAgent).

O Tableau Agent retornará uma resposta em formato de tabela ou até mesmo uma visualização (versão 2026.3 e posterior) na qual você pode passar o mouse para ver as dicas de ferramenta das marcas.

![Painel do Tableau Agent mostrando uma visualização na janela de resposta.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_qa_viz_response_264.1.png)

- Use a opção de destacar ![Ícone de pop-out do painel do Tableau Agent.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_qa_popout_icon.png) (versão 2026.3 e posterior) na parte superior do painel do Tableau Agent para destacar o painel em uma janela flutuante.
    
    ![Painel do Tableau Agent exibido destacado do painel em uma janela flutuante.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_qa_popout.png)
- Se a resposta estiver demorando muito, você pode clicar na opção Parar solicitação (versão 2026.3 e posterior) na caixa de texto e tentar fazer sua pergunta novamente.
    
    ![Painel do Tableau Agent mostrando a opção Interromper solicitação na caixa de texto.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_qa_stop_request.png)
- Se a resposta estiver incorreta e você quiser solucionar problemas relacionados a ela, copie os detalhes técnicos para enviar ao administrador.Para obter mais informações, consulte [Solucionar problemas com os resultados do Tableau Agent](#Troubleshoot-results).

## Autores do painel

**Dica**: para obter os melhores resultados do Tableau Agent, certifique-se de que seus dados estejam otimizados para o consumo por LLM.Consulte [Melhorar a qualidade da resposta para Perguntas e respostas sobre painéis](#improve_response) e [Práticas recomendadas do Tableau Agent](https://help.tableau.com/current/online/pt-br/web_author_einstein_best_practice.htm).

Como autor de painel, o Tableau Agent deve ser usado em um painel existente; ele não pode ajudá-lo a criar um painel.Para acessar o Tableau Agent em painéis, navegue até uma guia do painel no ambiente de criação de uma pasta de trabalho e clique no ícone do Tableau Agent ![Ícone do Tableau Agent.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_desktop_agent_icon.png) na barra de ferramentas.Isso abre o painel.Aceite o aviso de isenção de responsabilidade para continuar.

Com o painel do Tableau Agent aberto em um painel, você tem várias opções.É possível:

- Clicar em um botão para acessar a visão geral ou as informações do painel
- Solicite uma visão geral ou informações (versão 2026.3.1 e posterior) ou faça perguntas sobre seus dados usando a caixa de texto
- Definir as configurações do Tableau Agent

### Ativar o Tableau Agent em painéis para consumidores

Para permitir que os usuários do painel acessem os recursos Visão geral do painel, Dashboard Insights e Perguntas e respostas sobre painéis, você deve conceder a eles as permissões Acesso à IA e Consultar dados completos.Ao conceder essas permissões aos usuários, todos os recursos são ativados por padrão e disponibilizados no painel.

No Tableau Cloud, a partir da versão 2026.3.1, se habilitado pelo administrador, os usuários também podem solicitar acesso diretamente no painel do Tableau Agent.Ao clicar no botão Solicitar acesso, um e-mail é enviado automaticamente para o autor do painel se essa opção estiver configurada para o seu site.Para obter mais informações, consulte [Configurar a IA no Tableau](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

Você pode personalizar os recursos do Tableau Agent por painel, ativando e desativando cada um conforme necessário.

1. Em um painel, no modo de criação, clique no ícone do Tableau Agent ![Ícone do Tableau Agent.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_desktop_agent_icon.png) para abrir o Tableau Agent.Se essa for a primeira vez que o painel é aberto, clique em Entendi.
2. Na parte inferior do painel do Tableau Agent, clique em Definir configurações.
    
    ![Painel do Tableau Agent mostrando a mensagem de boas-vindas e dois botões para Obter visão geral do painel e Obter o Dashboard Insights.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_welcome_screen_auth_264.1.png)
3. Para cada recurso, selecione o botão de alternância ao lado de Mostrar neste painel.
    
    ![Painel Definir configurações do Tableau Agent quando aberto em um painel.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_configure_settings_264.1.png)

### Melhorar a qualidade da resposta para Perguntas e respostas sobre painéis

_Compatível com o Tableau Cloud (Tableau Cloud+ ou Tableau+) versão 2026.2.6 e posterior_

Para ajudar o Tableau Agent a fornecer respostas mais precisas e específicas para a organização durante as Perguntas e respostas sobre painéis, é possível configurar as preferências da empresa para fazer a curadoria dos metadados da fonte de dados disponíveis para o agente.

As preferências da empresa permitem fornecer regras, instruções ou comportamentos padrão para ajudar o Tableau Agent a responder a perguntas específicas do negócio sobre as fontes de dados (como “os produtos estão em estoque quando quantity\_on\_hand é positivo” ou “definir o ano padrão como ano fiscal”).As preferências da empresa explicam como uma empresa usa dados.

As preferências da empresa se aplicam no nível da pasta de trabalho.Quando você carregar as preferências da empresa em uma pasta de trabalho, o Tableau Agent fará referência ao documento de preferências da empresa para qualquer painel associado a essa pasta de trabalho.

**Observação**: a partir da versão 2026.3.1, você pode carregar, visualizar erros e editar preferências da empresa no nível da pasta de trabalho diretamente na pasta de trabalho.

#### Níveis de preferência da empresa

A partir da versão 2026.3, o Tableau Agent em Painéis pode se integrar ao Tableau Knowledge para ingerir preferências globais da empresa.O Tableau Knowledge é uma solução corporativa de gerenciamento de conhecimento que ajuda agentes de inteligência artificial a entender os dados e o contexto de negócios da sua organização, conectando o conteúdo do Tableau Cloud e o conhecimento de negócios em gráficos de conhecimento em tempo real.Para obter mais informações, consulte [Sobre o Tableau Knowledge](https://help.tableau.com/current/online/pt-br/tableau_knowledge_about.htm).

**Observação**: para permitir que o Tableau Agent em Painéis ingira preferências globais da empresa definidas no Tableau Knowledge, o Tableau Knowledge deve estar ativado nas configurações do site.O Tableau Knowledge está disponível apenas no Tableau Cloud.Para obter mais informações, consulte [Ativar inteligência artificial no seu site do Tableau Cloud](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm).

As preferências da empresa podem ser aplicadas no nível global (via Tableau Knowledge) ou no nível da pasta de trabalho:

**Preferências globais da empresa** (Tableau Knowledge):

- Criado e gerenciado diretamente no Tableau Knowledge para ser aplicado em todo um gráfico de conhecimento.
- O Tableau Agent usa as preferências globais da empresa ao processar e responder a solicitações de usuários se a pasta de trabalho estiver incluída como um nó no gráfico de conhecimento e esse gráfico for o gráfico padrão.
    
    As preferências globais definidas no Tableau Knowledge são usadas pelo Tableau Agent durante o roteamento e a execução de consultas, mas não são exibidas ao recuperar ou visualizar a lista de preferências da empresa no nível da pasta de trabalho no Tableau.

**Preferências da empresa no nível da pasta de trabalho**:

- Carregado diretamente em uma pasta de trabalho específica a partir do Tableau Agent em Configurações de painéis.
- O Tableau Agent usa essas preferências ao responder a consultas nos painéis dessa pasta de trabalho.
- As preferências da empresa da pasta de trabalho são visíveis e acessíveis ao solicitar ou gerenciar a lista de preferências nas configurações da pasta de trabalho.
- Quando você carregar as preferências da empresa em uma pasta de trabalho, o Tableau Agent fará referência ao documento de preferências da empresa para qualquer painel associado a essa pasta de trabalho.
- Se o seu site usa o Tableau Knowledge, o Tableau Knowledge ingere automaticamente as preferências da empresa no nível da pasta de trabalho quando a pasta de trabalho é publicada e as inclui no nó da pasta de trabalho se ela estiver incluída no gráfico de conhecimento.

#### Requisitos do arquivo de preferências da empresa

**Observação**: para carregar um arquivo de preferências da empresa, você deve ter permissões de acesso à IA na pasta de trabalho e permissões de gravação/edição na pasta de trabalho subjacente ou fonte de dados publicada (PDS).

Ao criar um arquivo de preferências da empresa, certifique-se de que ele atenda aos seguintes requisitos:

- **Formatos de arquivo**: os tipos de arquivo compatíveis são arquivos de texto (.txt) e arquivos Markdown (.md).
    
    **Observação**: os uploads de documentos globais do Tableau Knowledge também aceitam arquivos .pdf, .docx e .csv.
- **Estrutura**: inicie cada item de preferência em uma nova linha começando com #.O Tableau Agent lê este item de linha como o cabeçalho.Todo o texto após o cabeçalho até o próximo # é tratado como parte dessa preferência e conta como uma preferência.
- **Limite de itens**: aceita até 50 preferências (ou até 8.000 caracteres).
    
    **Observação**: o limite de 8.000 caracteres começa a partir do primeiro cabeçalho de preferência válido e inclui espaços em branco (front matter excluído).Se um arquivo exceder 8.000 caracteres, as preferências serão carregadas em ordem até esse limite.Além disso, o tamanho total do arquivo (incluindo o front matter) não pode exceder 500 K.
- **Cabeçalho de metadados** (opcional): é possível incluir um bloco front matter YAML entre três hifens (---) no início do arquivo para descrever o uso.Esse bloco é salvo como parte do arquivo, mas ignorado pelo Tableau Agent.

Para ajudar a criar um arquivo de preferências da empresa, é possível baixar um arquivo de exemplo e usá-lo como modelo, substituindo o conteúdo sugerido pelo seu próprio conteúdo.

![Exemplo de arquivo Markdown mostrando uma amostra das preferências da empresa usadas pelo Tableau Agent em Perguntas e respostas sobre painéis.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_business_preferences_sample.png)

#### Dicas para criar as preferências da empresa

Siga estas diretrizes ao criar o documento de preferências da empresa:

- **Mantenha a brevidade**: escreva instruções concisas e simples para evitar confundir o agente.
- **Inclua conhecimento específico do negócio**: defina regras específicas do domínio, terminologia exclusiva ou métricas personalizadas (por exemplo, “ano padrão para ano fiscal”).
- **Seja explícito e específico**: descreva com clareza a lógica exclusiva do domínio.Faça referência a nomes de campos exatos e especifique como os cálculos se aplicam para que o Tableau Agent não precise adivinhar seu esquema ou modelo semântico.
- **Evitar conflitos**: criar preferências da empresa no nível da pasta de trabalho que entrem em conflito com as preferências globais da empresa definidas no Tableau Knowledge pode confundir o agente.
- **Evite ambiguidade**: elimine regras duplicadas ou sobrepostas.Torne cada item de linha distinto para que o Tableau Agent possa aplicá-los de forma consistente.
- **Divida instruções complexas**: divida a lógica complexa ou de várias etapas em preferências individuais com marcadores para melhorar a precisão da resposta

Para obter mais dicas e práticas recomendadas, consulte “Criar preferências comercias” em [Práticas recomendadas do Tableau Agent](https://help.tableau.com/current/online/pt-br/web_author_einstein_best_practice.htm#create-business-preferences).

#### Considerações e limitações

- Publique a pasta de trabalho para salvar o documento de preferência da empresa carregado como parte das suas configurações.Se o nó da pasta de trabalho também existir no Tableau Knowledge, as preferências da empresa no nível da pasta de trabalho também serão atualizadas lá.Os arquivos carregados não são salvos ao fechar um rascunho.
- Se você publicar uma nova atualização no Tableau Cloud a partir do Tableau Desktop, o arquivo de preferências da empresa será removido.Baixe primeiro o arquivo de preferências da empresa antes de publicar qualquer atualização e, em seguida, carregue-o novamente.
- Desfazer e refazer não têm suporte no momento.Se você carregar o arquivo errado, não poderá usar Desfazer para reverter ao estado anterior.É necessário cancelar a sessão de edição e reabri-la para carregar um arquivo diferente.
- Atualmente, os documentos de preferências da empresa se aplicam apenas ao recurso Perguntas e respostas sobre painéis.

#### Carregar ou gerenciar as preferências da empresa

1. Em um painel, no modo de criação, clique no ícone do Tableau Agent ![Ícone do Tableau Agent.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_desktop_agent_icon.png) para abrir o Tableau Agent.Se essa for a primeira vez que o painel é aberto, clique em Entendi.
2. Na parte inferior do painel do Tableau Agent, clique em Definir configurações.
3. Em Perguntas e respostas sobre painéis, verifique se a configuração Mostrar neste painel está ativada.
    
    ![Painel Configurar configurações do Tableau Agent exibindo as opções de configuração de Perguntas e respostas sobre painéis para Preferências da empresa.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_business_preferences_config_264.1.png)
4. Em Configurar preferências da empresa, clique em Editar.
5. Na caixa de diálogo Preferências da empresa da pasta de trabalho, siga um destes procedimentos:
    
    - **Baixe um exemplo**: clique na seta suspensa ao lado de Carregar arquivo e selecione Baixar um exemplo para obter um modelo que mostre como estruturar seu arquivo de preferências.
    - **Carregue um arquivo**: selecione Carregar arquivo, selecione o arquivo .txt ou .md e clique em Abrir.
    - **Baixe o arquivo**: clique na seta suspensa ao lado de Carregar arquivo e selecione Baixar arquivo.
    - **Substitua um arquivo existente**: clique em Carregar arquivo para substituir o arquivo existente.
    - **Remova as preferências da empresa**: clique no ícone de exclusão para excluir o arquivo de preferências carregado.
        
        ![Caixa de diálogo de preferências da empresa da pasta de trabalho mostrando preferências da empresa carregadas com erros.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_business_preferences_config_errors_264.1.png)
6. Publique o painel para salvar o arquivo carregado na pasta de trabalho.

### Definir as configurações de informações

Para modificar as configurações padrão do Dashboard Insights, clique em Definir configurações na parte inferior do painel para abrir o painel Configurar.

**Planilhas**

A área Visualizações incluídas lista todas as planilhas do painel.Desmarque a caixa de seleção para todas as visualizações que você não deseja que o recurso Dashboard Insights considere.

![O painel de configurações do Dashboard Agent do Tableau Agent mostra a seção de visualizações incluídas.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_narratives_config_included_visualizations.png)

**Tipos de informações**

O Tableau Agent oferece suporte a vários tipos de informações.Se o Tableau Pulse estiver habilitado no site do Tableau Cloud, tipos de informações adicionais estarão disponíveis.Nem todos os tipos de informações serão avaliados para todas as visualizações.Por exemplo, comparações de tempo não estarão disponíveis, a menos que haja uma dimensão de data contínua presente.

A área Tipos de informações lista o que o Tableau Agent de análise descritiva procura em cada visualização. Se você não quiser que uma informação específica seja incluída na saída, desmarque a caixa de seleção desse tipo de informação.Desmarcar uma caixa de seleção impede que esse tipo de informação seja avaliado para todo o painel.Não é possível configurar tipos de informações para uma visualização específica.

![O painel de configuração das narrativas do painel do Tableau Agent mostra os tipos de informações incluídos.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_narratives_config_included_insights.png)

Para obter mais detalhes sobre a função de cada tipo de insight, clique no ícone de informações na interface ou consulte “Dashboard Insights” em [Tableau Agent em painéis](https://help.tableau.com/current/pro/desktop/pt-br/dashboard_narratives_overview.htm).

### Testar sua saída

Como criador do painel, você pode usar o Tableau Agent em painéis enquanto estiver no ambiente de criação.Isso pode ser útil para verificar se um painel apresenta a análise esperada e tem uma história com dados clara.

Também é importante testar a saída se você planeja ativar esse recurso para seus consumidores, a fim de garantir que tudo esteja como deveria estar.

## Dicas para obter os melhores resultados

- Use a lista de verificação das [práticas recomendadas do Tableau Agent](https://help.tableau.com/current/online/pt-br/web_author_einstein_best_practice.htm) para garantir que sua fonte de dados, as pastas de trabalho e o painel estejam otimizados para o Tableau Agent.
- Carregue as preferências da empresa para melhorar a qualidade das respostas para Perguntas e respostas sobre painéis.
- Evite nomes de campo duplicados.Nomes de campo duplicados ou muito semelhantes podem confundir o Tableau Agent, e ele não saberá qual campo consultar.Certifique-se de que os nomes de campo sejam exclusivos, distintos e descritivos.
- Evite painéis excessivamente complexos.Um design de grade simples é o melhor.Por exemplo, se houver muitos objetos flutuantes sobrepostos, talvez o Tableau Agent não consiga entender com eficiência o layout do painel.
- Dê um título a todas as visualizações.O Tableau Agent fará o possível para interpretar o que vê, mas é melhor ser explícito.
- Datas relativas: o Tableau Agent lida com intervalos de datas específicos de forma mais confiável do que termos de datas relativas (como “último trimestre” ou “este ano”).Por exemplo, ao fazer uma pergunta, use “Mostrar vendas de 1º de abril de 2026 a 30 de junho de 2026” ou “Filtrar para Q2 2026”.
- Gráficos criados com manipulações dos dados subjacentes podem enviar informações enganosas aos LLM.Para reduzir o impacto nos consumidores do painel, considere não incluir gráficos criados com modificações específicas do gráfico nos dados.
    - Por exemplo, os gráficos em cascata são criado com um tipo de marca de Gantt com uma medida negativa para tornar a barra com o comprimento correto.O LLM recebe a medida negativa e, portanto, interpretará de forma errada a direção da marca.

## Seja o humano no comando

Assim como acontece com toda IA, é importante revisar os resultados obtidos ao usar o Tableau Agent.O Tableau Agent faz o possível para entender seus dados, mas nem sempre acerta.Ao revisar as informações, sempre verifique a precisão dos resultados.Lembre-se de que você conhece melhor os seus dados.

Se o Tableau Agent errar algo, tente obter informações novamente.Você também pode fornecer feedback a qualquer momento sobre os resultados usando os botões de polegar para cima ou de polegar para baixo que aparecem com cada resposta do Tableau Agent.

![Tableau Agent mostrando um ícone clicável de polegar para cima e de polegar para baixo para permitir que você forneça feedback sobre a resposta do agente.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_feedback_264.1.png)

### Solucionar problemas com os resultados do Tableau Agent

Às vezes, quando o Tableau Agent erra, fornecer feedback pode não ser suficiente.Se precisar de ajuda para investigar o que deu errado, a partir da versão 2026.3.1, o Tableau Agent facilita a coleta de todos os detalhes técnicos necessários para trabalhar com seu administrador ou com um agente do Suporte do Tableau para solucionar o problema.

1. Na parte inferior da resposta em que deseja solucionar problemas, clique no ícone Copiar detalhes![Ícone Copiar detalhes do Tableau Agent em painéis para copiar a ID de rastreamento de uma resposta de conversa.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_copy_details_troubleshooting_icon.png) para abrir o popover Copiar detalhes.
2. Clique em Copiar detalhes.Isso copia a ID de rastreamento da sessão.A ID de rastreamento pode ajudar o Tableau a solucionar o problema.
    
    **Observação**: não há mensagem de feedback mostrando que você copiou o ID de rastreamento, mas ele estará lá ao colá-lo em seu documento.
    
    ![Popover Copiar detalhes do Tableau Agent em painéis para permitir que você copie o ID de rastreamento de uma conversa.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_copy_details_troubleshooting_popover.png)
3. Cole a ID de rastreamento em seu documento.

## Limitações do Tableau Agent em painéis

O Tableau Agent em painéis tem as seguintes limitações:

- **Medidas entre níveis**: não é possível comparar medidas em diferentes níveis de detalhe (por exemplo, comparando os valores de empréstimos locais diretamente com uma média global).
- **Uso de parâmetros**: a passagem de valores de parâmetro para consultas não é aceita no momento.
- **Formatos de ano fiscal**: não detecta automaticamente datas fiscais definidas por meio de propriedades de data padrão.
    - _Solução alternativa_: crie um campo calculado usando um deslocamento de data e, em seguida, oculte o campo original ou adicione uma descrição detalhada (por exemplo, “_Campo de data do calendário fiscal para reconhecimento de receita_”).
- **Filtragem de nome**: consultas específicas como “clientes com o sobrenome \[X\]” falharão.
    - _Solução alternativa_: faça uma consulta usando “começando com...” ou separe os nomes completos em campos distintos Nome do cliente e Sobrenome do cliente.
- **Conexões virtuais**: atualmente, o Tableau Agent não entende nomes de campos quando uma fonte de dados usa uma conexão virtual.Em vez disso, o fieldNames é retornado como um LUID, fazendo com que o Tableau Agent selecione os campos errados.
- **Filtros de usuário**: embora o Tableau Agent respeite os filtros de usuário aplicados na fonte de dados, se os filtros de usuário forem aplicados no nível da pasta de trabalho ou da exibição, para manter a segurança em nível de linha e a governança, o Tableau Agent em painéis não responderá a nenhuma pergunta.
- **Personalização (“Meus dados”)**: o Tableau Agent não tem conceito da identidade de usuário atual.Perguntar “Quais são minhas vendas?” não funciona.
    
    - _Solução alternativa_: indique explicitamente o usuário (por exemplo, “Quais são as vendas para o vendedor = John Doe?”).
- **Preferências da empresa**: as preferências da empresa não são compatíveis com o painel Definições de configuração no Tableau Desktop.Se publicar uma pasta de trabalho usando o Desktop e a pasta de trabalho publicada existente no Tableau Cloud tiver preferências da empresa, a versão recém-publicada do Desktop substituirá e removerá as preferências da empresa existentes.
    
    - _Solução alternativa_: use a edição na Web ou, antes de publicar no Tableau Cloud, baixe as preferências da empresa e carregue-as novamente.
- **Tableau Desktop**: o Tableau Agent em Painéis não está disponível quando conectado ao Tableau Server.Você pode definir as configurações do Tableau Agent em Painéis quando conectado a um site do Tableau Cloud com o Tableau Cloud+, Tableau+ ou a um site de avaliação do Tableau Cloud com o Tableau Agent em Painéis ativado.Os recursos do Tableau Agent em Painéis para obter uma visão geral, informações ou fazer perguntas usando Perguntas e respostas sobre painéis não são compatíveis.