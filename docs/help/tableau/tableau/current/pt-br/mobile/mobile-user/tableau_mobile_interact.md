---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc04628bb5c0afd84a7f990ac72016b22241883477076f64b0375c1d48d1a370
title: Interagir com dados no Tableau Mobile
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/mobile/mobile-user/tableau_mobile_interact.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/pt-br/tableau_mobile_interact.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 289dcc8299c835b482748f2c38cf3bb3ec9118be2f63e585800d75dbf9cc0c35
description: Usando o Tableau Mobile, você pode interagir com exibições e métricas publicadas no Tableau Server e no Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Interagir com dados no Tableau Mobile

Usando o Tableau Mobile, você pode interagir com exibições e métricas publicadas no Tableau Server e no Tableau Cloud.

## Manter-se atualizado com suas métricas do Tableau Pulse

**Observação:** o Tableau Pulse está disponível exclusivamente para Tableau Cloud. Se você não vir o Tableau Pulse, peça ao administrador para ativá-lo em seu site. Para obter mais informações sobre o Tableau Pulse, consulte [Sobre o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_intro.htm).

Acesse as métricas do Tableau Pulse que você segue no Tableau Mobile e veja informações sobre seus dados sempre que precisar deles. O Tableau Pulse está disponível para Tableau Cloud e combina uma camada de métricas, onde os membros da sua organização definem os principais números a serem rastreados, com uma plataforma de informações que informa sobre tendências, valores discrepantes e outras alterações nessas métricas. Para obter informações sobre como usar o Tableau Pulse no Tableau Cloud, consulte [Explorar métricas com o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm) e [Criar métricas com o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm).

Para acessar o Tableau Pulse, na barra de navegação, selecione Pulse. Ao abrir o Tableau Pulse, você verá um resumo das principais informações de suas métricas, juntamente com um feed de todas as métricas que você segue. As informações e métricas apresentadas nesta tela são armazenadas off-line, para que você possa ver os valores mais recentes de suas métricas mesmo se não tiver uma conexão. Se você não vir uma visualização off-line, seu administrador pode ter desativado essas visualizações.

![Tela inicial do Tableau Pulse](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_home_revamp_insight_summary.png)

