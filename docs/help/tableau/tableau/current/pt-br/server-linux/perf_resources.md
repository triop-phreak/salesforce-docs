---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb67403ff21119faae26278ff04b39bb5ac84300fcf6a0a8739e934b1e0e56ec
title: Ferramentas de monitoramento de desempenho
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/perf_resources.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/perf_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 124496c557d4bd33cfb07d2ab44b2d69f4c3499b7937df4e3a07c5342bac1328
description: Overview of external tools for monitoring and tuning Tableau Server performance.
---
[Pular para o conteúdo principal](#main-content)

# Ferramentas de monitoramento de desempenho

Este tópico descreve os recursos externos que podem ser usados para monitorar e ajustar o desempenho.

O Tableau Server inclui várias ferramentas que você pode usar para monitorar o desempenho e a saúde do servidor. Para obter mais informações sobre essas ferramentas, consulte [Visão geral do monitoramento de desempenho](https://help.tableau.com/current/server-linux/pt-br/perf_monitor.htm).

**Isenção de responsabilidade**: este tópico inclui informações sobre produtos de terceiros e da comunidade compatíveis. Observe que, ainda que façamos todos os esforços para manter as referências ao conteúdo de terceiros e da comunidade precisas, as informações fornecidas aqui podem mudar sem aviso prévio. Para obter as informações mais atualizadas, consulte a documentação para os produtos referenciados aqui. Para saber mais sobre as ferramentas compatíveis da comunidade, consulte [Níveis de suporte para ferramentas de TI e de desenvolvedor](https://www.tableau.com/pt-br/support-levels-it-and-developer-tools).

- [TabJolt](https://github.com/tableau/tabjolt). Uma ferramenta de teste de carregamento e desempenho que você pode usar para entender como Tableau Server escala com suas cargas de trabalho, em seu ambiente, assim como para informar a escalabilidade e necessidades de capacidade. A seguir, alguns casos de uso principais para quando você usaria o TabJolt:
    
    - Para estabelecer uma linha de base para implementações de teste e desempenho do servidor, antes de transferi-las para ambientes de produção.
    - Em um Tableau Server novo, para ajudar a entender como o novo servidor escala em seu ambiente, especificamente para seu hardware e carga de trabalho?
    - Antes de atualizar para entender como a nova versão vai escalar em seu ambiente.
    - Para encontrar a melhor configuração de implantação de servidor, dado seu hardware, pastas de trabalho e ambientes.
- [Reprodutor](https://community.tableau.com/s/question/0D54T00000CWd7cSAD/replayer). Uma ferramenta que pode reproduzir o tráfego de usuário real baseado no log de um Tableau Server em qualquer outro servidor ou configuração. Reproduz sessões de vários usuários ou de um único usuário do Tableau Server. A Reprodução pode ser usada da seguinte forma:
    
    - Reproduza sessões específicas do Tableau Server e filtre a sessão com base na hora de início ou RequestID.
    - Use-a para simular condições de carga, para testar como dimensionar e equilibrar as instalações do Tableau Server.
    - Realize testes de regressão, executando e comparando cenários completos de usuário para as atualizações do Tableau Server.
    - Capture e relate as exceções HTTP que ocorrem em uma sessão de usuário único.
    - Reproduza um defeito para poder solucionar o problema e verificar se foi corrigido.
- [Scout](https://community.tableau.com/s/question/0D54T00000G54CP/getting-started-scout). Uma ferramenta exploratória que captura as métricas de desempenho em todas as pastas de trabalho no Tableau Desktop e Tableau Server Estas são algumas formas de usar o Scout:
    
    - Encontre pastas de trabalho lentas no servidor.
    - Verifique as melhorias ou regressões de desempenho depois de configurar o servidor ou alterar topologias.
    - Verifique se as pastas de trabalho e painéis estão carregando corretamente após atualizar para um novo Tableau Server.
    - Verifique se as pastas de trabalho estão funcionando corretamente após as alterações na fonte de dados.
- [Sitescope](https://software.microfocus.com/pt-br/products/sitescope-application-monitoring/overview). Uma ferramenta de monitoramento de aplicativos sem agente.
- [Zabbix](http://www.zabbix.com/). Uma ferramenta de monitoramento em tempo real de código aberto.
- [Splunk](http://www.splunk.com/). Uma ferramenta para monitoramento e análise de dados do computador, incluindo os logs.
- [Graylog](https://www.graylog.org/). Uma ferramenta de gerenciamento de logs de código aberto.