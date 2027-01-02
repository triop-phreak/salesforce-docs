---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad2673e94491ee7f4a5272cd218e788c49d1a8a5d80e677befc41998aa88f11f
title: Suspender automaticamente as atualizações de extração para pastas de trabalho inativas e fontes de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/extract_auto_suspend.md
canonical_url: https://help.tableau.com/current/online/pt-br/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fac1e15e38537de6b951fbee9f4a58cafe260f009286ab7f4ea50ab3f8524a26
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[Pular para o conteúdo principal](#main-content)

# Suspender automaticamente as atualizações de extração para pastas de trabalho inativas e fontes de dados

Para economizar recursos, o Tableau pode suspender automaticamente as tarefas de atualização de extração para pastas de trabalho inativas e fontes de dados publicadas.Este recurso se aplica apenas a atualizações de extração completas e só se aplica a tarefas de atualização que são executadas com mais frequência do que semanalmente.

Não se aplica a:

- Atualizações incrementais de extração
- tarefas de atualização semanais ou menos frequentes do que semanais
- fontes de dados publicadas sendo atualizadas pelo Bridge.

As tarefas de extração e atualização de uma pasta de trabalho inativa são suspensas após a pasta de trabalho ficar inativa por 32 dias.

**Observação:** o suporte para suspensão automática de atualizações de extração para fontes de dados está disponível a partir da versão de julho de 2023 do Tableau Cloud.

Para uma pasta de trabalho, se algum dos eventos a seguir ocorrer, o temporizador de contagem regressiva de inatividade da pasta de trabalho será reiniciado.

- Exibição das planilhas da pasta de trabalho
- Ter qualquer alerta ou assinatura orientada por dados na pasta de trabalho
- Download da pasta de trabalho
- Mover a localização da pasta de trabalho ou o proprietário

Para uma fonte de dados publicada, qualquer evento que busque os dados da fonte de dados fará com que seu cronômetro de contagem regressiva de inatividade seja redefinido.Esses incluem:

- Carregamento de uma exibição de pasta de trabalho conectada à fonte de dados
- Visita à página Ask Data da fonte de dados
- Tableau Desktop conectando-se à fonte de dados
- Na criação na Web, abrir uma pasta de trabalho que usa uma fonte de dados publicada, mesmo sem publicar a pasta de trabalho
- Execuções de fluxo do Tableau Prep (incluindo execuções agendadas do Prep Conductor) que usam uma fonte de dados como entrada de fluxo
- Um resumo de métrica do Tableau Pulse ou exibição de usuário que está usando uma fonte de dados publicada
- Atualizações “Executar agora” acionadas pelo usuário de uma fonte de dados

## Notificações

Notificações por e-mail são enviadas para o proprietário da pasta de trabalho ou fonte de dados nos seguintes momentos:

- Três dias antes da agenda de atualização da extração ser suspensa
- Quando a agenda de atualização da extração estiver suspensa

## Retomar atualizações de extração suspensas

As atualizações de extração suspensas não serão retomadas automaticamente se alguém usar a pasta de trabalho.Isso deve ser feito manualmente por um administrador do site.

Para visualizar e retomar as atualizações de extração que foram suspensas:

1. Entre em um site como administrador e clique em **Tarefas**.
2. Clique na guia **Atualizações de extração**.
3. Selecione um ou mais itens.
4. No menu **Ações**, selecione **Retomar**.