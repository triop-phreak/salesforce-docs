---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5908307918fc40e8c5cd31dcb6fb15215775579e133d3c5fcc6c9b16afbcec9e
title: Armazenamento de arquivo do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_filestore.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_filestore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5cf30b6b2f508c96768c6740b4e3befd1e7f477e677615bb930a03cb5b021ea4
description: Understand the Tableau Server File Store process for storing extracts.
---
[Pular para o conteúdo principal](#main-content)

# Armazenamento de arquivo do Tableau Server

Este tópico descreve o processo de Armazenamento de arquivos quando configurado para ser executado localmente no Tableau Server. No entanto, o Armazenamento de arquivos pode ser executado localmente, bem como fora do Tableau Server. Para obter mais informações sobre o Armazenamento de arquivos externo do Tableau Server, consulte [Armazenamento de arquivos externo do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_external_filestore_storage.htm).

O processo do Tableau Server File Store controla o armazenamento de extrações. Quando o Armazenamento de arquivos é instalado, uma instância de Data Engine também é instalada, a menos que o nó já tenha uma instância do processador de dados. Nos ambientes de alta disponibilidade (HA - High Availability), o File Store garante que as extrações sejam sincronizadas a nós de outros armazenamentos de arquivo, para que estejam disponíveis caso um nó de armazenamento de arquivo pare de funcionar.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">File Store</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de File Store é visível na página Status. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do File Store são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>filestore</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

## O comando decommission

Se desejar ou precisar remover uma instância do Armazenamento de arquivos, é necessário desativar o Armazenamento de arquivos, usando o comando `tsm topology filestore decommission` . Se não desativar o Armazenamento de arquivos antes de tentar removê-lo, será solicitado que execute essa ação. A desativação coloca a instância do Armazenamento de arquivos em modo de somente leitura e copia os dados exclusivos em outros contidos na instância no outro Armazenamento de arquivos do cluster. Quando um armazenamento de arquivos é desativado, isso é exibido na página Status, e quando todos os conteúdos exclusivos tiverem sido copiados em outros nós do Armazenamento de arquivos, o nó desativado é mostrado como pronto para remoção.

### Desativação do Armazenamento de arquivos quando co-localizado com o Controlador administrativo

O backup do Tableau é mais rápido quando uma instância do Armazenamento de arquivos está localizada no mesmo nó que o Controlador administrativo do TSM. Se estiver removendo uma instância do Armazenamento de arquivos que está co-localizada com o Controlador, será avisado sobre o impacto no desempenho dos backups.