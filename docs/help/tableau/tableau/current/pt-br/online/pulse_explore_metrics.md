---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89f71f7a1f98c9866c6a61cbc3c34ffb5c9a135ac10484a49fdc78e7a3fa6094
title: Explorar métricas com o Tableau Pulse
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/pulse_explore_metrics.md
canonical_url: https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a437c0194dcfde0997c343de58b7729606825cae3c02e6b33abd3f03e0ff0ef1
description: Explore Tableau Pulse metrics, adjust time ranges, apply filters, and follow metrics.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Explorar métricas com o Tableau Pulse

O Tableau Pulse permite que você tome decisões baseadas em dados diretamente no seu fluxo de trabalho, enviando informações sobre as métricas que você segue.Por exemplo, se você gera relatórios regularmente sobre uma métrica, o Tableau Pulse pode enviar informações sobre alterações importantes em seus dados.Com o Tableau Pulse, os usuários que têm funções de site Creator, Administrador de site Explorer ou Explorer (pode publicar) podem criar uma definição de métrica que forneça os metadados para todas as métricas relacionadas.Todos os usuários podem acompanhar e interagir com métricas, que usam a definição principal, além de filtros opcionais para definir o escopo dos dados para diferentes públicos e finalidades.Quando você segue uma métrica, as informações sobre seus dados são entregues diretamente onde você está trabalhando – por e-mail ou Slack.

