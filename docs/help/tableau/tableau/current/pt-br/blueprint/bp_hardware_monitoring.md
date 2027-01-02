---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 634d3f3c18b6b6fe0fc068badf620ef685681dc635e919e7c192556ca20b58a2
title: Monitoramento de hardware
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_hardware_monitoring.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_hardware_monitoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 953619a5bc41a80857751555447247bcf8656cc32ae3e1690ce629a9aa775393
description: Blueprint guidance on routinely monitoring the hardware underlying Tableau Server for capacity and reliability.
---
[Pular para o conteúdo principal](#main-content)

# Monitoramento de hardware

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

A confiabilidade e o bom desempenho de qualquer aplicativo dependem do hardware em que ele é executado. É importante que a infraestrutura subjacente da implantação do Tableau Server seja monitorada rotineiramente quanto a restrições de capacidade para evitar sobrecarregar o sistema, quer sejam servidores físicos ou máquinas virtuais, no local ou na nuvem. Os administradores de sistemas devem monitorar a CPU, o uso de memória, E/S de armazenamento, o espaço de armazenamento e a utilização de largura de banda da rede.

## Tableau Server

A partir da versão 2019.3, a [Resource Monitoring Tool](https://help.tableau.com/current/server/pt-br/rmt-intro.htm), licenciada como parte do [Tableau Advanced Management](https://help.tableau.com/current/server/pt-br/itm_intro.htm), fornece uma visão abrangente da integridade do Tableau Server usando uma interface de usuário da Web para todos os seus recursos. O [agente da Resource Monitoring Tool](https://help.tableau.com/current/server/pt-br/rmt-concepts.htm#agent-service) é executado em cada um dos nós no cluster do Tableau para monitorar a utilização, o desempenho e a atividade de hardware. Os dados são então reunidos no [Servidor principal da Resource Monitoring Tool](https://help.tableau.com/current/server/pt-br/rmt-concepts.htm#master-service). Processador, memória, fila de disco e rede são amostrados usando o WMI várias vezes por segundo para produzir médias. Um evento de queda do sistema, que é registrado como crítico, é monitorado em um intervalo de pesquisa de 15 segundos por padrão e segue uma regra de três ocorrências. Se o status for offline ou o sistema não responder dentro de 30 segundos por três intervalos consecutivos de pesquisa, um incidente crítico será criado. Para mais informações, consulte [Desempenho](https://help.tableau.com/current/server/pt-br/rmt-charts.htm#performance) e [Queda do sistema](https://help.tableau.com/current/server/pt-br/rmt-incidents-environment-down.htm).

![Visão geral de ambientes da Resource Monitoring Tool do Tableau.](/tableau/current/pt-br/blueprint/pt-br/Img/rmt-charts-environment-overview-performance.png)

PRÁTICA RECOMENDADA SUGERIDA:

Para garantir espaço de manobra suficiente e reduzir a probabilidade de restrições de recursos, calcule os seguintes valores com base nas especificações do seu hardware e defina os [Limites de incidente de hardware](https://help.tableau.com/current/server/pt-br/rmt-incidents-hardware.htm) da Resource Monitoring Tool da seguinte forma:

- CPU acima de 80% por 5 minutos
- Memória disponível abaixo de 25%
- Disponibilidade de disco abaixo de 20%

Dependendo da abordagem de monitoramento da sua empresa, o monitoramento de hardware pode ser feito com um serviço de monitoramento corporativo baseado em agente ou com o [PerfMon](https://help.tableau.com/current/server/pt-br/perf_collect_perfmon.htm) no Windows ([pasta de trabalho de amostra](https://help.tableau.com/current/server/pt-br/perf_analyze_sample_workbook.htm)). Administradores do Linux usarão as ferramentas sysstat ou vmstat para coletar dados a serem analisados em uma pasta de trabalho semelhante à versão do Windows. Se sua implantação for em plataformas virtuais, como VMware, HyperV ou Citrix, ou na nuvem pública, incluindo [AWS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring_ec2.html) (CloudWatch), [Microsoft Azure](https://docs.microsoft.com/en-us/azure/virtual-machines/windows/monitor) (Azure Portal), e [Google Cloud Platform](https://cloud.google.com/products/management/) (Google Stackdriver), essas plataformas têm seus próprios utilitários para monitorar a integridade de suas máquinas virtuais. Em geral, essas ferramentas incluem suporte para o monitoramento automático da sua infraestrutura e para o envio de alertas quando os limites predefinidos de 75-85% de utilização são excedidos.

Como alternativa, o [TabMon](https://github.com/tableau/TabMon) é uma ferramenta de monitoramento de cluster de código aberto disponível gratuitamente no Tableau Server. O TabMon fornece dados de saída estruturados que podem ser analisados com o Tableau Desktop. Para mais informações, assista a [um tour pela pasta de trabalho de amostra do TabMon](https://www.youtube.com/watch?v=62fZ3py0ZDA), que mostra como monitorar a CPU, o uso de memória, E/S de armazenamento, o espaço de armazenamento e a largura de banda da rede no nível de processo do Tableau Server. Essas informações ajudarão você a entender quando escalonar o Tableau Server. No arquivo TabMon.config, você deve monitorar a cada 300 segundos e manter os dados por intervalos de 30 dias para gerenciar o tamanho do banco de dados.

## Tableau Cloud

Um dos benefícios do Tableau Cloud é o fato de ele ser gerenciado e otimizado pela Tableau por ser uma plataforma de análise SaaS. Se você estiver se conectando a dados armazenados localmente, a disponibilidade e a atividade do Tableau Bridge devem ser monitoradas. Como administrador de site, você pode monitorar o cliente Tableau Bridge de duas maneiras:

- [Monitorar o tráfego para fontes de dados](https://help.tableau.com/current/online/pt-br/adminview_bridge_datasources.htm) com conexão em tempo real usando a exibição administrativa interna
- [Monitorar o status do cliente na página de configurações do site](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm#understand-client-status)
- [Monitorar o desempenho de extração do Bridge](https://help.tableau.com/current/online/pt-br/adminview_bridge_extract.htm) usando a exibição administrativa interna
- Configurar proprietários de fonte de dados para notificações de atualização de extração

É importante observar que os proprietários das fontes de dados são os usuários que recebem e-mails quando as fontes de dados falham. Isso é especialmente relevante no modelo gerenciado centralmente, porque os proprietários dos clientes Bridge são os administradores de site e geralmente é necessário envolvê-los quando ocorrem problemas e estes precisam ser solucionados. Como não serão notificados automaticamente, os proprietários da fonte de dados que não são proprietários do cliente Bridge geralmente configuram o encaminhamento automático de e-mail para os administradores de site para mantê-los atualizados sobre os problemas.

Como um publicador de fonte de dados, se você acredita que uma extração está demorando muito tempo, há várias coisas que você pode fazer para solucionar o problema. Uma atualização de extração por meio do Bridge possui dois componentes: obter as extrações localmente com o Bridge e, em seguida, enviar essa extração para o Tableau Cloud e torná-la disponível. Para isolar a causa potencial do problema, pode ser prudente fazer a mesma extração no Tableau Desktop e comparar a duração da extração com o tempo que o Bridge leva para fazer uma extração. Quaisquer anomalias devem ser relatadas ao seu contato da Tableau para revisão e suporte.