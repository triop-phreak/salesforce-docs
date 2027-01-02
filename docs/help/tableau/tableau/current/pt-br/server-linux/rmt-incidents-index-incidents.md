---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 338463c9830322e219f5f31461d78005219177ea33e75cf5995372ed8320f693
title: Resource Monitoring Tool do Tableau - Incidentes
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-incidents-index-incidents.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-index-incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41aea02756f1e263b21a4cecce9313bad1e469c6784f21b4658bf0f0e1064f13
description: Understand system-defined and configurable incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Resource Monitoring Tool do Tableau - Incidentes

Os incidentes são relatados para eventos que são incomuns e podem exigir atenção humana. Eles podem ser configurados para uma variedade de eventos em nível global ou podem ser personalizados para cada ambiente.

Para ver os incidentes atuais relatados para um ambiente, depois de selecionar um ambiente, no menu Incidentes, selecione Todos os incidentes para ver uma lista de todos os incidentes registrados e relatados.

Você também pode receber uma notificação por e-mail ou Slack, dependendo de suas configurações de notificações. Para saber mais sobre como funcionam as notificações, veja [Notificações](https://help.tableau.com/current/server-linux/pt-br/rmt-config-configGui.htm#notifications).

Geralmente, você pode categorizar os incidentes em dois tipos:

1. Incidentes que são definidos por padrão e não podem ser alterados. Vamos nos referir a eles como “ **incidentes definidos pelo sistema**”.
2. Incidentes que podem ser configurados por você. Vamos nos referir a eles como “**incidentes configuráveis**”.

Todos os incidentes têm um nível de gravidade de incidente. O nível de gravidade é algo que é especificamente definido. Para incidentes definidos pelo sistema, Resource Monitoring Tool define os níveis de gravidade e, para incidentes configuráveis, você define o nível de gravidade dependendo do que é certo para seu ambiente.

Aqui está a lista de níveis de gravidade:

| Nível de severidade | Chave | Descrição |
| --- | --- | --- |
| Informações | `information` | Quando você deseja ser informado de um incidente que não cause interrupção do serviço. |
| Aviso | `warning` | Incidentes que causam possíveis interrupções de serviço. |
| Crítico | `critical` | Incidentes que causam grande interrupção do serviço ou o serviço está totalmente fora do ar. |

## Incidentes definidos pelo sistema

Veja a seguir uma lista de incidentes do sistema que são definidos por padrão e não podem ser alterados.

<table class="simple-table"><thead><tr class="header"><th style="text-align: left;">Incidente</th><th style="text-align: left;">Nível do incidente</th><th style="text-align: left;">Descrição</th></tr></thead><tbody><tr class="odd"><td style="text-align: left;">Agente inativo</td><td style="text-align: left;"><p><code>warning</code></p></td><td style="text-align: left;">Um incidente é registrado e relatado quando um ou mais Agentes estão inativos, e o Servidor RMT não consegue se comunicar com o Agente.</td></tr><tr class="odd"><td style="text-align: left;">Agente não licenciado</td><td style="text-align: left;"><code>critical</code></td><td style="text-align: left;"><p>Isso pode acontecer se o Tableau Server não estiver devidamente licenciado para usar a Resource Monitoring Tool do Tableau, ou devido a problemas de conexão. Para obter mais informações sobre as possíveis causas, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-agents-unlicensed.htm" class="xref">Incidentes de agente</a></p></td></tr><tr class="even"><td style="text-align: left;">Ambiente inativo</td><td style="text-align: left;"><code>critical</code></td><td style="text-align: left;">Um incidente é registrado e relatado quando o Tableau Server está off-line.</td></tr></tbody></table>

## Incidentes configuráveis

Esses incidentes podem ser configurados com base nas características do seu ambiente e nas prioridades organizacionais. A seguir estão os eventos que você pode configurar níveis de gravidade e/ou limites. Os links fornecem mais detalhes sobre o que você pode configurar para cada um dos eventos.

- [Incidentes de falha de extração](https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-extract-failure.htm)
- [Incidentes de hardware](https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-hardware.htm): inclui uso de CPU e memória, disponibilidade de memória, espaço em disco e comprimento da fila de disco.
- [Incidentes de Hyper Spooling](https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-hyper-spooling.htm)
- [Incidentes de consulta lenta](https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-slow-query.htm)
- [Incidentes de exibições lentas](https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-slow-view.htm)

Para configurar incidentes em nível global:

1. No menu Admin, selecione Configuração global.
2. Na guia Incidentes, configure o limite e os níveis de gravidade dos incidentes.

As configurações globais são aplicadas a ambientes existentes ou a quaisquer novos ambientes criados, a menos que estejam usando limites personalizados.

## Outros artigos nesta seção