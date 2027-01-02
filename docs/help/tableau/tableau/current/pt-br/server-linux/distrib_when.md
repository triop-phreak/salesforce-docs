---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2e8425d6dad8267bbd82c925fe912324f7b85705493e2db08a618587b6294e1
title: Quando adicionar nós e reconfigurar
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/distrib_when.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/distrib_when.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f5f08edad9ffda34862e3cac4f57dbc0d7056d97d8d3065db09ba69a9957b774
description: Guidelines for when to add nodes or reconfigure Tableau Server as needs grow.
---
[Pular para o conteúdo principal](#main-content)

# Quando adicionar nós e reconfigurar

O Tableau Server pode ser dimensionado horizontal e verticalmente, conforme o aumento dos seus requisitos e necessidades. Veja algumas diretrizes que ajudam a perceber se está na hora de adicionar nós ao sistema, reconfigurar o servidor, ou ambos:

- **Mais de 100 usuários simultâneos**: se sua implantação tiver um grande número de usuários (mais de 100 visualizadores simultâneos), é importante ter processos VizQL suficientes, mas nem tantos a ponto de exceder a capacidade do hardware para lidar com eles. Além disso, habilitar a opção [Conta de usuário convidado](https://help.tableau.com/current/server-linux/pt-br/maintenance_set.htm) do Tableau Server aumenta o número de possíveis visualizadores simultâneos para além da lista de usuários que você acha que tem. A exibição administrativa pode ajudar a fazer essa medição. Para obter mais informações, consulte [Ações por usuário específico](https://help.tableau.com/current/server-linux/pt-br/adminview_user.htm).
- **Uso intenso de extrações e atualizações de extração frequentes**: as extrações podem consumir muitos recursos da memória e da CPU. Não há uma medida que qualifique um site como grande consumidor de extrações. Ter apenas algumas extrações extremamente grandes pode colocar seu site nessa categoria, como se você tivesse muitas extrações pequenas. Os sites em que extrações são frequentemente atualizadas (por exemplo, várias vezes ao dia) são geralmente ajudados pela maior ênfase no processo em segundo plano, que lida com tarefas de atualização. Use a exibição administrativa [Tarefas em segundo plano para extrações](https://help.tableau.com/current/server-linux/pt-br/adminview_backgrnd.htm) para ver sua taxa atual de atualizações. Os sites com uso intenso de extrações aproveitam o isolamento do processo do Processador em segundo plano em sua própria máquina. Para obter mais informações, consulte a configuração de dois nós no tópico [Configurações de linha de base recomendadas](https://help.tableau.com/current/server-linux/pt-br/server_baseline_config.htm#two-node).
- **Ambientes com uso intenso de consultas**: caso esteja experienciando baixo desempenho de consulta em pastas de trabalho que usam extrações, isolar os nós que lidam com consultas em extrações dos processos VizQL pode aprimorar o desempenho. Para obter mais informações, consulte [Otimizar para ambientes - com muitas consultas de extração](https://help.tableau.com/current/server-linux/pt-br/perf_tuning_long_queries_for_extracts.htm).
- **Tempo de inatividade potencial**: se seu sistema de servidores for considerado essencial e exigir um alto nível de disponibilidade, você poderá configurá-lo de forma que haja redundância para os processos do servidor que identificam extrações, o repositório e o gateway.