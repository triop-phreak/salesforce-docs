---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 87b76fc65dd8b8537b623dcc9f0ec36c1f7086dcdd02ca6e4a0290bb5b11fe33
title: Alterações de topologia dinâmica do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_hot_topo.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_hot_topo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: acd24f7f0b53d3c51e20cc8586ff2114473eca1e2740d07fd0c266530457893d
description: Understand Tableau Server dynamic topology changes without restarting.
---
[Pular para o conteúdo principal](#main-content)

# Alterações de topologia dinâmica do Tableau Server

Com o lançamento do TSM, o Tableau Server também introduziu a capacidade de fazer alterações ou atualizações de determinadas topologias sem reiniciar o servidor. Elas são conhecidas como alterações de topologia dinâmica e são realizadas nos processos do Processador em segundo plano e do VizQL Server.

Você pode aumentar ou diminuir o número de instâncias de processador em segundo plano ou VizQL Server em um nó sem exigir uma reinicialização do Tableau Server, se o nó já tiver pelo menos uma instância do processo em execução. Você deve alterar somente o número de instâncias do Processador em segundo plano ou do VizQL Server. Se você também adicionar ou remover outro processo, ou se estiver adicionando a primeira instância do Processador em segundo plano ou VizQL Server a um nó ou removendo a última instância de qualquer um do nó, o Tableau Server exigirá uma reinicialização.

### Alterações de configuração dinâmicas

A partir da versão 2020.2.0 do Tableau Server, algumas alterações de configuração também podem ser feitas dinamicamente usando as chaves de configuração. Faça alterações de topologia dinâmica ao mesmo tempo em que faz alterações dinâmicas de configuração, sem precisar reiniciar o Tableau Server. Para obter mais informações sobre mudanças de configuração dinâmica, consulte [Notas de versão do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/whatsnew_server.htm#dynamic-config-20-2) em O que há de novo e alterado na versão 2020.2 no Tableau Server.

## Cenários de exemplo

Para entender melhor por que isso pode ser útil, considere estes exemplos:

- Processador em segundo plano: no final de um trimestre de vendas, sua equipe de vendas está usando o Tableau Server para monitorar seus números. Os painéis que dependem de extrações exibem aos vendedores seu desempenho. Qualquer atraso nas atualizações de extração significa que sua equipe não está vendo os números mais atualizados. Você pode adicionar novos processadores em segundo plano a qualquer nó que já tenha pelo menos um processador em segundo plano ou VizQL Server, além de aumentar a taxa de transferência das atualizações de extração, ajudando a garantir que os números sejam atualizados à medida que sua equipe termina o trimestre. Posteriormente, após o envio trimestral, você pode reduzir novamente as instâncias do processador em segundo plano para retornar o Tableau Server para sua configuração original.
- VizQL Server: da mesma forma, se o Tableau Server não puder monitorar as atualizações de exibição, você poderá adicionar rapidamente novas instâncias do VizQL Server a qualquer nó que já tenha pelo menos uma instância do VizQL Server ou processador em segundo plano configurada. No exemplo do processador em segundo plano acima, talvez você queira remover temporariamente os VizQL Servers para acomodar novos processadores em segundo plano e adicioná-los novamente antes que os seus usuários possam usá-los.

### Como fazer alterações de topologia dinâmica

Você pode fazer alterações de topologia dinâmica usando a interface do usuário da Web do TSM ou na linha de comando. Para usar a interface do usuário da Web, entre no TSM usando um navegador e, na guia Configuração, atualize o número de instâncias do processador em segundo plano ou do VizQL Server para o nó que está atualizando. Para obter detalhes, consulte [Configurar nós](https://help.tableau.com/current/server-linux/pt-br/config_nodes.htm). Para fazer suas alterações usando a CLI do TSM, em um prompt de comando, execute o comando tsm topology set-process. Para obter detalhes, consulte [Alteração do número de processos em um nó](https://help.tableau.com/current/server-linux/pt-br/config_nodes.htm#ChangeProcessCount).

### Impacto das alterações de topologia dinâmica

Ao fazer alterações de topologia dinâmica que removem instâncias existentes do VizQL Server ou do processador em segundo plano, essas instâncias serão removidas imediatamente. Esteja ciente dos possíveis impactos aos usuários e às tarefas em execução no momento:

- Processador em segundo plano: todas as tarefas em execução no momento serão encerradas. A lógica de repetição normal do Tableau Server reiniciará essas tarefas, usando outra instância do processador em segundo plano.
- VizQL Server: todas as sessões ativas no momento serão encerradas. Os usuários poderão ver uma mensagem de erro. A atualização do navegador deve corrigir o erro.

### Práticas recomendadas

O Tableau recomenda testar qualquer alteração de topologia dinâmica que planeja usar, antes de implementá-las no ambiente de produção. Isso o ajudará a entender completamente os possíveis impactos para os usuários e para as atualizações agendadas e as inscrições, além de permitir que você aproveite com mais eficiência a flexibilidade oferecida pela topologia dinâmica.

### Automatização das alterações de topologia dinâmica

Você pode automatizar as alterações de topologia dinâmica. Por exemplo, se você tiver a maior parte das atualizações de extração agendadas para noite e souber que o servidor tem capacidade extra porque os usuários não estão conectados, você pode usar um script ou outra ferramenta automatizada de implantação para adicionar instâncias do processador em segundo plano quando elas podem ser usadas com mais eficiência e removê-las antes do início do dia de trabalho.

Para obter automaticamente o status dos processos, use o comando `[tsm status](https://help.tableau.com/current/server-linux/pt-br/cli_status_tsm.htm) -v` e analise a saída no script. Como alternativa, você pode usar a REST API do TSM para obter o status do servidor. A API está atualmente em alfa. Para obter mais detalhes, consulte [Obter status do servidor](https://help.tableau.com/v0.0/api/tsm_api/pt-br/docs/tsm-reference.htm#status).

Um script de amostra para definir quatro instâncias do processador em segundo plano no node2 pode ser semelhante ao seguinte:

echo Adding/Removing Processes
tsm topology set-process -pr backgrounder -n node2 -c 4
tsm pending-changes apply
echo Done!

## Informações adicionais

[Processos do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/processes.htm)