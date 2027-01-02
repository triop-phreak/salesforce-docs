---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2aeab84f62d2798d138a76c40894a92fa3f55a770ef42d1422f0b764cc2b807
title: Obter alertas do Tableau Pulse
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/pulse_alerts.md
canonical_url: https://help.tableau.com/current/online/pt-br/pulse_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32225b0878ab524c373dd9152ea16a7b669a0f8a121d74d92fb0fd2a584f07ba
description: Get Tableau Pulse alerts when important changes happen to metrics that you follow.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Obter alertas do Tableau Pulse

O Tableau Pulse faz um alerta quando uma métrica que você acompanha ultrapassa um intervalo de limite desfavorável ou tem uma nova tendência desfavorável. Esses alertas aparecem em seus e-mails e resumos do Slack e são enviados como notificações móveis para que você não perca alterações importantes em seus dados. Se você tiver sua frequência de resumo definida como semanal ou mensal, o Tableau Pulse enviará um e-mail e uma mensagem do Slack com os alertas encontrados em dias em que você não receber um resumo.

## Como o Tableau Pulse identifica alertas

Uma vez a cada 24 horas, o Tableau Pulse verifica novos alertas. Essa verificação ocorre ao mesmo tempo em que o Tableau Pulse gera e-mails e resumos do Slack. Se um alerta de limite ou tendência for encontrado, um alerta será incluído no resumo desse dia. Se você não estiver agendado para receber um resumo nesse dia, o Tableau Pulse enviará um e-mail de alerta e uma mensagem do Slack. Essas mensagens fora do ciclo são enviadas na mesma hora do dia em que os resumos são normalmente enviados. Um emblema de alerta também aparece nas próximas 24 horas no cartão de métrica afetado e na página Exploração de informações dessa métrica, até a próxima vez que o Tableau Pulse verificar alertas.

### Alertas de limite ultrapassado

Para métricas com um intervalo de limite desfavorável definido, o Tableau Pulse alerta quando o valor agregado da métrica ultrapassa o intervalo desfavorável. O valor agregado da métrica é o valor para todo o intervalo de tempo no qual a métrica tem escopo, como a soma de uma medida do mês. Esse valor agregado aparece na parte superior do cartão de métrica e na página Exploração de informações. Algumas métricas têm gráficos que mostram valores não cumulativos. Se um dos valores não cumulativos ultrapassar o intervalo de limite desfavorável, ele não acionará um alerta, a menos que essa alteração faça com que o valor agregado entre no intervalo desfavorável.

O Tableau Pulse notifica você somente quando a métrica ultrapassa inicialmente o intervalo desfavorável. Você não continuará a receber notificações enquanto o valor permanecer no intervalo desfavorável. No entanto, se o valor agregado voltar para um intervalo favorável e, em seguida, ultrapassar novamente um intervalo de limite desfavorável, você receberá outro alerta.

### Alertas de mudança de tendência

A plataforma de informações do Tableau Pulse monitora métricas para detectar alterações importantes nos dados. O alerta de alteração de tendência é um dos tipos de informações que a plataforma de informações procura. Para obter mais detalhes sobre os tipos de informações do Tableau Pulse, consulte [A plataforma de informações e os tipos de informações no Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_insights_platform_insight_types.htm).

Um alerta de mudança de tendência será acionado se houver uma nova tendência desfavorável para uma métrica.

- Para se qualificar como nova, uma tendência precisa variar significativamente da tendência atual. Essa mudança pode ser a acentuação, achatamento ou reversão da tendência anterior.
- Deve haver um conjunto de sentimentos na definição da métrica para determinar se o valor subindo ou descendo é desfavorável.
- A alteração de tendência deve ocorrer em pelo menos três períodos. Uma mudança de um único dia de uma direção favorável para uma desfavorável não constitui uma tendência.

