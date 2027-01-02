---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4173c953f5a8ca157f04c7d74691f137a8bfb841c4ca9de18d5008da7da1d64
title: Introdução ao Tableau Mobile
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/mobile/mobile-user/tableau_mobile_get_started.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/pt-br/tableau_mobile_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c01ad3a164947205b541cb3c3c28ee657a9bb85e2823ea534fe7ba3c191f9394
description: Dica:quer implantar o Tableau Mobile para sua empresa?Consulte O Guia de implantação do Tableau Mobile
---
[Pular para o conteúdo principal](#main-content)

# Introdução ao Tableau Mobile

> [!TIP]
> 
> **Dica:**quer implantar o Tableau Mobile para sua empresa?Consulte [O Guia de implantação do Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/pt-br/admin_mobile_intro.htm).

## Notas de versão

### Adicionado em outubro de 2026

#### Controlar o Tableau Mobile com a sua voz

Agora você pode usar comandos de voz para navegar pelo conteúdo do Tableau e verificar notificações e alertas.No momento, esses comandos estão disponíveis apenas para iOS.Para usar esses comandos, primeiro ative o VoiceOver para iOS.Para obter a lista completa de comandos de voz, consulte [Navegar usando comandos de voz (somente iOS)](https://help.tableau.com/current/mobile/mobile-user/pt-br/tableau_mobile_explore.htm#voice).

**Aviso:** Fazer upgrade para o iOS 27 pode impedir que você consiga entrar no Tableau Server ou no Tableau Cloud.Para obter mais informações, consulte [O logon no Tableau Mobile pode falhar no iOS 27](https://help.salesforce.com/s/articleView?id=005460854&type=1).

### Adicionado em agosto de 2026

#### Entenda os gráficos de métricas com resumos para leitores de tela

Com a configuração Resumos de IA para leitores de tela, o Tableau Mobile usa os recursos de IA no seu dispositivo para gerar uma descrição dos gráficos minigráficos para métricas do Tableau Pulse.A descrição inclui detalhes importantes sobre os elementos visuais do gráfico para que você possa entender seus dados enquanto usa o VoiceOver no iOS ou o TalkBack no Android.Nenhum dos seus dados é enviado para o provedor da IA.Essas descrições são criptografadas e armazenadas com segurança no seu dispositivo.Para saber como ajustar as configurações do Tableau Mobile, consulte [Alterar configurações do aplicativo ou alternar sites](#Change).

#### Preparar-se para a descontinuação do aplicativo Tableau Mobile para Workspace ONE

O aplicativo Tableau Mobile para Workspace ONE para sistemas de gerenciamento de aplicativos móveis está sendo descontinuado.Se estiver usando o aplicativo Tableau Mobile para Workspace ONE, entre em contato com o administrador para obter ajuda na transição para um aplicativo diferente.Para obter mais informações sobre a descontinuação do aplicativo, consulte [Implantar o aplicativo com o gerenciamento de aplicativos móveis](https://help.tableau.com/current/mobile/mobile-admin/pt-br/admin_mobile_intro.htm#deploy-the-app-with-mobile-application-management).

### Adicionado em julho de 2026

#### Veja suas métricas no modo escuro

A guia Tableau Pulse agora usa o tema que você definiu para o Tableau Mobile.É possível alterar o tema nas configurações do Tableau Mobile.

1. Selecione o ícone de menu (☰) no canto superior esquerdo da tela.
2. Selecione Configurações.
3. Em Tema, selecione Modo escuro.

![Guia Pulse com métricas no modo escuro](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_dark_mode_mobile.png)

#### Investigar detalhes de dados

Agora, você pode acessar detalhes de dados no Tableau Mobile.Os detalhes de dados contêm informações sobre a fonte de dados e os campos usados por uma exibição, bem como informações de uso para essa exibição.Para acessar detalhes de dados, em uma exibição, selecione o menu Ações (⋯) e Visualizar detalhes de dados.

Os detalhes de dados fazem parte do Tableau Catalog.Para exibir detalhes de dados, sua licença do Tableau deve incluir o Data Management, e seu administrador deve ativar o Tableau Catalog para seu site.Para obter mais informações, consulte [Sobre o Tableau Catalog](https://help.tableau.com/current/online/pt-br/dm_catalog_overview.htm).

![Opção de menu de detalhes de dados em um painel](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/mobile_data_details1.png)![Detalhes de dados mostrando exibições da planilha](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/mobile_data_details2.png)

#### Sincronizar suas métricas quando seu dispositivo estiver bloqueado (somente no iOS)

Ative a nova configuração do Tableau Mobile para o acesso do sistema para permitir que o widget de métrica do Pulse se sincronize aos seus dados, mesmo se o dispositivo estiver bloqueado.Se você não ativar essa configuração, o widget só poderá sincronizar quando o dispositivo estiver desbloqueado.Para obter mais informações sobre o widget, consulte [Configure o widget do Tableau para mostrar métricas em sua tela inicial](https://help.tableau.com/current/mobile/mobile-user/pt-br/tableau_mobile_interact.htm#widget).

Os administradores podem aplicar essa configuração com a configuração AppConfig `DisableSystemAccessWhenLocked`.Para obter mais informações, consulte [Personalizar o Tableau Mobile com AppConfig](https://help.tableau.com/current/mobile/mobile-admin/pt-br/admin_mobile_ace.htm).

Esta configuração é para dispositivos iOS.Os dispositivos Android podem ser sincronizados com seus dados quando bloqueados sem qualquer configuração adicional.

1. Selecione o ícone de menu (☰) no canto superior esquerdo da tela.
2. Selecione Opções de widget.
3. Selecione o ícone de configurações no canto superior direito da tela.
4. Ative o botão Acesso do sistema.

![Configuração de acesso do sistema na tela de configurações do widget](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/mobile_system_access.png)

### Adicionado em maio de 2026

#### Deslize o dedo entre as folhas em uma pasta de trabalho.

Em uma pasta de trabalho com várias planilhas, agora é possível usar três dedos para passar entre as planilhas.Se desejar alternar para uma planilha específica, você ainda pode usar o ícone de exibições no cabeçalho para selecionar essa planilha.

![Passar o dedo entre planilhas na pasta de trabalho Superstore](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/mobile_switch_sheets.gif)

### Adicionado em abril de 2026

#### Monitorar métricas de Pulse em sua tela inicial

Para ficar mais atento às suas métricas de Pulse favoritas, adicione o widget Tableau à tela inicial.Para que o widget mostre métricas Pulse, você precisará adicionar métricas como favoritas e ajustar as configurações do aplicativo para que o widget possa acessar seus dados.Para saber como definir configurações e selecionar métricas para o widget, consulte [Configure o widget do Tableau para mostrar métricas em sua tela inicial](https://help.tableau.com/current/mobile/mobile-user/pt-br/tableau_mobile_interact.htm#widget).

![Widget mostrando métricas de tempo de conversa e espera](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_widget.png)

### Adicionado em janeiro de 2026

#### Desativar alertas de uma métrica

Você recebe um alerta quando uma métrica que você está seguindo cruza um intervalo de limite desfavorável ou tem uma nova tendência desfavorável.Se você não quiser receber alertas de uma métrica específica, desative-os para essa métrica.Para desativar os alertas, selecione o menu de ações (⋯) dessa métrica e, em seguida, selecione Desativar alertas.Ou deslize o dedo para a esquerda em um alerta e selecione Desativar.

![Deslizar o dedo para a esquerda para desativar o alerta](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_turn_off_alert.png)

Para ver uma lista das métricas para as quais você desativou os alertas, selecione o ícone de alertas no canto superior direito da tela inicial do Pulse e, em seguida, selecione a guia Alertas desligados.Se você quiser receber alertas novamente, deslize o dedo para a esquerda em uma métrica e selecione Ativar.

### Adicionado em novembro de 2025

#### Receber notificações por push para alterações importantes em suas métricas

O Tableau Mobile agora envia alertas como notificações por push ao detectar alterações desfavoráveis nas métricas que você segue.Esses alertas ocorrem quando uma métrica cruza um intervalo de limite desfavorável e quando uma nova tendência desfavorável é detectada.Toque em um alerta para saber mais sobre essas alterações nos seus dados.

![Notificação móvel para tendência desfavorável](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_push_notification.png)

Para receber notificações por push, ative as notificações para o aplicativo Tableau em seu dispositivo.Você receberá essas notificações mesmo se o aplicativo Tableau Mobile estiver fechado, desde que tenha as notificações ativadas.Se você tiver um dispositivo Android, ao instalar o aplicativo Tableau, essas notificações serão desativadas por padrão.

##### Ativar notificações no Android

1. No seu dispositivo Android, navegue até Configurações > Notificações > Notificações do aplicativo.
2. No menu, selecione Todos os aplicativos.
3. Selecione Tableau.
4. Nas categorias de notificação, selecione Mostrar categorias não utilizadas.
5. Selecione Outro.
6. Verifique se a opção Tableau Pulse está ativada.

##### Ativar notificações no iOS

1. No dispositivo iOS, navegue até Configurações > Notificações.
2. Selecione Tableau.
3. Verifique se a opção Permitir notificações está ativada.

### Adicionado em agosto de 2025

#### Explorar recomendações do Tableau Pulse

Verifique a seção Recomendações para você na guia Pulse para explorar as métricas de tendência.Selecionar o cabeçalho de recomendações leva você a uma tela com mais recomendações.Em sites com uma edição de licença do Tableau+, você também verá perguntas recomendadas para fazer com as Perguntas e respostas avançadas.Para obter informações sobre a visibilidade dessas recomendações, consulte [Ocultar e mostrar recomendações do Tableau Pulse](https://help.tableau.com/current/mobile/mobile-user/pt-br/tableau_mobile_interact.htm#pulse-recommendations).

![Recomendações de métricas do Tableau Pulse](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_recommendations.png)

#### Acessar facilmente visualizações conectadas ao Snowflake

Para visualizações que solicitam que você se conecte a uma fonte de dados do Snowflake, o Tableau Mobile agora lida com a autenticação no aplicativo, para que você não precise abrir um navegador para autenticar.Para obter informações sobre como configurar uma conexão do Snowflake, consulte [Configurar conexões do OAuth para Snowflake](https://help.tableau.com/current/pro/desktop/pt-br/snowflake_oauth.htm).

### Adicionado em maio de 2025

#### Adicionar e remover seguidores da métrica

Agora, você pode gerenciar seguidores de métricas na guia Pulse no Tableau Mobile.Anteriormente, você mesmo podia seguir ou deixar de seguir métricas, mas não podia adicionar outras pessoas como seguidores.

Ao alterar os filtros em uma métrica do Tableau Pulse existente, você cria uma nova métrica com esse conjunto de filtros, caso ainda não exista.Os seguidores da métrica anterior não são transferidos.Adicione seguidores para que outras pessoas possam acompanhar a nova métrica.Para obter mais informações, consulte [Gerenciar seguidores](https://help.tableau.com/current/mobile/mobile-user/pt-br/tableau_mobile_interact.htm#followers).

### Adicionado em abril de 2025

#### Silenciar métricas do seu resumo de informações

O Tableau Pulse exibe um resumo de informações na parte superior da guia, destacando as principais informações das métricas que você segue.Se você não quiser que Tableau Pulse inclua informações sobre métricas específicas neste resumo, silencie essas métricas.As métricas silenciadas ainda aparecem na seção de métricas seguidas e em resumos, e você pode desativá-las a qualquer momento.

Para silenciar uma métrica, na guia Tableau Pulse, toque no menu de ações (...) da métrica e selecione Silenciar no Resumo de Insights.A métrica será silenciada na próxima vez que o resumo de informações for atualizado.Essa alteração se aplica aos resumos de informações em seus resumos de e-mail e Slack, bem como aos resumos mostrados em Tableau Mobile e Tableau Cloud.Para obter mais informações, consulte [Personalizar a página inicial e resumos](https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm#Grouping).

![Opção de silenciar métrica](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_muting.png)

#### Ajustar filtros para métricas

Agora você pode filtrar por dimensão nas métricas do Tableau Pulse.Anteriormente, você podia visualizar esses filtros em Tableau Mobile, mas não podia ajustá-los.Para obter mais informações, consulte [Ajustar filtros para métricas](https://help.tableau.com/current/mobile/mobile-user/pt-br/tableau_mobile_interact.htm#time-filter).

![Ajustar filtros de métricas](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_filters.png)

### Adicionado em março de 2025

#### Receba alertas sobre novas tendências desfavoráveis

Se o Tableau Pulse detectar uma nova tendência desfavorável nos dados de uma métrica que você segue, você receberá uma notificação no seu dispositivo móvel.Para obter mais informações, consulte [Obter alertas sobre as informações do Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_alerts.htm).

![Notificação de nova tendência desfavorável do Tableau Pulse](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_alert.png)

#### Descubra mais informações com Enhanced Q&A (Tableau+, somente em inglês)

O Enhanced Q&A (Discover) facilita a descoberta de informações em grupos de métricas críticas para os negócios e, em seguida, aprofunda-se na página Discover.Como ele é alimentado pela IA do Tableau, você pode fazer perguntas com suas próprias palavras para obter respostas sobre seus dados.

Quando as métricas no Tableau Pulse são agrupadas por fonte de dados, definição ou intervalo de tempo, o Discover usa um algoritmo estatístico para analisar métricas agrupadas e revelar informações que são relevantes, interessantes e que valem a pena investigar.

O recurso de perguntas e respostas aprimorado está disponível como um recurso premium do Tableau.Para acessar o Enhanced Q&A no Tableau Mobile, selecione Explorar mais em um grupo de métricas.Para mais informações, consulte [Faça perguntas e descubra informações no Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_ask_discover_qa.htm).

![Perguntas e respostas aprimoradas do Tableau Pulse](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_discover.png)

### Adicionado em dezembro de 2024

#### Veja mais métricas do Pulse no seu telefone

Um layout reformulado para a guia Pulse exibe mais métricas na tela para que você possa obter rapidamente uma visão geral dos seus dados.Esse layout compacto está disponível para telefones.

![Guia Tableau Pulse para dispositivos móveis mostrando 5 métricas](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/pulse_mobile_home_revamp_multi_metrics.png)

### Adicionado em outubro de 2024

#### Alternar entre sites do Tableau Cloud

O alternador de sites agora está disponível para usuários que são membros de vários sites do Tableau Cloud.Para saber como alternar sites, consulte [Alterar configurações do aplicativo ou alternar sites](#Change).Para saber como facilitar a alternância entre os sites que você administra, consulte [Facilitar a troca de sites pelos usuários no Tableau Cloud](https://help.tableau.com/current/mobile/mobile-admin/pt-br/admin_mobile_sso.htm#switch).

### Adicionado em setembro de 2024

#### Personalizar a guia Pulse (somente Tableau+)

Agor,a você pode personalizar a guia Pulse classificando e agrupando métricas para encontrar facilmente aquelas que são mais importantes para você.Para obter mais informações, consulte [Personalize a guia Pulse](https://help.tableau.com/current/mobile/mobile-user/pt-br/tableau_mobile_interact.htm#sort).

### Adicionado em julho de 2024

#### Definir Pulse como a página inicial

Agora você pode definir a guia Pulse, Explorar ou Início como sua página inicial no Tableau Mobile.Para obter mais informações, consulte [Definir a página inicial](https://help.tableau.com/current/mobile/mobile-user/pt-br/tableau_mobile_explore.htm#start).

#### Alterar o filtro de tempo nas métricas

Ao visualizar uma métrica que você segue, agora você pode ajustar o filtro de tempo para ver dados de diferentes períodos.Para obter mais informações, consulte [Ajustar filtros para métricas](https://help.tableau.com/current/mobile/mobile-user/pt-br/tableau_mobile_interact.htm#time-filter).

### Adicionado em junho de 2024

#### Lembrete do Tableau Pulse

Já se esqueceu de verificar seus dados?O Tableau Mobile agora envia um lembrete quando você não abriu recentemente o Tableau Pulse, para que você nunca perca uma informação.Você pode ativar ou desativar esse lembrete ajustando as configurações de notificação do seu dispositivo para o Tableau Mobile.

Adicionado em março de 2024

#### Acompanhe seus dados e descubra informações com o Tableau Pulse

O Tableau Pulse agora está disponível para todos os sites do Tableau Cloud.No Tableau Mobile, você verá as métricas do Tableau Pulse que segue, proporcionando acesso a informações personalizadas quando estiver em trânsito.Para obter mais informações, consulte [Manter-se atualizado com suas métricas do Tableau Pulse](https://help.tableau.com/current/mobile/mobile-user/pt-br/tableau_mobile_interact.htm#pulse).Observe que para acessar o Tableau Pulse no Tableau Mobile, seu administrador precisa ativar o Tableau Pulse para seu site.

Adicionado em janeiro de 2024

#### Experimente o Tableau Pulse beta

O Tableau Pulse já está disponível em versão beta para Tableau Mobile.Com o Tableau Pulse, você pode acompanhar as métricas que segue, descobrir informações e obter respostas para perguntas sobre seus dados.Para obter mais informações, consulte [Manter-se atualizado com suas métricas do Tableau Pulse](https://help.tableau.com/current/mobile/mobile-user/pt-br/tableau_mobile_interact.htm#pulse).

Adicionado em março de 2023

#### Mude seu tema para o modo escuro

Adicionamos um novo tema de modo escuro ao Tableau Mobile.Para ativar o modo escuro, selecione Configurações > Tema.Escolha entre o padrão do sistema, que respeitará sua preferência pelo modo escuro se definido no nível do sistema, modo claro e modo escuro.

![Configurações de tema](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/mobile_dark_mode.png)

#### Interagir com dados subjacentes

Ao visualizar os dados subjacentes de uma visualização no Tableau Mobile, você obtém uma tabela interativa que pode ser filtrada por campo.Para visualizar os dados subjacentes, nas ações (…) em uma exibição, selecione Baixar > Dados.

As opções para Exibir dados no Tableau Mobile são as mesmas do Tableau Cloud ou Tableau Server, mas otimizadas para uma tela móvel.Você deve estar conectado ao Tableau Cloud ou Tableau Server versão 2023.1 ou posterior para ver a nova experiência Exibir dados.Para obter informações sobre os dados mostrados por Exibir dados e como personalizá-los, consulte [Exibir dados subjacentes](https://help.tableau.com/current/pro/desktop/pt-br/inspectdata_viewdata.htm).

Adicionado em outubro de 2022

#### Uma maneira mais rápida de abrir links

Agora, ao abrir um link para uma exibição ou métrica, você terá automaticamente a opção de fazer login no site relevante antes de ser direcionado ao conteúdo.Anteriormente, se você não estivesse conectado, veria um erro e precisava entrar manualmente no site.Para obter mais informações, consulte [Abra links externos para exibições e métricas](https://help.tableau.com/current/mobile/mobile-user/pt-br/tableau_mobile_interact.htm#deep-links).

## Sobre o Tableau Mobile

O Tableau Mobile é o aplicativo complementar do Tableau Cloud e do Tableau Server, concedendo a você o acesso ao seu site do Tableau quando você estiver em trânsito.Disponível para Android e iOS, o Tableau Mobile permite interagir com o conteúdo em seu site e descobrir insights de dados, mesmo que você esteja offline.

![Tela inicial do celular](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/mobile_home.png)

O Tableau Mobile serve para exibir visualizações, mas não para criá-las.Para criar uma visualização, use Tableau Cloud ou Tableau Server em um navegador da Web.

### Obtenha o Tableau Mobile

[![Obter no Google Play](https://help.tableau.com/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/mobile_google_play.png)](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp)[![Baixar na loja de aplicativos](https://help.tableau.com/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/mobile_app_store.png)](https://apps.apple.com/br/app/tableau-mobile/id434633927)

Verifique as [Especificações técnicas do Tableau Mobile](https://www.tableau.com/pt-br/products/techspecs#mobile) para ver os requisitos do sistema operacional e da versão do Tableau.

## Fazer logon

Para usar o Tableau Mobile, você precisa entrar em uma conta do Tableau no Tableau Server ou no Tableau Cloud.Se você não tiver uma conta, poderá [se inscrever para uma avaliação do Tableau Cloud](https://www.tableau.com/pt-br/products/cloud-bi).

Antes de fazer logon, certifique-se de estar conectado à sua VPN corporativa, se necessário.Se você tiver problemas repetidos para fazer logon, entre em contato com o administrador do Tableau.A forma como você autentica pode variar de acordo com o ambiente do Tableau.

### Tableau Server versus Tableau Cloud

Usando um navegador da Web, visite seu site do Tableau.Para determinar se você está usando o Tableau Server ou o Tableau Cloud, compare a URL na barra de endereços aos exemplos a seguir.

- Um site no Tableau Server:`https://my-server/#/site/my-site/home`
- Um site no Tableau Cloud:`https://10az.online.tableau.com/#/site/my-site/home`

Você não pode entrar no Tableau Public (https://public.tableau.com) com o aplicativo Tableau Mobile.No entanto, pode visitar o [site do Tableau Public](https://public.tableau.com) usando um navegador móvel.

### Faça logon no Tableau Server

1. No Tableau Mobile, selecione Introdução, se você não vir a tela Entrar.
2. No campo URL do servidor, insira o endereço do Tableau Server.Comece com `https://` ou `http://` e termine antes do símbolo `/#`.Por exemplo, `https://my-server`.
    
    **Observação:** se você omite `https://` ou `http://` da URL, o Tableau Mobile tentará apenas conexões seguras (HTTPS).
    
    O HTTP não é usado quando você omite `http://`, porque falta verificação do servidor e a capacidade de manter as comunicações confidenciais.Se o servidor usar HTTP, você deve inserir `http://` no início da URL para se conectar a esse servidor.
    
    Você também pode ver uma lista de servidores personalizados adicionados pelo administrador.Selecione um desses servidores para fazer logon.
3. Selecione Conectar ao servidor.
    
    Você será levado para a tela de logon do servidor.Se não conseguir fazer logon, entre em contato com o administrador do Tableau para obter assistência.

### Faça logon no Tableau Cloud

1. No Tableau Mobile, selecione Introdução, se você não vir a tela Entrar.
2. Selecione Conectar ao Tableau Cloud.
3. Você será levado para a tela de logon do Tableau Cloud.Se não conseguir fazer logon, entre em contato com o administrador do Tableau para obter assistência.

## Alterar configurações do aplicativo ou alternar sites

1. Selecione o ícone de menu no canto superior esquerdo da tela.
2. Selecione Configurações para alterar os padrões do aplicativo.
    
    ![Abrindo as configurações do Tableau Mobile](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/tableau_mobile_settings.gif)
3. Selecione Alternar site e selecione o site para o qual deseja alternar.Se o site para o qual você deseja alternar não estiver listado, selecione Sair, em seguida, entre no novo site.
    
    ![Opção de menu Alternar site](/tableau/current/pt-br/mobile/mobile-user/pt-br/Img/tableau_mobile_site_switch.png)