Cada resumo inclui informações contextuais sobre as métricas que você segue, e você pode explorar métricas individuais para obter mais informações.Para saber mais sobre a IA no Tableau, consulte [IA generativa do Einstein para o Tableau](https://help.tableau.com/current/tableau/pt-br/about_tableau_gai.htm).

## Introdução ao Tableau Pulse

1. Na página inicial do Tableau Cloud, expanda o painel esquerdo e escolha Pulse.
2. No Tableau Pulse, [Criar métricas com o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm), se as métricas ainda não tiverem sido criadas.
3. Use a barra de Pesquisar ou Navegar pelas métricas para encontrar métricas existentes e escolha Seguir para começar a receber informações sobre métricas específicas.
4. No menu Mais ações (...) de um cartão de métrica, você pode gerenciar seguidores, ver detalhes ou visualizar métricas relacionadas (métricas que compartilham uma definição de métrica principal, mas têm filtros ou contextos de tempo diferentes).

Para obter uma explicação detalhada e um exemplo de como funcionam as definições de métricas e trabalho de métricas, consulte [Definições de métrica e métricas](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#Metric).

## Explorar métricas detalhadamente, ajustar o intervalo de tempo ou aplicar filtros

Na página Exploração de informações, você pode entender rapidamente a métrica, incluindo:

- O valor da métrica atual.
- A variação percentual em relação ao período anterior que está sendo comparado.
- Filtros aplicados à definição da métrica.
- E informações sobre essa métrica.

Na página de métricas, escolha Filtrar para alterar o período que está sendo analisado.Você também pode ajustar os valores filtrados aplicados à métrica.

Todos os usuários podem ajustar os valores do filtro e seguir diferentes métricas com base na mesma definição.Quando um usuário segue uma métrica, o período e as seleções de filtro são preservados em sua página inicial e nos resumos.

A Visão geral mostra um gráfico de linhas do desempenho da sua métrica, incluindo a direção da tendência da métrica.Passe o mouse sobre diferentes pontos do gráfico de linhas para ver o valor da métrica em diferentes momentos.

![A página Exploração de informações mostrando um gráfico de linhas das vendas da Superloja.](/tableau/current/pt-br/online/pt-br/Img/pulse_explore_insights.png)

Discriminação mostra como diferentes valores em sua métrica estão contribuindo para o valor total.E você pode escolher a dimensão pela qual verá sua métrica dividida.Por exemplo, esta métrica exibe Região por padrão, mas você também pode dividir a métrica por Gerente Regional ou Segmento.

![A guia Breakdown (Detalhamento) mostrando um gráfico de barras das vendas da Superloja por região.](/tableau/current/pt-br/online/pt-br/Img/pulse_breakdown.png)

Se houver uma meta ou um limite de fonte de dados estabelecido na definição de uma métrica, você poderá ajustar os detalhes do gráfico para mostrar os dados da meta ou do limite para cada colaborador.Por padrão, o gráfico de detalhamento mostra uma comparação com os dados do período anterior.A opção de detalhes do gráfico não aparece para métricas com metas ou limites manuais definidos.

![Opções de detalhes do gráfico](/tableau/current/pt-br/online/pt-br/Img/pulse_chart_detail.png)

O Tableau Pulse fornece um caminho para explorar seus dados, trazendo à tona perguntas para cada informação detectada para uma métrica.À medida que você clica nas perguntas sugeridas sobre seus dados, as respostas são reveladas em gráficos fáceis de ler com informações sobre os dados subjacentes.

![Uma experiência guiada de perguntas e respostas com um gráfico de barras que mostra as principais vendas por gerente regional.](/tableau/current/pt-br/online/pt-br/Img/pulse_q_and_a.png)

Se você não encontrar a informação que procura, clique no ícone Perguntar à esquerda das perguntas disponíveis e insira uma nova pergunta sobre a métrica.Com base na sua pergunta, o Tableau Pulse procurará e classificará as correspondências semânticas das informações detectadas para a mesma métrica que você está investigando.Em seguida, ele lista uma pergunta para cada informação detectada.As configurações de filtro e os dados disponíveis para a métrica afetam as informações que o Tableau Pulse pode detectar.

Quando o Tableau Agent no Pulse estiver ativado no Tableau Pulse, você poderá ver perguntas sugeridas na página inicial do Tableau Pulse com base em métricas agrupadas por fonte de dados, definição ou intervalo de tempo.Selecionar uma pergunta leva você a uma página com insights principais, visualizações relevantes, referências de fontes e sugestões de perguntas de acompanhamento para ajudar você a ter mais detalhes.O Tableau Agent no Pulse é alimentado pela IA no Tableau, para que você possa fazer perguntas com suas próprias palavras para obter respostas em linguagem natural sobre seus dados.Para mais informações, consulte [Faça perguntas e descubra informações no Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_ask_discover_qa.htm).

## Siga as métricas

Siga uma métrica para acompanhá-la na página inicial do Tableau Pulse e nos resumos.Para obter informações sobre as métricas a seguir, consulte [Seguir métricas e gerenciar seguidores no Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_manage_followers.htm).

## Compartilhar métricas no Slack

Cole o link de uma métrica em uma mensagem direta, canal ou canvas do Slack, e a métrica é aberta para mostrar um instantâneo da métrica, o valor e a comparação da métrica, as principais informações e quaisquer alertas.Clique no instantâneo da métrica para ver mais detalhes sobre a métrica.No mesmo painel que os detalhes, a guia Conversas lista todos os tópicos públicos em que a métrica foi compartilhada no Slack.Para obter mais informações sobre a métrica, clique no link para abrir a métrica no Tableau.Você também pode selecionar o menu Mais ações (⋮) para acessar links diretos para definir uma meta ou limite ou gerenciar seguidores da métrica.

**Observação:** Para que uma métrica seja expandida, o espaço de trabalho do Slack em que você está compartilhando a métrica deve estar conectado ao seu site do Tableau.

### Como os filtros de usuário afetam as métricas compartilhadas

A imagem do instantâneo da métrica exibida na mensagem compartilhada reflete a métrica como você a vê.Se houver filtros de usuário nos dados, outros usuários do Slack verão sua exibição filtrada dos dados.Quando outra pessoa abre o painel de detalhes de uma métrica, o instantâneo da métrica é gerado com base nas permissões dessa pessoa.Se houver filtros de usuário e os filtros dessa pessoa forem diferentes dos seus filtros, o instantâneo da métrica pode ser diferente.

## Personalizar sua página inicial e resumos

Para personalizar a página inicial do Tableau Pulse, classifique, agrupe ou filtre as métricas.Classifique as métricas de acordo com o intervalo de tempo ou a data do acompanhamento.Agrupe métricas que compartilham uma definição de métrica ou uma fonte de dados.Filtre as métricas para mostrar apenas os favoritos.

1. Na página inicial do Tableau Pulse, selecione Classificar por ou Filtrar por.
2. Selecione como você deseja que suas métricas sejam filtradas ou classificadas, por exemplo, agrupadas por definição de métrica.
3. Na ordem de classificação, escolha Definir como ordem padrão para aplicar isso à sua página inicial do Tableau Pulse, à guia do Tableau Mobile Pulse, ao resumo do Slack e ao resumo por e-mail.Para filtrar as métricas que você recebe nos resumos, consulte [Gerenciar o resumo do Tableau Pulse](#manage-digest).

Você também pode silenciar as métricas do seu resumo de informações sem deixar de seguir a métrica.Seu resumo de informações aparece na parte superior da página inicial e nos resumos.Os cartões para métricas silenciadas ainda aparecem na página inicial do Tableau Pulse e nos resumos.

1. Abra a página inicial do Tableau Pulse.
2. Na métrica que deseja silenciar, selecione a opção Mais ações (três pontos verticais).
3. Selecione Silenciar no Resumo de informações.

Para desativar o som de uma métrica, localize-a na página inicial do Tableau Pulse e selecione a opção Mais ações (três pontos verticais).Em seguida, selecione Incluir no resumo de informações.

**Observação:** o resumo de informações é gerado quando você segue duas ou mais métricas.Se o resumo de informações não estiver gerando, siga mais métricas ou ative o som das métricas seguidas.

## Gerenciar o resumo do Tableau Pulse

Você pode escolher os canais por onde receberá resumos do Tableau Pulse e com que frequência receberá resumos.Por padrão, os resumos são enviados semanalmente.Os resumos incluem informações sobre mudanças importantes em seus dados para que você possa se manter atualizado.

1. No Tableau Pulse, selecione o ícone do usuário no canto superior direito e selecione Preferências.
2. Escolha como deseja receber resumos (e-mail, Slack e Microsoft Teams).Se o administrador desativou os resumos de um determinado canal, não será possível ativar esse canal.
3. Escolha com que frequência você deseja receber resumos (diariamente, semanalmente ou mensalmente).
4. Escolha se deseja receber todas as métricas que você segue ou apenas as favoritas.Essa configuração afeta apenas os cartões de métricas que aparecem nos resumos.Você continua a receber alertas para todas as métricas que segue.
5. Selecione Salvar.

Os resumos por e-mail e Slack são enviados para o endereço de e-mail associado ao seu site do Tableau.Os resumos do Teams são enviados para a conta do Teams que foi mapeada para a sua conta do Tableau.Esse mapeamento é feito pelo administrador do Teams ao configurar o aplicativo Tableau para Microsoft 365.

Para receber resumos do Tableau Pulse no Slack, seu administrador deve primeiro [Integrar o Tableau com a área de trabalho do Slack](https://help.tableau.com/current/online/pt-br/slack_admin.htm).Você recebe resumos do Tableau Pulse automaticamente no aplicativo Tableau para Slack.Esses resumos aparecem na guia Mensagens do aplicativo do Tableau para Slack.Para experimentar tudo o que o Tableau App para Slack tem a oferecer (como pesquisar e compartilhar visualizações e receber notificações), você deve conectar o aplicativo Tableau para Slack ao seu site do Tableau.Para obter mais informações sobre o aplicativo do Tableau para Slack, consulte [Receber notificações, pesquisar e compartilhar usando o aplicativo Tableau para Slack](https://help.tableau.com/current/online/pt-br/slack_tableau.htm).

Para receber resumos do Tableau Pulse no Microsoft Teams, seu administrador deve primeiro configurar o aplicativo Tableau para Microsoft 365.Além disso, é necessário abrir o aplicativo Tableau pelo menos uma vez e seguir pelo menos uma métrica para receber resumos.Esses resumos aparecem na guia Atividade do aplicativo Tableau para Microsoft Teams.Para obter informações sobre como acessar o aplicativo Tableau no Teams, consulte [Usar o aplicativo Teams](https://help.tableau.com/current/online/pt-br/teams_explore.htm#explore).Para obter informações sobre como configurar o aplicativo como administrador, consulte [Configurar o aplicativo Tableau para Microsoft 365](https://help.tableau.com/current/online/pt-br/teams_set_up.htm).

## Solução de problemas do Tableau Pulse

O Tableau Pulse está disponível somente no Tableau Cloud.Se você não tiver informações geradas pela IA nos resumos do Tableau Pulse, talvez o administrador não tenha ativado esses recursos no seu site.Para obter mais informações, consulte [Configurar seu site para o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm).

Confirme se os seus canais preferidos (e-mail, Slack e Microsoft Teams) estão ativados para receber seu resumo do Tableau Pulse.Os resumos por email e Slack são enviados para o endereço de e-mail associado à sua conta do Tableau.Se você não estiver recebendo seu resumo, verifique o endereço de e-mail associado à sua conta.Os resumos de e-mail do Tableau Pulse poderão não ser formatados corretamente se você estiver usando determinados clientes de email, como Thunderbird ou versões mais antigas do Outlook.

Você também pode verificar suas preferências do Tableau Pulse para confirmar se seu resumo está sendo enviado na frequência desejada (diariamente, semanalmente ou mensalmente) via e-mail, Slack e Microsoft Teams.Se o resumo do Tableau Pulse não estiver pronto a tempo, você poderá visualizar suas métricas na página inicial do Tableau Pulse.

Se uma métrica que você seguiu não estiver mais no resumo ou na página inicial do Tableau Pulse, a métrica foi excluída.