---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df331fdbafdb1ddfe69dee9736d62c61743baa1f2e35b2764fbd1a3790baff7a
title: Repositório do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_repository.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_repository.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f2f19274babd772f3b6c6c9ccc02abf5e8ed0d9b8fba4b3bab33a65b6bcd147
description: Understand the Tableau Server Repository PostgreSQL database.
---
[Pular para o conteúdo principal](#main-content)

# Repositório do Tableau Server

O repositório do Tableau Server é um banco de dados que armazena dados do servidor. Estes dados incluem informações sobre usuários, grupos e atribuições de grupo, permissões, projetos, fontes de dados, pastas de trabalho e informações de metadados e atualização de extração do Tableau Server.

O repositório também é denominado repositório ou banco de dados _PostgreSQL_.

**Importante:** não modifique diretamente o repositório. Isso pode interromper o Tableau Server. Qualquer modificação do repositório feita pelo cliente tornará sua instalação incompatível com o Tableau.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Repositório</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do Repositório é visível na página Status. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Registros gerados pelo repositório são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>pgsql</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

## Repositório ativo de preferência

Ao configurar o Tableau Server você tem a opção de especificar um nó como o repositório ativo de preferência. Quando o Tableau Server estiver configurado para failover de repositório, o nó do repositório ativo de preferência é aquele usado para o repositório ativo. Esta etapa é opcional, e caso um nó do repositório ativo de preferência não seja especificado, o Tableau Server irá selecionar o nó do repositório ativo ao iniciar.

Para configurar o repositório ativo de preferência, use o comando `tsm configuration set` para definir a opção `pgsql.preferred_host`:

`tsm configuration set -k pgsql.preferred_host -v "<host_name>"`

**Observação:** o `host_name` diferencia maiúsculas de minúsculas e deve corresponder ao nome do nó mostrado na saída do `tsm status -v`.

Configure um nó de repositório ativo de preferência se quiser que o Tableau Server selecione um nó específico ao iniciar. Você pode desejar fazer isso se tiver um servidor em particular que queira usar para seu repositório ativo (um computador com mais espaço no disco ou na memória, por exemplo), ou se estiver usando exibições administrativas personalizadas. Exibições administrativas personalizadas possuem informações de conexão inseridas que referem-se ao repositório para o qual as exibições foram criadas. Para obter mais informações sobre como se conectar ao repositório do Tableau Server, consulte [Coletar dados com o repositório do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/perf_collect_server_repo.htm)

## O comando failoverrepository

Na ocorrência de failover, e se seu repositório passivo tornar-se seu repositório ativo, ele continuará sendo o repositório ativo até o Tableau Server reiniciar ou até você usar o comando `tsm topology failover-repository` para alternar de volta. Especifique o repositório que deseja que seja o ativo, ou especifique que o repositório ativo de preferência (se configurado) deve tornar-se ativo novamente. Para obter mais informações, consulte [tsm topology failover-repository](https://help.tableau.com/current/server-linux/pt-br/cli_topology_tsm.htm#TSMFailoverRepository).

## Outros artigos nesta seção