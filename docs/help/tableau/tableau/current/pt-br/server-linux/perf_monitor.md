---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15d23ddc0a9811e5cdcc7b21b3438f5dd3d7d8490d712062dab627e5ba021ac7
title: Visão geral do monitoramento de desempenho
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/perf_monitor.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 425863549371251dc796d7798c31df424e098f4596a4c2a0c091787317d337cc
description: Overview of monitoring Tableau Server performance and resource usage.
---
[Pular para o conteúdo principal](#main-content)

# Visão geral do monitoramento de desempenho

Ao monitorar um servidor, você coleta e analisa os dados que sinalizam se o servidor está com problemas de desempenho ou execução. Por exemplo, se você observar que o seu servidor está usando 100% de sua capacidade de processamento por longos períodos, saberá que há um problema.

Os dados que você precisa coletar e analisar podem ser divididos nas seguintes categorias gerais:

- Dados de uso do recurso—como o Tableau Server usa os recursos de hardware, como o espaço em disco, s memória e os processadores.
- Dados de sessão e tempo de carregamento-como os usuários interagem com o Tableau Server, incluindo quanto tempo leva para as exibições serem carregadas e quantos usuários concorrentes existem.
- Dados da tarefa em segundo plano — como o Tableau Server executa tarefas que não estão vinculadas diretamente a uma ação do usuário. Por exemplo, as tarefas em segundo plano incluem tarefas de atualização de extração, tarefas de assinatura e muito mais.

Alguns destes dados, incluindo os dados do tempo de carregamento e da atualização de extração, já estão acessíveis nas exibições administrativas integradas no Tableau Server. No entanto, para coletar os dados de uso do recurso, você precisa usar ferramentas de monitoramento de desempenho externa. Para coletar dados adicionais do tempo de carregamento e da tarefa em segundo plano, é possível se conectar ao repositório do Tableau Server.

Para obter mais informações sobre as exibições administrativas incorporadas, consulte [Exibições administrativas](https://help.tableau.com/current/server-linux/pt-br/adminview.htm) .

**Observação:** para usar a pasta de trabalho de exemplo e publicar exibições no Tableau Server, você deve ter o Tableau Desktop.

## Outros artigos nesta seção