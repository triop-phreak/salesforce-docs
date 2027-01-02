---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e004845de106606822433c0b0a44ec1757e2c899818e51cedffcbfdab9660b20
title: Exibição lenta
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-incidents-slow-view.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-slow-view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87e8c8d303699917b5393f2acfe29891802130ebb9c4764e6510b97f58e6cf4b
description: Understand and configure slow view incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Incidentes de exibições lentas

Os incidentes de _Exibição lenta_ são acionados quando qualquer solicitação de exibição demora muito para carregar.

Por padrão, um incidente de exibição lenta acionará um aviso se qualquer solicitação de exibição tiver pelo menos 1 minuto para ser carregada.

## Configurar limites de incidentes de exibição lenta

Para definir os limites para incidentes de consulta lenta, no menu **Administração,** selecione **Configuração** e acesse a guia **Incidentes.**

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Chave</th><th>Obrigatório?</th><th>Descrição</th></tr></thead><tbody><tr><td><b>Gravidade</b></td><td>Obrigatório</td><td><p>Consulte <a href="https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-index-incidents.htm#incident-severity-levels">Nível de severidade do incidente</a>.</p></td></tr><tr><td><b>Duração</b></td><td>Obrigatório</td><td>A duração mínima para que uma consulta seja considerada lenta. Valores em segundos.</td></tr><tr><td><b>Usuários do Tableau</b></td><td>Obrigatório</td><td><p>Esse limite pode ser aplicado a usuários específicos quando eles fazem solicitações de visualização ou para todos os usuários. O padrão é <b>Todos os usuários</b>.</p></td></tr><tr><td><b>Conteúdo</b></td><td>Obrigatório</td><td><p>O conteúdo inclui pastas de trabalho e exibições. Este limite pode ser aplicado a uma única exibição ou a todas as exibições. Se uma pasta de trabalho for especificada, o limite será aplicado a todas as exibições nessa pasta de trabalho. Para especificar uma exibição, use a URL de compartilhamento. Para obter mais informações, consulte <a href="https://help.tableau.com/current/pro/desktop/pt-br/embed_structure.htm">Como as URLs de exibição são estruturadas</a>.<br>Você também pode excluir certas exibições ou pastas de trabalho especificando exceções.</p><p>O padrão é <b>Todas as exibições╡</b></p></td></tr></tbody></table>

Somente um incidente é criado por solicitação de exibição. O Resource Monitoring Tool avalia todos os gatilhos de incidentes e, se vários gatilhos corresponderem a uma solicitação de exibição específica, os gatilhos são classificados em ordem de prioridade e especificidade. O gatilho de classificação mais alta é usado para criar o incidente.

Por exemplo, um gatilho com gravidade crítica é classificado mais alto do que gravidade de aviso.