O Tableau Pulse alerta apenas no dia em que a tendência é identificada inicialmente. Você não continuará a receber alertas enquanto a mesma tendência continuar. Como a plataforma de informações leva em consideração padrões em seus dados ao identificar tendências, você não recebe alertas sobre mudanças sazonais esperadas.

Em uma página de métrica, selecione o selo de alteração de tendência e, em seguida, selecione Ir para informação para ver detalhes sobre a tendência.

![Selo de mudança de tendência](/tableau/current/pt-br/online/pt-br/Img/pulse_trend_change_badge.png)

Explore o gráfico para obter informações e ver os pontos de dados que compõem a tendência desfavorável.

![Gráfico de mudança de tendência](/tableau/current/pt-br/online/pt-br/Img/pulse_trend_change_chart.png)

## Ver novos alertas

Os alertas aparecem em e-mails e no Slack, nas métricas que você segue, e como notificações móveis.

<table class="table--plain"><thead><tr><th width="30%">Local</th><th>Descrição do alerta</th></tr></thead><tbody><tr><td>Resumos de e-mail e Slack</td><td>Os alertas são listados no topo do seu resumo. Os alertas exibidos em um resumo são aqueles que foram encontrados no momento em que o resumo foi gerado. Os alertas não são agregados em resumos semanais ou mensais.</td></tr><tr><td>E-mail e Slack</td><td>Se o Tableau Pulse encontrar alertas em um dia que você não está agendado para receber um resumo, você receberá um e-mail e uma mensagem do Slack com esses alertas.</td></tr><tr><td>Página inicial do Tableau</td><td>Os alertas aparecem no centro de alertas do Tableau Pulse, na parte superior da página inicial. Os alertas aparecem por 24 horas, até a próxima vez que o Tableau Pulse verificar novas tendências desfavoráveis.<p><img src="https://help.tableau.com/current/online/pt-br/Img/pulse_homepage_alert_center.png" alt="Central de alertas do Tableau Pulse"></p><p>Os emblemas de alerta também aparecem nas métricas que você segue. Você não vê alertas enquanto navega ou pesquisa métricas que não está seguindo.</p></td></tr><tr><td>Tableau Mobile</td><td>Você receberá uma notificação móvel para um alerta se o Tableau Mobile estiver em execução no seu dispositivo. Se você sair completamente do aplicativo Tableau Mobile, não receberá nenhuma notificação. Para desativar a notificação no seu dispositivo móvel, ajuste as configurações de notificação do seu dispositivo para o Tableau Mobile.</td></tr></tbody></table>

## Desativar alertas de uma métrica

Receba alertas de todas as métricas que segue. Você pode desativar alertas de métricas individuais.

1. Abra a métrica da qual deseja desativar alertas.
2. Selecione o menu de ações (⋯) e, em seguida, selecione Desativar alertas.

Para ativar os alertas novamente, selecione o menu de ações e, em seguida, selecione Ativar alertas.

## Controlar se o Tableau Pulse verifica se há alterações de limite e de tendência

Não há uma configuração separada para alertas no Tableau Pulse. Se uma métrica tiver um intervalo de limite desfavorável definido, o Tableau Pulse vai alertar quando essa métrica ultrapassar o intervalo desfavorável.

A configuração de informações do Alerta de mudança de tendência controla se o Tableau Pulse gera informações para novas tendências e se novas tendências desfavoráveis são mostradas como alertas para seguidores. Para saber como desativar os tipos de informações, consulte [Configurar informações](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#configure-insights).

Se você desativar esse tipo de informação em uma definição de métrica, as alterações serão aplicadas a todas as métricas baseadas nessa definição. A configuração também desativa as informações de tendências na página Exploração de informações de uma métrica. Não há como desligar o alerta sem desligar a informação.

Desativar o tipo de informação não remove imediatamente o alerta das métricas impactadas. Os alertas serão removidos na próxima vez que o Tableau Pulse verificar alertas e gerar resumos, o que pode levar até 24 horas.