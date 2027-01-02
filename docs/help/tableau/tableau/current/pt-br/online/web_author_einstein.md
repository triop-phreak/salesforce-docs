---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 799ebbdcb1827fd61dfe36d0888e49500d025bb78073d57e3758906510d4e743
title: Explore seus dados com o Tableau Agent
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/web_author_einstein.md
canonical_url: https://help.tableau.com/current/online/pt-br/web_author_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 86c99b3834b23c85a127008e1b8cd0b5e39f150f2b234132b6f9b815c63dc12c
description: Explore your data with the generative AI Tableau Agent.
products:
  - Data Cloud
---
[Pular para o conteúdo principal](#main-content)

# Explore seus dados com o Tableau Agent

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

O Tableau Agent é um recurso generativo de IA que ajuda você a explorar seus dados, criar visualizações e descobrir insights com a ajuda de um assistente de conversação.Conecte-se a uma pasta de trabalho ou fonte de dados e use linguagem natural para realizar análises visuais.Use o Tableau Agent e a UI do Tableau juntos para obter informações com mais rapidez.Com o Tableau Agent, olhar para uma tela em branco se torna coisa do passado.

Na experiência de criação do Tableau, você pode abrir o painel de conversa do Tableau Agent em uma planilha.O Tableau Agent pode ajudar nas seguintes tarefas:

- **Iniciar sua análise**: o Tableau Agent pode sugerir questões analíticas com base em seus dados
- **Criar uma visualização**: “Quantos filmes de ação cada diretor?”
- **Escolher o melhor tipo de gráfico para uma análise**: “Mostre-me a distribuição das notas dos alunos”
- **Realizar análise de série temporal**: “Qual mês teve o maior crescimento em número de doadores em relação ao mês anterior?”
- **Criar campos calculados**: “Crie um campo que calcule a diferença entre as datas de abertura e encerramento do caso e arredonde para semanas”
- **Explicar os cálculos**: “Explicar o cálculo de ‘Dias para envio real’”
- **Filtrar e classificar dados**: “Olhe apenas para Água Salgada e me mostre os peixes com as menores opções de aquário”

O Tableau Agent cria visualizações com base em seus dados, assim como Mostre-me no Tableau.Os tipos de gráfico que o Tableau Agent pode suportar atualmente incluem:

- Texto
- Mapa de calor
- Barra
- Barra empilhada
- Linha
- Linha dupla
- Área
- Gantt
- Gráfico de caixa
- Gráficos de dispersão
- Histograma
- Mapa de símbolos
- Mapa preenchido
- Mapa de árvore
- Pizza
- Bala
- Bolha

Para obter mais informações sobre os tipos de gráfico do Tableau, consulte [Escolher o tipo de gráfico certo para sua história com dados](https://help.tableau.com/current/pro/desktop/pt-br/what_chart_example.htm).

**Observação**: para usar esse recurso, você precisa entrar em um site do Tableau Cloud que tenha o Tableau+ e a IA no Tableau precisa estar ativada nas configurações do seu site.Se você não tem o Tableau+, mas deseja experimentar os recursos do Tableau Agent, pode se inscrever em uma avaliação gratuita do Tableau Cloud, que agora inclui os recursos do Tableau Agent.Para iniciar sua avaliação, preencha este [formulário](https://www.tableau.com/pt-br/products/trial) ou entre em contato com seu executivo de conta.Para obter informações sobre a avaliação gratuita ou como configurar a IA no Tableau, consulte [Ativar a IA no Tableau para seu site](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm).  
  
A partir da versão 2025.3, você também pode usar o Tableau Agent se estiver conectado a um site do Tableau Server com a IA no Tableau ativada.Para obter mais informações, consulte [Ativar a IA no seu site do Tableau Server](https://help.tableau.com/current/server/pt-br/sites_gai_server.htm).  

## Tableau Agent e Confiança

O Tableau Agent no Tableau Cloud foi desenvolvido com base na [Camada de confiança do Einstein](https://help.tableau.com/current/tableau/pt-br/tableau_gai_einstein_trust_layer.htm) e herda todos os seus recursos de segurança governança e confiança.À medida que você interage com o Tableau Agent, nem seus dados nem suas conversas enviadas para o Modelo de linguagem grande (LLM) são salvos no LLM, e nenhum dado do cliente é usado para treinar o modelo.

O Tableau Agent funciona apenas com as fontes de dados às quais sua pasta de trabalho está conectada.Ele não tem conhecimento de outra fonte de dados do Tableau, portanto não pode sugerir conteúdo relevante, responder perguntas sobre linhagem de dados ou responder perguntas de conhecimento geral.As políticas definidas pelo usuário para segurança em nível de linha e coluna são respeitadas.Os dados aos quais um usuário tem acesso ao usar o Tableau Agent estão em conformidade com quaisquer políticas de segurança em nível de linha ou coluna que você tenha em vigor.

Quando você abre o Tableau Agent pela primeira vez, ele indexa seus dados para entender o contexto.Isso ajuda o Tableau Agent a retornar resultados relevantes com base nas suas perguntas e na sua fonte de dados.As informações que ele indexa incluem metadados de campo, como legendas de campo, descrições de campo de comentários (primeiros 150 caracteres) no Tableau Desktop ou do Tableau Catalog, funções de dados e tipos de dados.Ele também exibe amostras de até 1.000 valores de campo exclusivos se o tipo de dados for cadeia de caracteres (texto).

O Tableau Agent usa a legenda de campo ou o alias, não o nome de campo original.Por exemplo, se você renomear "Host" para "Proprietário", o Tableau Agent reconhecerá "Proprietário", mas poderá não reconhecer "Host".Da mesma forma, se você [criar um alias](https://help.tableau.com/current/pro/desktop/pt-br/datafields_fieldproperties_aliases_ex1editing.htm) como "Breakout"' para "SessionType1", ele reconhecerá "Breakout", mas não "SessionType".O Tableau Agent pode indexar descrições de campos incluídos como comentários.Para obter detalhes sobre como adicionar comentários, consulte [Adicionar comentários padrão para campos específicos](https://help.tableau.com/current/pro/desktop/pt-br/datafields_fieldproperties.htm?#add-default-comments-for-specific-fields).

A Camada de confiança do Einstein pode ser usada para mascarar Informações de Identificação Pessoal (PII) antes que elas sejam enviadas ao LLM usando o mascaramento de dados baseado em padrões.Usando técnicas de aprendizado de máquina e correspondência de padrões, as PII em prompts são substituídas por tokens genéricos e então desmascaradas com valores originais na resposta.Para obter mais informações sobre como configurar o mascaramento de dados, consulte [Selecionar dados a serem mascarados](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) ou [Mascaramento de dados de modelo de linguagem de grande porte](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5) na Ajuda do Salesforce.

Para obter uma camada adicional de proteção, a Einstein Trust Layer garante que, depois que o prompt e a resposta forem processados pelo LLM, o LLM esqueça tanto o prompt quanto a resposta.

Se você estiver usando o Tableau Agent no Tableau Server (versão 2025.3 e posterior), ele não usará a camada de confiança do Einstein.Em vez disso, você se conecta diretamente ao provedor do modelo de linguagem grande.Para obter mais informações, consulte [IA no Tableau e confiança](https://help.tableau.com/current/tableau/pt-br/tableau_gai_einstein_trust.htm).

## Considerações sobre cobrança do Tableau Agent

**Observação**: a partir de outubro de 2025, a IA no Tableau não consome mais créditos de solicitação do Einstein para uso de IA.Outros serviços, como Data 360, ainda podem consumir outros tipos de créditos.Os créditos do Data 360 incluem créditos de serviço de dados e Flex.O tipo e o número de créditos consumidos variam de acordo com o modelo de crédito escolhido para sua organização do Salesforce.Para obter mais informações, consulte [Perguntas frequentes sobre solicitação do Einstein e atualizações de cartões de taxa de crédito Flex](https://help.salesforce.com/s/articleView?id=005197697&type=1) e [Considerações de cobrança para auditoria e feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) na Central de Ajuda do Salesforce.

Quando você usar recursos de IA generativa quando conectado ao Tableau Cloud, ele poderá consumir créditos de Data 360 se você estiver usando o recurso de coleta e armazenamento de dados do Einstein (também conhecido como trilha de auditoria) como parte de sua configuração de IA no Tableau.Para obter mais informações, consulte [Uso da IA no Tableau](https://help.tableau.com/current/tableau/pt-br/tableau_gai_usage.htm).

Você pode visualizar o consumo de crédito na sua organização do Salesforce usando painéis pré-criados e a Carteira Digital, ou conectar-se aos dados do Data 360 do Tableau e criar visualizações usando os dados das tabelas da Carteira Digital. Para obter mais informações, consulte [Exibir consumo de crédito](https://help.tableau.com/current/tableau/pt-br/tableau_gai_usage_view.htm).

## Introdução ao Tableau Agent

**Observação**: o Tableau Agent não é compatível caso você use um Salesforce Government Cloud Org.

O Tableau Agent está disponível por meio de um painel de conversação no ambiente de criação na Web quando a IA no Tableau está ativada para o seu site.No Tableau Cloud, você pode optar por ativá-lo para um único grupo de usuários ou para todos os usuários do seu site.Para obter mais informações, consulte [Ativar a IA no Tableau](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

Use o Tableau Agent no:

- Tableau Cloud (requer Tableau+)
- Tableau Server (versão 2025.3 ou posteriores)
- Tableau Desktop (versão 2025.1 e posterior) quando conectado a um site do Tableau Cloud ou Tableau Server com a IA no Tableau ativada para criação na Web

No Tableau Cloud, Você também deve ter a função de site de Creator ou Explorer para usar esse recurso.

O Tableau Agent agora também está disponível para painéis.Esse recurso permite que ao Tableau Agent:

- Analisar seus painéis e fornecer rapidamente um resumo para informar aos usuários do painel sobre o que o painel trata
- Criar informações com base nos gráficos do painel
- Permitir que você se aprofunde em seus dados fazendo perguntas usando linguagem natural
    
    Para obter mais informações, consulte [Tableau Agent em painéis](https://help.tableau.com/current/pro/pt-br/dashboard_narratives_overview.htm).

A partir da versão 2025.1, o Tableau Agent oferece suporte ao inglês (en\_US) e a um subconjunto de outros idiomas.Se o seu site do Cloud, site do Server ou aplicativo Tableau Desktop estiver configurado para um idioma não compatível, as respostas do Tableau Agent serão em inglês (en\_US).Para obter mais informações sobre os idiomas suportados, consulte [Idiomas e localidades compatíveis com a IA no Tableau](https://help.tableau.com/current/tableau/pt-br/tableau_gai_einstein_trust.htm#supported_language).

Comece criando uma nova pasta de trabalho ou abrindo uma existente.Para novas pastas de trabalho, você começa conectando-se aos seus dados.Para obter melhores resultados, recomendamos usar o Tableau Agent com extrações.No entanto, você também pode usar o Tableau Agent com conexões de banco de dados em tempo real e arquivos carregados com os seguintes tipos de arquivo:

- .hyper
- .csv
- .txt
- .xlsx

Tableau Agent não é compatível com cubos.Além disso, se você estiver usando a combinação de dados, o Tableau Agent só poderá ser usado com a fonte de dados primária.

### Inicie o Tableau Agent

Para abrir o painel de conversa do Tableau Agent, faça o seguinte:

1. Selecione o ícone do Tableau Agent na barra de ferramentas ao lado de Mostre-me.
    
    ![Uma planilha do Tableau em branco com o botão Tableau Agent destacado](/tableau/current/pt-br/online/pt-br/Img/tab_gai_einstein_icon_webauth.png)
2. Quando o painel abrir, selecione Entendi para reconhecer a isenção de responsabilidade e começar.
    
    ![Uma planilha em branco com o painel de conversa do Tableau Agent aberto mostrando um texto de isenção de responsabilidade e um botão Entendi](/tableau/current/pt-br/online/pt-br/Img/tab_gai_einstein_gotit.png)

### Criar e alterar uma visualização

O Tableau Agent não é um chatbot‌ aberto.Ele só pode funcionar dentro do seu conjunto de dados e executar um conjunto específico de ações relacionadas à análise e criação de visualizações.Para entender seus dados, o Tableau Agent começa indexando o conjunto de dados ao qual você está conectado.Se você estiver conectado a mais de um conjunto de dados, funcionará com o conjunto de dados selecionado mostrado no painel Dados.O Tableau Agent só funciona com a fonte de dados primária em uma combinação de dados.

**Observação**: se você alternar para uma fonte de dados diferente enquanto o Tableau Agent estiver processando sua solicitação, isso poderá causar um erro.Aguarde até que o Tableau Agent responda antes de alterar as fontes de dados; então faça uma nova solicitação usando essa fonte de dados.

A indexação verifica os nomes dos campos, os tipos de dados (como campos de datas, texto ou números) e 1.000 valores de campo exclusivos de amostra para ter uma ideia do tipo de dados contidos nesse campo.A reindexação ocorre periodicamente quando uma alteração é feita, como renomear um campo ou criar um novo campo calculado.

Após a indexação ser concluída, o Tableau Agent fornece algumas perguntas sugeridas que você pode fazer sobre seus dados para ajudar você a começar, ou digite suas próprias perguntas na caixa de texto usando linguagem natural para descrever o que você deseja.

![Uma planilha que mostra uma visualização criada pelo Tableau Agent.O painel de conversa está aberto e mostra as perguntas destacadas.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_einstein_web_auth_questions.png)

Depois que o Tableau Agent criar a visualização, você poderá interagir com ela e modificá-la, como se um analista criasse e compartilhasse uma visualização com você.Faça mais perguntas com o Tableau Agent para iterar e explorar mais seus dados, use Sugestões para obter mais ideias sobre perguntas que você pode fazer ou assuma o controle e continue sua análise por conta própria diretamente na interface do Tableau.

Se a visualização que Tableau Agent criou não for o que você espera, você pode fornecer informações adicionais digitando o que deseja na caixa de texto ou tentar selecionar Tentar novamente com Tableau Agent![Botão com uma seta curva para regenerar perguntas sugeridas](/tableau/current/pt-br/online/pt-br/Img/tab_gai_einstein_retry_button.png), e o Tableau Agent consultará o LLM novamente e fornecerá uma nova resposta à sua solicitação.

### Use as sugestões para iniciar sua análise

Não importa se você está diante de uma tela em branco ou se está mais aprofundado em sua análise, o Tableau Agent pode ajudar sugerindo perguntas que você pode fazer para se aprofundar em seus dados.Antes de começar, selecione o botão Sugestões, e o Tableau Agent criará três perguntas que você pode fazer com base na sua fonte de dados.Para ver mais perguntas, selecione Tentar novamente com Tableau Agent![Botão com uma seta curva para regenerar perguntas sugeridas](/tableau/current/pt-br/online/pt-br/Img/tab_gai_einstein_retry_button.png).

Selecione uma pergunta e o Tableau Agent cria a visualização correspondente para você.

![Uma tela em branco com o painel do Tableau Agent aberto exibindo o botão Sugestões.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_blank_slate.png)

Use as sugestões para se aprofundar em sua análise enquanto interage com as visualizações criadas pelo Tableau Agent.

Além disso, a partir da versão 2025.1, quando você usa o Tableau Agent para criar ou modificar um cálculo e aceitá-lo, o Tableau Agent oferece sugestões sobre como você pode usar o cálculo em sua análise.

Na parte inferior da resposta de confirmação do Tableau Agent, selecione o botão Sugestões, e o Tableau Agent sugerirá algumas ações que você pode tomar para descobrir mais insights sobre seus dados.Quando você faz isso, o botão Sugestões é convertido em um botão Recriar para que você possa voltar e recriar a visualização anterior, se necessário.

Basta selecionar uma opção para aplicar a ação sugerida à sua visualização. Se você não gostar dessas sugestões, basta selecionar Tentar novamente com Tableau Agent![Botão com uma seta curva para regenerar perguntas sugeridas](/tableau/current/pt-br/online/pt-br/Img/tab_gai_einstein_retry_button.png) para ver mais opções.

![Uma visualização com o painel do Tableau Agent aberto, mostrando sugestões para as próximas etapas da análise.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_viz_suggestions.png)

### Criar cálculos

Criar cálculos no Tableau às vezes pode ser complicado.Se você for novo no Tableau, talvez não saiba a sintaxe correta a ser usada ou como formatar corretamente seu cálculo.O Tableau Agent pode fazer o trabalho pesado para você, mantendo você no fluxo de sua análise.

Basta pedir ao Tableau Agent para ajudar você a criar um cálculo usando linguagem natural para descrever o que você deseja fazer. O Tableau Agent faz o seguinte:

- Abre o Editor de Cálculo
- Adiciona a sintaxe sugerida
- Nomeia o cálculo
- Fornece uma explicação do cálculo no painel do Tableau Agent para ajudar você a avaliá-lo quanto à precisão e desenvolver proficiência

Revise o cálculo, edite-o se necessário e aceite-o.O Tableau Agent adiciona o novo campo calculado ao painel Dados e ele está pronto para uso em sua análise.

Existem duas maneiras de pedir ajuda com cálculos:

1. **No painel de conversa**: peça ao Tableau Agent para criar cálculos para você como parte do fluxo da sua conversa.Basta descrever seu cálculo usando linguagem natural e Tableau Agent fará o resto.
    
    ![Uma planilha com um gráfico de barras e a caixa de diálogo do editor de cálculo é aberta, mostrando um cálculo criado pelo Tableau Agent.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_einstein_calc.png)
2. **No Editor de Cálculo**: abra o Editor de Cálculo e selecione o ícone Tableau Agent![Ícone do Tableau Agent](/tableau/current/pt-br/online/pt-br/Img/tab_gai_desktop_agent_icon.png).Isso abre o painel de conversa, se ainda não estiver aberto.Se o painel de conversa estiver aberto, basta digitar a descrição do cálculo na caixa de texto e o Tableau Agent adicionará a sintaxe sugerida diretamente no Editor de cálculo aberto.
    
    ![A caixa de diálogo Editor de cálculo com o ícone do Einstein destacado](/tableau/current/pt-br/online/pt-br/Img/tab_gai_einstein_calc_editor.png)

#### Dicas para criar cálculos

Para obter os melhores resultados ao pedir ajuda ao Tableau Agent para criar um cálculo, seja específico.Quando seu objetivo é fazer com que o Tableau Agent escreva um cálculo para você, use essa linguagem específica.Por exemplo, “Criar um cálculo…”, “Escrever um cálculo…”, “Criar um campo calculado…” ou simplesmente “Calcular…”

Também é importante evitar ser muito genérico.Por exemplo, em vez de dizer “Identifique meus produtos mais lucrativos”, tente “Calcular a taxa de lucro por nome do produto”.

Isso ajuda o Tableau Agent a entender sua intenção (criar um cálculo) e também o que você entende pelos campos que deseja calcular.

#### Descrições do cálculo

Compreender o que um cálculo faz é tão importante quanto criar o cálculo em si.O Tableau Agent pode ajudar você com isso.

Quer seja um cálculo que o Tableau Agent criou para você ou um que exista como parte do seu conjunto de dados, você pode pedir ao Tableau Agent para explicar o cálculo.Por exemplo, “Explique o cálculo dos dias úteis entre o pedido e o envio”.

Isso não só pode ajudá-lo a verificar se o cálculo faz o que você precisa, mas também pode ajudá-lo a desenvolver proficiência no uso de campos calculados em sua análise do Tableau.

![Painel de conversa do copiloto do Tableau Agent mostrando a descrição do cálculo.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_einstein_calc_description_extended.png)

#### Editar cálculos

Você pode editar qualquer cálculo que o Tableau Agent criou para você a qualquer momento.Você pode editar o cálculo manualmente ou pedir ajuda do Tableau Agent.

Para editar um cálculo, faça o seguinte:

1. No painel de conversa, encontre o cálculo que deseja editar.
2. Clique em Editar.
3. Faça suas alterações manualmente no Editor de Cálculo e clique em OK ou descreva as alterações que deseja fazer no painel de conversa do Tableau Agent e deixe que o Tableau Agent faça as alterações para você.
    
    ![Uma visualização mostrando um gráfico de barras com o editor de cálculo e o painel de conversação do Tableau Agent abertos.No painel de conversa, o botão Editar está destacado.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_einstein_calc_edit.png)

Para solicitar que o Tableau Agent atualize um cálculo existente no painel Dados, abra o cálculo no Editor de cálculo primeiro.

1. Clique com o botão direito ou em Cmd+Clique (MacOS) no campo no painel Dados.
2. Selecione Editar…
3. Faça suas alterações manualmente no Editor de Cálculo e clique em OK ou descreva as alterações que deseja fazer no painel de conversa do Tableau Agent e deixe que o Tableau Agent faça as alterações para você.

#### Limitações de cálculo

Ao criar cálculos usando o Tableau Agent para Tableau, a seguinte funcionalidade ainda não é compatível:

- Ao criar um cálculo, o Tableau Agent ainda não pode fazer perguntas esclarecedoras.Talvez seja necessário ser específico ou iterar, como especificar “alterar o campo NOME para letras maiúsculas adequadas” se houver mais de um campo com a palavra “nome” em seu nome.
- Os cálculos disponíveis podem variar de acordo com o tipo de conexão.Por exemplo, certas funções de data, como [DATAPARSE](https://help.tableau.com/current/pro/desktop/pt-br/functions_functions_date.htm#dateparse) são aceitas apenas por extrações de dados e um subconjunto de conectores possíveis.
    
    Se sua solicitação envolver uma função que não é aceita pela sua conexão de dados ativa, o Tableau Agent poderá criar o cálculo para você, mas ele estará em um estado de erro.Para usar o cálculo, você precisará primeiro obter um extrato da sua fonte de dados.Em alguns casos, pode haver funções alternativas que você pode solicitar, como usar DATE em vez de DATEPARSE.Para obter mais informações sobre essas alternativas, consulte [documentação de funções](https://help.tableau.com/current/pro/desktop/pt-br/functions_all_categories.htm).
- O Tableau Agent não pode criar um cálculo e usá-lo automaticamente na visualização. Em vez disso, faça como um processo em duas etapas.Solicite o cálculo e adicione-o ao painel Dados, depois solicite a visualização e faça referência ao novo campo calculado pelo nome.

### Trabalhando com filtros

Você pode pedir ao Tableau Agent para filtrar sua visualização usando linguagem natural.Embora o Tableau Agent faça o possível para entender sua solicitação e retornar uma solução, às vezes ele pode precisar de sua ajuda para retornar a resposta que você está procurando.Por exemplo, se você tiver campos de alta cardinalidade, campos com muitos valores, o Tableau Agent pode pedir para você selecionar os valores desejados.

Em casos como este, você pode selecionar Adicionar filtro no painel do Tableau Agent, e o Tableau Agent abre a caixa de diálogo Filtro para você.Basta selecionar os valores desejados e selecionar OK para adicionar seu filtro à visualização.

![Uma tela de visualização com o painel do Tableau Agent descrevendo como adicionar um filtro e uma caixa de diálogo de filtro aberta.](/tableau/current/pt-br/online/pt-br/Img/tab_gai_einstein_filter.png)

### Histórico de conversação e recreação de visualização

Você interage com o Tableau Agent no painel de conversa.O painel é onde o Tableau Agent oferece sugestões de análise e mantém o histórico de conversas daquela sessão.Se você fizer uma nova pergunta, a própria visualização será atualizada, mas o painel de conversa manterá um histórico de todas as suas solicitações e das respostas do Tableau Agent.

Ele também tem elementos interativos, como Tentar novamente com Tableau Agent![Botão com uma seta curva para regenerar perguntas sugeridas](/tableau/current/pt-br/online/pt-br/Img/tab_gai_einstein_retry_button.png)para pedir ao Tableau Agent para consultar o LLM novamente com a mesma solicitação e criar outra versão da visualização ou Recriar![Botão Recriar](/tableau/current/pt-br/online/pt-br/Img/tab_gai_recreate_button.png) para voltar e retornar a uma visualização anterior sem consultar o LLM, mantendo o mesmos resultados.

Se você fechar e reabrir o painel de conversa enquanto ainda estiver na mesma sessão, seu histórico de conversa persistirá.Se você fechar sua pasta de trabalho, a conversa com o Tableau Agent será apagada.O histórico de conversas não é salvo e não aparece na próxima vez que você abrir a pasta de trabalho publicada ou salva.

O Tableau Agent é uma experiência por planilha.Não há conhecimento de outras planilhas em sua pasta de trabalho e as conversas não podem ser compartilhadas entre planilhas.Se você mudar para uma nova planilha, uma nova conversa será iniciada.

Se quiser que o Tableau Agent esqueça o contexto do que você fez até agora, inicie uma nova planilha para que não haja histórico no painel de conversa.

## Dicas para obter os melhores resultados do Tableau Agent

O Tableau Agent faz o possível para entender sua intenção e seus dados.Mas ainda está aprendendo.Use as dicas a seguir para ajudar o Tableau Agent a fazer o melhor e entregar ótimos resultados para você.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><th>Dica</th><th>Problema</th><th>O que fazer</th></tr><tr><td><b>Use dados limpos</b></td><td>Dados confusos são difíceis de analisar, e o Tableau Agent não saberá como limpar e preparar seus dados para você.</td><td><ul><li><p>Use <a href="https://help.tableau.com/current/pro/desktop/pt-br/datasource_recommended.htm" target="_blank">fontes de dados certificadas</a>.Quanto melhor for a qualidade dos dados, melhores resultados o Tableau Agent poderá retornar.</p></li><li><p>Limpe e prepare seus dados confusos antes da análise.</p></li><li><p>Certifique-se de que os nomes dos campos sejam descritivos e exclusivos.</p></li></ul></td></tr><tr><td><b>Oculte campos não utilizados</b></td><td>Campos com nomes semelhantes em seu conjunto de dados podem ser confusos para o Tableau Agent.</td><td>Oculte campos que você não precisa, e o Tableau Agent não usará esses campos ocultos.</td></tr><tr><td><b>Cuidado com sinônimos</b></td><td>O Tableau Agent faz um bom trabalho ao compreender sinônimos comuns.Por exemplo, saberia que “títulos” e “filmes” poderiam ser aplicados a um campo denominado “filmes”.No entanto, ele não conhece nenhuma terminologia ou siglas específicas da sua empresa que você possa usar.</td><td>Consulte os campos específicos de seu interesse para ajudar o Tableau Agent a ser mais preciso.</td></tr><tr><td><b>Seja explícito com sua intenção</b></td><td>O Tableau Agent faz o possível para inferir sua intenção, mas nem sempre acerta.</td><td>Se você sabe que deseja que o Tableau Agent gere uma visualização, use dicas em sua solicitação, como “mostre-me”, “crie uma visualização”, “construa um gráfico de barras”.Como alternativa, se desejar que o Tableau Agent crie um cálculo, tente iniciar sua solicitação com a frase “Criar um cálculo que...”</td></tr><tr><td><b>Especifique como avaliar os “principais”</b></td><td>Solicitações como “produtos principais”, “melhores vendedores”, “trimestre mais alto” podem ser ambíguas para o Tableau Agent, e ele pode não saber como avaliar o que é “principal”, “melhor” ou “mais alto”.</td><td>Indique como o “topo” deve ser medido e exibido.Por exemplo, experimente pedir ao Tableau Agent para mostrar os “10 principais produtos com base no lucro” ou “3 principais produtos com base no volume de vendas”.</td></tr><tr><td><b>Use uma terminologia específica em suas solicitações</b></td><td>O Tableau Agent pode verificar sua fonte de dados em busca de nomes de campos e dados nesses campos, mas não entende verdadeiramente os dados da mesma forma que um ser humano consegue.</td><td>Quanto mais descritivo você for em sua solicitação, melhor será o Tableau Agent em fornecer uma visualização relevante.Se você sabe que seus dados devem ser avaliados com uma agregação de MEDIAN em vez de AVERAGE, especifique isso.</td></tr><tr><td><b>Divida tarefas complexas</b></td><td>O Tableau Agent não pode atualizar o modelo de dados e gerar uma visualização como parte de uma única etapa.</td><td><p>Divida nossas tarefas em partes e faça a iteração.Por exemplo:</p><ul><li><p>&lt;Tarefa 1&gt; “crie um cálculo chamado lucro”</p></li><li><p>&lt;Tarefa 2&gt; “mostre-me como o lucro variou ao longo do tempo”</p></li></ul></td></tr><tr><td><b>Apenas faz perguntas sobre seus dados</b></td><td>O Tableau Agent não é um chatbot de uso geral.Não pode responder a perguntas de consultoria como “como devo analisar meus dados?” ou perguntas gerais como “qual raça de gato é o melhor animal de estimação?”</td><td>Faça perguntas direcionadas à análise de seus dados e à iteração e ao aprofundamento dos resultados da visualização.</td></tr></tbody></table>

## Seja o humano no circuito

Assim como acontece com toda IA, é importante revisar os resultados obtidos ao usar o Tableau Agent.O Tableau Agent fará o possível para entender seus dados e sua intenção ao fazer perguntas, mas nem sempre acertará.

Por exemplo, o Tableau Agent tenta escolher um padrão para coisas como granularidade de data (como ano, mês ou dia) ou agregação (como mediana ou média).Se você conhece a agregação desejada, é melhor especificá-la em sua solicitação.

Se o Tableau Agent errar, você poderá reformular sua solicitação e esclarecer o que deseja ou interagir diretamente com a visualização. Afinal, você está no ambiente de criação padrão e tem acesso a todas as funcionalidades do Tableau.

Você também pode fornecer feedback a qualquer momento sobre os resultados usando os botões de polegar para cima ou de polegar para baixo que aparecem com cada resposta do Tableau Agent.

![Painel de conversa do Einstein Copilot mostrando os botões de feedback destacados](/tableau/current/pt-br/online/pt-br/Img/tab_gai_feedback1.png)

Se você clicar na opção Não gostei, forneça comentários adicionais para ajudar a melhorar as respostas do Tableau Agent.

![Caixa de diálogo mostrando opções de feedback do Einstein Copilot](/tableau/current/pt-br/online/pt-br/Img/tab_gai_feedback2.png)

## Limitações do Tableau Agent

O Tableau fornece ferramentas poderosas para o analista humano, e o Tableau Agent não é diferente.A IA no Tableau não pretende substituir analistas e exploradores de dados; ele está aqui para ajudar você.Sua participação no processo é crucial.

### Tipos de análises

O Tableau Agent ainda não consegue gerenciar questões consultivas como “como devo analisar meus dados?” ou “Existe sazonalidade nestes dados?”.Em vez disso, você precisa especificar o que gostaria de ver, como “Quais são minhas vendas ao longo do tempo?”

### Recursos não compatíveis

O Tableau Agent ainda não tem acesso a todos os recursos de criação do Tableau.Atualmente, ele estará disponível na criação na Web e no Tableau Desktop (a partir da versão 2025.1) se você estiver conectado a um site do Tableau Cloud com o Tableau+ e a IA no Tableau ativada nas configurações do site, ou se estiver conectado a um site do Tableau Server (versão 2025.3 e posterior) com a IA no Tableau ativada.

Algumas funções que o Tableau Agent não faz no momento incluem:

- Escolher uma fonte de dados para você ou fazer modelagem de dados (como criar junções ou relacionamentos)
- Alterar tipos de dados, funções de campo ou nomes de legendas
- Formatar uma visualização, como adicionar campos às propriedades do cartão Marcas.Por exemplo, detalhes ou dicas de ferramentas.
- Adicionar linhas de referência
- Organizar ou personalize campos usando grupos, conjuntos ou parâmetros
- Criar interatividade com elementos como controles de filtro, parâmetros e ações
- Crie painéis
- Analisar grandes conjuntos de dados.O Tableau Agent não funcionará tão bem se você tiver centenas ou milhares de campos em seu conjunto de dados, especialmente se eles tiverem nomes semelhantes.Se você tentar filtrar campos de alta cardinalidade (muitos valores distintos para um único campo), o Tableau Agent poderá precisar que você execute manualmente as operações de filtro.
- Bloquear atualizações de indexação após alterações no modelo de dados
- Compatível com todos os idiomas.O Tableau Agent oferece suporte ao inglês (en\_US) e a um subconjunto de outros idiomas.Se os nomes e valores dos campos da fonte de dados não estiverem no mesmo idioma das configurações de idioma do usuário ou não forem iguais ao idioma no qual você está interagindo com o Agent, use o nome e os valores exatos dos campos em suas solicitações.Para obter informações sobre os idiomas com suporte atual do Tableau Agent, consulte [Idiomas e localidades compatíveis com IA no Tableau](https://help.tableau.com/current/tableau/pt-br/tableau_gai_einstein_trust.htm#supported_language).

## Outros artigos nesta seção