Você não verá métricas se não seguir nenhuma. Para encontrar as métricas a seguir, faça login no Tableau Cloud com um navegador da Web e visite o Tableau Pulse para navegar por todas as métricas do seu site. Para obter mais informações, consulte [Introdução ao Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm#get-started-with-tableau-pulse). Se você tiver uma função de site Creator, Administrador de site Explorer ou Explorer (pode publicar), também poderá criar definições de métricas no Tableau Cloud. Para obter mais informações, consulte [Criar uma definição de métrica](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#create-a-metric-definition).

### Explorar informações

Toque em uma métrica para abrir a tela de exploração de informações. Qualquer métrica selecionada em um resumo do Slack ou por e-mail também abre automaticamente a tela de exploração de informações no Tableau Mobile. Na tela de exploração de informações, você pode alternar entre a guia de visão geral, que mostra o valor da métrica durante o período atual, e a guia de detalhamento, que mostra como diferentes dimensões estão contribuindo para o valor.

![Tela de exploração de informações de métricas](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_metric.png)

Abaixo da seção de visão geral e detalhamento, selecione uma das perguntas sugeridas para saber mais sobre os fatores que impulsionam as mudanças em seus dados. Se houver alterações incomuns em seus dados, o Tableau Pulse também as apresenta aqui.

![Perguntas e respostas de informações](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_qa.png)

### Ajustar filtros para métricas

1. Abra a métrica que deseja filtrar.
2. Selecione o ícone de edição ao lado dos filtros atuais.
3. Ajuste o período e selecione os campos a serem filtrados para as dimensões listadas.  
    ![Opções de filtro de métrica](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_filters.png)
4. Selecione Aplicar filtros.

Cada métrica em Tableau Pulse representa uma combinação única do intervalo de tempo e dos filtros. Quando você filtra uma métrica, Tableau Pulse cria uma nova métrica com esses filtros aplicados, caso ela ainda não exista. Os seguidores da métrica anterior não são transferidos para a nova métrica. Para acompanhar a nova métrica nos resumos de e-mail e Slack e na guia Tableau Pulse, siga-a.

### Gerenciar seguidores

Os seguidores de uma métrica veem essa métrica na página inicial do Tableau Pulse e em resumos de e-mail e do Slack.

#### Adicionar seguidores

1. Na métrica que você deseja gerenciar, selecione o menu Ações (...).
2. Selecione Gerenciar seguidores.
3. Insira os nomes de usuário ou de grupo que você deseja adicionar e selecione Adicionar.

Se você adicionar usuários a uma métrica como parte de um grupo, eles não poderão se remover individualmente. Para dar aos usuários controle sobre as métricas que eles seguem, adicione-os como indivíduos.

#### Remover seguidores

1. Na métrica que você deseja gerenciar, selecione o menu Ações (...).
2. Selecione Gerenciar seguidores.
3. Deslize o dedo para a esquerda sobre o nome que deseja remover e selecione Remover.

### Compartilhar métricas

Para compartilhar um link para uma métrica, toque no ícone de compartilhamento na parte superior da tela. Este botão abre as opções de compartilhamento do seu dispositivo móvel. No momento, o Tableau Pulse não oferece suporte à opção de compartilhamento com pessoas por meio do Tableau descrita em [Compartilhar conteúdo](#share).

![Opção de Compartilhar métrica](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_share.png)

### Personalize a guia Pulse

Você pode personalizar a guia Tableau Mobile Pulse classificando e agrupando métricas. Classifique as métricas com base em quão recentemente você as seguiu ou agrupe métricas que compartilham uma definição de métrica ou uma fonte de dados.

1. Na guia Pulse, selecione o ícone de classificação.  
    ![Ícone de seta de classificação](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_sort.png)
2. Selecione como você deseja que suas métricas sejam classificadas, por exemplo, agrupadas por definição de métrica e ordem crescente.
3. Selecione Aplicar para usar esta ordem de classificação apenas no Tableau Mobile ou selecione Definir ordem padrão para também aplicar essa ordem de classificação à sua página inicial do Tableau Pulse, ao resumo do Slack e ao resumo de e-mail.

### Verificar seus alertas

Você recebe um alerta quando uma métrica que você está seguindo cruza um intervalo de limite desfavorável ou tem uma nova tendência desfavorável. Para obter mais informações sobre alertas, consulte [Obter alertas do Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_alerts.htm).

1. Na guia Pulse, selecione o ícone de alertas no canto superior direito.
    
    ![Ícone de alertas do Pulse](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_alert_icon.png)
2. A guia Todos os alertas mostra alertas das últimas 24 horas. Para ver as métricas para as quais você desativou os alertas, selecione a guia Alertas desativados.

### Gerenciar alertas de uma métrica

Você pode controlar se deseja receber alertas de métricas individuais.

#### Desativar alertas

1. Na guia Todos os alertas, deslize o dedo para a esquerda em uma métrica.
2. Selecione Desativar. Esta opção desativa todos os alertas dessa métrica.

#### Ativar alertas

1. Na guia Alertas desativados, deslize o dedo para a esquerda em uma métrica.
2. Selecione Ativar.

### Configure o widget do Tableau para mostrar métricas em sua tela inicial

O widget do Tableau mostra até duas das suas métricas Pulse favoritas. Para saber mais sobre como adicionar widgets em seu dispositivo, consulte [Adicionar, editar e remover widgets no iPhone](https://support.apple.com/guide/iphone/add-edit-and-remove-widgets-iphb8f1bf206/26/ios/26) no Guia do Usuário do iPhone e [Adicionar aplicativos, atalhos e widgets às telas iniciais](https://support.google.com/android/answer/9450271) na Ajuda do Android.

1. No painel de navegação do Tableau Mobile, selecione Opções do widget.
    
    ![Painel de navegação para dispositivos móveis com Opções do widget destacado](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_options1.png)
2. As métricas em Ordem de exibição aparecem no widget. As métricas abaixo da lista de widgets são o restante das suas métricas favoritas. Selecione o ícone ≡ para mover uma métrica para cima ou para baixo. Se você não vir nenhuma métrica nesta tela, adicione métricas que você segue aos seus favoritos selecionando o ícone de estrela em uma métrica.
    
    ![Opções de widget mostrando as métricas de Tempo de conversação e Espera na seção Exibição](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_options2.png)
3. No canto superior direito das Opções do Widget, selecione o ícone de configurações.
4. Desative o Bloqueio de aplicativoe ative Habilitar visualizações off-line. Essas configurações devem ser definidas desta forma para que o widget do Tableau se sincronize aos seus dados. Se essas configurações estiverem habilitadas ou desabilitadas para o administrador, entre em contato com o administrador do Tableau para obter ajuda.
    
    ![Tela de configurações específicas do widget para Bloqueio de aplicativo e Habilitação de visualizações off-line](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_options3.png)
5. Se você tiver um dispositivo iOS, verá uma configuração adicional **Acesso do sistema**. Ative esta configuração para permitir que o widget do Pulse se sincronize com seus dados enquanto o dispositivo está bloqueado.

### Ocultar e mostrar recomendações do Tableau Pulse

A seção de recomendações na guia Pulse mostra as métricas de tendência. Você pode optar por ocultar ou mostrar esta seção.

1. Para ocultar a seção de recomendações, na guia Pulse, selecione o X no cartão Recomendações para você.
2. Para recuperar a seção de recomendações, abra as configurações do Tableau Mobile e selecione Mostrar recomendações do Pulse.

## Interagir com pastas de trabalho e exibições off-line

O Tableau Mobile armazena as visualizações interativas de pastas de trabalho que você pode acessar off-line. Dessa forma, se você estiver em deslocamento e sem conexão, ainda poderá ver os dados. Essas visualizações mostram a última vez que foram sincronizadas, então você pode saber se estão atualizadas.

As visualizações são geradas para pastas de trabalho e exibições definidas como página inicial, pastas de trabalho e exibições em seus favoritos e pastas de trabalho, e exibições que estão em coleções que você adicionou aos seus favoritos.

As visualizações interativas permitem rolar, fazer uma panorâmica e ampliar/reduzir em uma visualização, ver dicas de ferramenta de dados e realçar marcas. No entanto, os seguintes recursos não estão disponíveis: filtragem, dicas de ferramentas combinadas para várias marcas selecionadas, visualização em dica de ferramenta e análise avançada como linhas de tendência e de referência.

Quando você está on-line, essas visualizações são exibidas enquanto a exibição mais recente é carregada. Depois que o carregamento termina, a transição da visualização para a exibição mais recente é automática. Se você interagir com a visualização, a transição não será realizada, para que você não perca a análise feita. Quando estiver pronto para ver a última exibição, selecione a seta no rodapé para a transição.

![Uma visualização com uma mensagem na parte inferior mostra que a exibição mais recente está disponível e quando ela foi sincronizada pela última vez.](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/mobile_latest_view.png)

Se não for possível carregar a exibição, uma mensagem de erro é exibida com a opção de ver detalhes de erro. Você deve ter uma conexão e estar na VPN corporativa, se necessário, para carregar a exibição mais recente.

Você pode ativar ou desativar as visualizações interativas nas [configurações do aplicativo](https://help.tableau.com/current/mobile/mobile-user/pt-br/tableau_mobile_get_started.htm#Change). Saiba que os administradores do Tableau Server às vezes desabilitam as visualizações interativas para organizações inteiras. Exibições especificamente complexas podem ser renderizadas como imagens mesmo que as visualizações interativas sejam compatíveis. O administrador pode alterar o limite de complexidade. Se você vir imagens estáticas com frequência, peça ao administrador do Tableau para [ajustar as configurações de renderização do lado do cliente](https://help.tableau.com/current/mobile/mobile-admin/pt-br/admin_mobile_snapshots.htm#optimize-clientside-rendering-with-tableau-server).

## Ajustar e comparar métricas (descontinuada)

**Descontinuação do recurso de métricas herdado**

O recurso de métricas herdado do Tableau foi descontinuado no Tableau Cloud em fevereiro de 2024 e no Tableau Server versão 2024.2. Em outubro de 2023, o Tableau descontinuou a habilidade de inserir métricas herdadas no Tableau Cloud e no Tableau Server versão 2023.3. Com o Tableau Pulse, desenvolvemos uma experiência aprimorada para monitorar métricas e fazer perguntas sobre seus dados. Para obter mais informações, veja [Criar métricas com o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm) para conhecer a nova experiência e [Criar e solucionar problemas de métricas (descontinuado)](https://help.tableau.com/current/online/pt-br/metrics_create.htm) para o recurso descontinuado.

Esta seção refere-se ao recurso de métricas herdadas. Para obter informações sobre métricas do Tableau Pulse no Tableau Mobile, consulte [Manter-se atualizado com suas métricas do Tableau Pulse](#pulse).

As métricas ajudam você a rastrear dados para números-chave, como vendas semanais. Otimizadas para dispositivos móveis, as métricas podem ser compreendidas de forma fácil e rápida. Para obter mais informações sobre métricas, consulte [Criar e solucionar problemas de métricas](https://help.tableau.com/current/pro/desktop/pt-br/metrics_create.htm).

As métricas têm um recurso disponível apenas no Tableau Mobile que permite ajustar o intervalo de datas exibido na linha do tempo da métrica e alterar a comparação. Esses ajustes permitem que você se concentre nos dados mais importantes.

1. Abra uma métrica e selecione o botão Ajustar e Comparar. Este botão aparece apenas para métricas com uma linha do tempo.
2. Em Faixa de data, selecione o intervalo que deseja exibir na linha do tempo.
3. Em Comparar versus, selecione a data com a que deseja comparar o valor atual ou selecione Sem comparação. Isso afeta o valor de alteração mostrado abaixo do valor métrico.
4. Para exibir uma linha de comparação na linha do tempo métrica, alterne a opção Mostrar linha de comparação para ativada.
5. Selecione o botão de voltar para ver suas alterações aplicadas à métrica.

![Gráfico de comparação entre dois anos de dados métricos](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/mobile_metrics_comparison.png)

### As métricas exibem dados da perspectiva do proprietário

Quando você observa uma métrica, os números exibidos para uma medida podem ser diferentes dos números que você vê na exibição conectada. Isso ocorre porque algumas exibições filtram dados com base nas credenciais do visualizador. As credenciais do proprietário são usadas ao obter os dados de uma métrica, para que você veja os dados da perspectiva do proprietário.

## Compartilhar conteúdo

Quando você compartilha conteúdo diretamente com outros usuários por meio do Tableau, eles recebem uma notificação com um link para esse conteúdo e o conteúdo também é adicionado a Compartilhado comigo, para que possam encontrá-lo facilmente mais tarde. As notificações podem vir por e-mail, no centro de notificações no aplicativo do Tableau ou no aplicativo Tableau para Slack, se o site estiver conectado a uma área de trabalho do Slack.

Para compartilhar diretamente pelo Tableau:

1. No conteúdo que você deseja compartilhar, selecione compartilhar ícone.
2. Selecione Com pessoas via Tableau . As métricas do Tableau Pulse não oferecem suporte ao compartilhamento com pessoas por meio da opção Tableau.  
    ![Menu de opções de compartilhamento](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/mobile_share_options.png)
3. Digite o nome ou nome de usuário da pessoa com quem você deseja compartilhar e selecione o usuário na lista. Essa pessoa deve ter uma conta no site do Tableau.
4. Selecione a seta de envio.

As opções de compartilhamento listadas em Outras opções permitem copiar o link para o conteúdo ou enviar o link por meio de outros aplicativos de terceiros que você instalou, mas não enviam uma notificação no aplicativo Tableau ou Slack, e o conteúdo não aparece em Compartilhado Comigo do destinatário.

O compartilhamento no Tableau não concede ao destinatário permissão para exibir o conteúdo compartilhado. Os usuários podem solicitar acesso ao conteúdo que não têm permissão para visualizar, se a solicitação de acesso estiver habilitada em seu site. As permissões não podem ser configuradas no Tableau Mobile; em vez disso, use Tableau Cloud ou Tableau Server em um navegador de Web. Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/server/pt-br/permissions.htm).

## Vincular uma exibição a outra rapidamente

Links de uma exibição do Tableau para outra são abertos diretamente no Tableau Mobile, em vez de em um navegador, para que você não precise alternar de volta para o aplicativo. Você achará isso útil se sua organização usa grupos de links de painel que ajudam a navegar para outro conteúdo do Tableau.

## Abra links externos para exibições e métricas

Se alguém enviar um link para uma exibição ou métrica, ou se você receber um e-mail de notificação com um link, pode abrir o link diretamente no Tableau Mobile. Basta selecionar o link, e ele será aberto no aplicativo ou em um navegador da Web e redirecionado automaticamente para o aplicativo. Se aparecer um prompt pedindo permissão para abrir o link no Tableau Mobile, aceite o prompt.

Se você abrir um link para uma versão do Tableau Server anterior à 2020.2, ou se o administrador do Tableau desativar esse recurso, o link não será aberto automaticamente no aplicativo. Em vez disso, o link será aberto em um navegador da Web, e você pode selecionar o banner Abrir no Tableau Mobile para abri-lo no aplicativo.

![Open in Tableau Mobile banner](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/mobile_open_banner.png)

Para obter mais informações, consulte [Controlar vinculação profunda para o Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/pt-br/admin_mobile_links.htm).