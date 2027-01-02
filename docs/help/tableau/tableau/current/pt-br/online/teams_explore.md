---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34906262794c05bc7c5e715d6473889c437a4e04846989c5afcb12eba7ecd674
title: Acessar o conteúdo do Tableau no Microsoft 365
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/teams_explore.md
canonical_url: https://help.tableau.com/current/online/pt-br/teams_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1905aea1f380c3c2a81ee2cd9691d7c6a21a4332b9c16b96f1545fd3a7fb1e44
description: Access and share Tableau content in Microsoft Teams, Word, and PowerPoint.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Acessar o conteúdo do Tableau no Microsoft 365

O aplicativo Tableau para Microsoft 365 está disponível no Teams, Word e PowerPoint.Com o aplicativo Teams, você pode interagir com exibições (visualizações) e métricas e compartilhá-las em mensagens, canais e reuniões.Com os suplementos do Word e do PowerPoint, você pode adicionar instantâneos de imagens de exibições e métricas a seus documentos e slides e atualizar esses instantâneos.Com o suplemento do Excel, é possível exportar dados de exibições do Tableau e de fontes de dados publicadas para uma planilha, atualizá-los sob demanda e publicar dados do Excel de volta no Tableau Cloud.

Para que o aplicativo Tableau esteja disponível no Microsoft 365, o administrador deve implantá-lo e conectá-lo ao site do Tableau.Para obter informações sobre como instalar o aplicativo Tableau como administrador, consulte [Configurar o aplicativo Tableau para Microsoft 365](https://help.tableau.com/current/online/pt-br/teams_set_up.htm).

Observação: se você tiver definido o idioma no Tableau ou no Microsoft 365 para um idioma com suporte para Tableau diferente do inglês (EUA), você poderá ver texto em inglês que não está localizado.

## Usar o aplicativo Teams

Se o administrador não pré-instalou o aplicativo para você, mas o implantou para sua organização, você mesmo pode instalá-lo.Para saber como, consulte [Adicionar um aplicativo ao Microsoft Teams](https://support.microsoft.com/pt-br/office/add-an-app-to-microsoft-teams-b2217706-f7ed-4e64-8e96-c413afd02f77) na documentação do Microsoft Teams.

O aplicativo Teams tem três guias: Tableau, Pulse e Configuração.A guia Tableau mostra as exibições que você adicionou como favoritas.A guia Pulse mostra as métricas que você segue e um resumo das informações sobre essas métricas.Esteja ciente de que a guia Pulse aparece apenas para sites do Tableau Cloud.A guia Configuração permite definir o site que o Microsoft Teams verifica ao pesquisar conteúdo e, se você for um administrador do Tableau, permite adicionar e remover configurações do site.

Se você não tiver exibições favoritas ou métricas seguidas, não verá nenhum conteúdo no aplicativo.Faça logon diretamente no site do Tableau para adicionar exibições como favoritas e seguir as métricas.Para obter mais informações, consulte [Marcar favoritos](https://help.tableau.com/current/pro/desktop/pt-br/favorites.htm) e [Seguir métricas](https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm#follow-metrics).Embora seja possível adicionar outros tipos de conteúdo como favoritos, nenhum dos seus conteúdos favoritos, além das exibições, aparece no aplicativo Tableau.Se você quiser ver todas as exibições em uma pasta de trabalho, adicione cada exibição individual às suas favoritas.

### Explorar o conteúdo no Teams

Na guia Tableau ou Pulse, clique no cartão de uma exibição ou métrica para abrir a versão interativa completa.A exibição ou métrica interativa permite ver mais detalhes sobre os dados e filtrá-los com base em diferentes dimensões ou intervalos de tempo.

#### Pesquisar conteúdo

Se você souber o nome de uma exibição ou métrica, poderá procurá-la no aplicativo Tableau.Você também pode inserir a URL de uma exibição na barra de pesquisa para acessar conteúdo específico ou exibições personalizadas.

1. Na guia Tableau ou Pulse, selecione o ícone de pesquisa.
    
    ![Ponto de entrada da pesquisa do aplicativo Tableau](/tableau/current/pt-br/online/pt-br/Img/teams_app_search.png)
2. Insira o nome da exibição ou métrica.
3. Selecione o botão abrir ao lado do nome da exibição ou da métrica para acessar a versão interativa.

#### Seguir uma métrica

Cada métrica representa um conjunto exclusivo de filtros.Ao filtrar uma métrica existente, você criará uma nova métrica se ainda não existir uma com esses filtros.Siga a nova métrica para vê-la na guia Pulse e no resumo de informações.

1. Em uma métrica, selecione o ícone seguir (assinar esta métrica).
    
    ![Ícone Seguir em uma métrica](/tableau/current/pt-br/online/pt-br/Img/teams_app_follow.png)
    
    Você pode deixar de seguir a métrica selecionando o botão novamente.

#### Compartilhar conteúdo

1. Em uma exibição ou métrica, selecione o ícone compartilhar.
    
    ![Ícone Compartilhar](/tableau/current/pt-br/online/pt-br/Img/teams_app_share.png)
2. Selecione a pessoa, o bate-papo em grupo ou o canal com o qual compartilhar.
3. Selecione Compartilhar.

#### Alternar sites

1. Na guia Tableau ou Pulse, selecione o nome do site no menu de navegação.Se mais de um site estiver conectado ao aplicativo Tableau, você verá uma lista de sites.
    
    ![Opções de alternância de site](/tableau/current/pt-br/online/pt-br/Img/teams_app_switch_site.png)
2. Selecione o site para o qual deseja alternar.

### Adicionar conteúdo do Tableau a canais e reuniões

#### Fixar conteúdo em uma guia de canal

1. No canal onde deseja fixar o conteúdo do Tableau, selecione o ícone + para adicionar uma guia.
    
    ![Adicionar opções de guia de canal](/tableau/current/pt-br/online/pt-br/Img/teams_app_channel_tab.png)
2. Na lista de aplicativos, selecione o aplicativo Tableau.
3. Selecione o conteúdo a ser fixado.Para fixar uma exibição personalizada, selecione o botão de pesquisa e insira a URL da exibição.Você pode fixar uma exibição e até cinco métricas por guia.Para fixar mais conteúdo do Tableau, adicione uma segunda guia.
    
    ![Exibições e métricas do Tableau para fixar](/tableau/current/pt-br/online/pt-br/Img/teams_app_pin_content.png)
4. Selecione Salvar.
5. Como opção, para renomear a guia, selecione o menu suspenso na guia e, em seguida, selecione Renomear.
    
    ![Opção Renomear na guia Tableau](/tableau/current/pt-br/online/pt-br/Img/teams_app_rename_tab.png)

#### Adicionar o conteúdo do Tableau a uma reunião

Primeiro, você deve criar uma reunião e depois adicionar conteúdo do Tableau.Você não pode adicionar aplicativos de terceiros durante a criação de uma reunião.

1. No aplicativo Calendário, localize a reunião à qual pretende adicionar o conteúdo do Tableau e, em seguida, selecione Editar.
2. Selecione Mais opções.
3. Na barra de ferramentas, selecione Aplicativos.
4. Na lista de aplicativos, selecione o aplicativo Tableau.
5. Selecione o conteúdo a ser fixado.
6. Selecione Salvar.
7. Salve as alterações na reunião.
8. Depois de iniciar a reunião, selecione a guia Tableau.Isso abre o conteúdo do Tableau em um painel lateral, visível apenas para você.
9. No painel lateral, selecione o botão compartilhar para estágio.Isso torna o conteúdo visível para outras pessoas na reunião.Esteja ciente de que o conteúdo que você compartilha aparece para os outros da mesma forma que você o vê, de forma semelhante ao compartilhamento de tela.Se houver segurança em nível de linha nos dados, todos na reunião verão sua exibição dos dados.

### Compartilhar o conteúdo do Tableau em mensagens

Se você souber a URL de uma exibição ou métrica, poderá compartilhar rapidamente esse conteúdo colando a URL em uma mensagem.A extensão de mensagem do Tableau transforma o link em um cartão que mostra o título do conteúdo e uma miniatura, com um botão para abrir a exibição ou métrica interativa completa.Se você não souber a URL do conteúdo que deseja enviar, poderá procurar conteúdo para compartilhar.

1. Em uma mensagem, selecione o ícone + (Ações e aplicativos).
2. Selecione o aplicativo Tableau.
3. Pesquise no site do Tableau a exibição ou métrica que deseja compartilhar.
4. Selecione a exibição ou métrica.A geração do cartão para este conteúdo demora alguns instantes.
    
    ![Cartão de métrica em uma mensagem do Teams](/tableau/current/pt-br/online/pt-br/Img/teams_app_metric.png)
5. Envie a mensagem.

### Receber resumos e alertas do Tableau Pulse

Se você seguir métricas no Tableau Pulse, receberá resumos sobre essas métricas juntamente com quaisquer alertas para essas métricas.Esses resumos e alertas são enviados em mensagens de chat do aplicativo Tableau, e essas mensagens também aparecem na guia Atividade do aplicativo Tableau.

Configure os resumos do Tableau Pulse no site do Tableau Cloud, e não no aplicativo Teams.A configuração do site do Tableau é transferida para todos os canais em que os resumos são recebidos.

- Para classificar as métricas em um resumo, consulte [Personalizar sua página inicial e resumos](https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm#Grouping).
- Para ajustar a frequência do resumo, mostrar apenas métricas favoritas em um resumo ou desativar o resumo, consulte [Gerenciar o resumo do Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm#manage-digest).
- Para desativar alertas de métricas específicas, consulte [Desativar alertas de uma métrica](https://help.tableau.com/current/online/pt-br/pulse_alerts.htm#turn-off).

O resumo contém até 10 das métricas que você segue.Se seguir mais de 10 métricas, acesse a guia Pulse no aplicativo Tableau para ver todas as suas métricas.

## Usar os suplementos do Word e do PowerPoint

O suplemento do Tableau aparece na guia Página inicial no Microsoft Word e no PowerPoint.Para saber como acessar um suplemento, consulte [Começar a usar seu suplemento do Office](https://support.microsoft.com/pt-br/office/start-using-your-office-add-in-82e665c4-6700-4b56-a3f3-ef5441996862) na documentação da Microsoft.Observe que, para que o aplicativo Tableau esteja disponível para uso, o administrador do Microsoft 365 precisa primeiro implantá-lo e conectá-lo a um site do Tableau.

### Adicionar uma visualização ou métrica a documentos e slides

Com o suplemento do Tableau, você pode adicionar um instantâneo de imagem de uma visualização ou métrica a seus documentos e slides.Observe que as métricas do Tableau Pulse estão disponíveis apenas para o Tableau Cloud.

Essas imagens mostram a hora em que foram adicionadas e o usuário que as adicionou, além dos links de imagem para o conteúdo no Tableau Cloud ou no Tableau Server.A imagem é a mesma para todos os usuários, portanto, se houver segurança em nível de linha aplicada aos dados, a imagem mostrará a exibição dos dados específica do usuário que adicionou a imagem.Se outros usuários abrirem o link de imagem no Tableau Cloud ou no Tableau Server, esses usuários verão a exibição interativa ou a métrica com suas credenciais aplicadas.

1. Na guia Página inicial, selecione o suplemento do Tableau.
2. Selecione Inserir imagem de visualização ou Inserir imagem do Pulse.
    
    ![Inserir opções de visualização ou métrica para o suplemento do Microsoft 365](/tableau/current/pt-br/online/pt-br/Img/microsoft_365_add_in.png)
3. Pesquise pelo nome da exibição ou métrica que deseja adicionar ou selecione entre suas exibições favoritas ou métricas seguidas.
4. Na visualização da exibição ou métrica, selecione Inserir imagem.

Se você tiver a URL do site do Tableau do conteúdo que deseja adicionar, poderá escolher Inserir conteúdo da URL.

#### Usar uma exibição personalizada para mostrar dados filtrados

Para adicionar uma exibição filtrada dos dados, insira uma exibição personalizada.

1. Abra a exibição no Tableau Server ou no Tableau Cloud.
2. Filtre a exibição para mostrar os dados que deseja incluir no instantâneo e, em seguida, crie uma exibição personalizada.Para obter mais informações, consulte [Usar exibições personalizadas](https://help.tableau.com/current/server/pt-br/customview.htm).
3. Abra o suplemento do Tableau no Word ou no PowerPoint.
4. Selecione Inserir conteúdo da URL e cole na URL da exibição personalizada.

### Atualizar uma visualização ou métrica

A imagem é um instantâneo tirado no momento em que você a adiciona.Se a imagem não representar mais os dados mais recentes, atualize-a.

1. Na guia Página inicial, selecione o suplemento do Tableau.
2. Selecione Atualizar dados.O suplemento do Tableau identifica todas as imagens do Tableau no documento ou nos slides.
3. Selecione o conteúdo que deseja atualizar e selecione Atualizar selecionado.

## Usar o suplemento do Excel

O suplemento do Tableau para Microsoft Excel permite mover dados entre o Tableau e as pastas de trabalho.É possível extrair dados de exibições do Tableau e de fontes de dados publicadas para uma planilha, atualizá-los sob demanda e publicar dados do Excel de volta no Tableau Cloud.

O suplemento aparece na guia Página inicial no Microsoft Excel e abre em um painel de tarefas, da mesma forma que os suplementos do Word e do PowerPoint.

Observação: a importação de dados para o Excel e a publicação de dados do Excel são compatíveis com o Tableau Cloud.A publicação no Tableau Cloud a partir do Excel não é aceita no Tableau Server.

Para começar, selecione o suplemento do Tableau na guia Página inicial, escolha o site do Tableau e, em seguida, escolha se deseja importar dados do Tableau ou exportar os dados do Excel para o Tableau Cloud.

### Importar dados do Tableau

1. Abra o Excel e selecione o suplemento do Tableau na guia Página inicial para abrir o painel de tarefas.
2. Escolha o site do Tableau.
3. Escolha um tipo de fonte de dados.

Há dois caminhos de importação:

**As importações de fontes de dados publicadas** oferecem um construtor de consultas completo com controles de seleção e agregação de campo

**As importações de exibição do Tableau e de URL** trazem os dados como estão, sem filtragem adicional.

#### De uma planilha ou exibição

1. Pesquise por nome ou cole uma URL.
2. Visualize os dados.
3. Escolha as linhas que serão importadas.

As importações estão sujeitas aos limites padrão da planilha do Excel.Os dados além desse limite são truncados.Para obter mais informações sobre os limites da planilha do Excel, consulte [Especificações e limites do Excel.](https://support.microsoft.com/pt-br/excel/excel-specifications-and-limits)

As opções de linha incluem:

- Ajuste automático à capacidade — preenche até os limites padrão da planilha do Excel.
- Primeiras N linhas
- Últimas N linhas

**Observação**: os painéis expõem apenas a primeira folha para importação.Para importar uma planilha específica, navegue diretamente até essa planilha em vez disso.

#### De uma URL

1. Cole a URL e selecione Pesquisar.
2. Visualize os dados e selecione Importar dados do Tableau.
3. Selecione OK para confirmar.

#### De uma fonte de dados publicada

1. Confirme se a fonte está marcada como `Excel`.Somente fontes marcadas aparecem.
2. Escolha a fonte e selecione Criar nova consulta.
3. Escolha os campos com o seletor de campos (Selecionar tudo ou Selecionar nenhum).
4. Opcionalmente, selecione Desagregar dados para obter detalhes no nível de linha.Isso pode demorar um pouco ou causar um tempo limite e, depois que a agregação for aplicada, a desagregação não estará mais disponível.
5. Ajuste os tipos de campo e a agregação conforme necessário.
6. Selecione Configurar importação.
7. Visualize e depois selecione Importar dados do Tableau.

Grandes conjuntos de campos podem disparar um aviso de truncamento.Se isso acontecer, crie uma fonte de dados publicada menor que contenha apenas os campos necessários.

#### Gerenciar grandes importações

Como os limites padrão do Excel se aplicam amplamente, filtre os campos no Tableau, reduza campos ou use agregação em vez de detalhes no nível de linha para permanecer dentro dos limites.

As medidas recebem agregações padrão com base nas seleções feits no seletor de campos, a menos que se escolha a desagregação primeiro.

Grandes conjuntos de dados são atualizados em segmentos incrementais em vez de por meio de uma solicitação grande, o que evita tempos limite; o progresso é visível no painel de tarefas.Se uma consulta demorar mais de 30 segundos para ser executada, uma notificação será exibida e o processo continuará em segundo plano.

### Atualizar dados

- Selecione Atualizar dados no menu do suplemento.
- Selecione os itens para atualizar.
- Selecione um destino para os dados atualizados.É possível optar por Atualizar em uma nova planilha ou Atualizar na planilha atual, o que substitui os dados existentes.
- Selecione Atualizar dados.

O resultado de cada atualização (usuário, carimbo de data/hora e status) é exibido no painel de tarefas do suplemento.

### Exportar dados do Excel para o Tableau Cloud

A exportação de dados do Excel para o Tableau Cloud depende da API Explorar no Tableau para pré-carregar uma sessão de criação na Web com os dados da planilha.

1. Abra o suplemento no Excel.
2. Escolha o site do Tableau Cloud.
3. Selecione Exportar dados
4. Selecione as planilhas para exportar e, em seguida, selecione Exportar para o Tableau Cloud.
5. Para concluir o processo de exportação, revise os dados no Tableau Cloud selecionando Exibir dados no Tableau Cloud.
6. No Tableau Cloud, selecione Publicar para salvar a nova pasta de trabalho.

**Observação**: tabelas dinâmicas, células mescladas e imagens do Excel não são compatíveis com o Tableau Cloud.O conteúdo incompatível fica esmaecido e bloqueia a exportação até ser removido.

#### Considerações sobre o compartilhamento

Compartilhar uma pasta de trabalho que contém conteúdo incorporado do Tableau não transfere as permissões do Tableau.Cada usuário que deseja atualizar imagens ou reimportar dados do Tableau deve ter as permissões apropriadas na fonte de dados ou exibição relevante.As permissões de dados subjacentes do Tableau sempre se aplicam, independentemente de a pasta de trabalho ter sido compartilhada.