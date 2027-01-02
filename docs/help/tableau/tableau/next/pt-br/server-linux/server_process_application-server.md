---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dcbf7dd4cf0a7c4a82600497b223961d78d645506502707a8f7d9017938f9a15
title: Servidor de aplicativos do Tableau Server
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/server_process_application-server.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/server_process_application-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 067d4463a7db3a093177922d78422661bfe3db1b6a35cb01a34a71e0dbfd7b88
description: Understand and troubleshoot the Tableau Server Application Server (VizPortal) process.
---
[Pular para o conteúdo principal](#main-content)

# Servidor de aplicativos do Tableau Server

O Servidor de aplicativos (VizPortal) controla o aplicativo Web e as chamadas REST API. O Servidor de aplicativos também é compatível com navegação e pesquisa. Para garantir a alta disponibilidade do Servidor de aplicativos, configure instâncias em cada nó no cluster do Tableau Server.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Application Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de  Application Server é visível na página Status. Para obter mais informações, consulte <a href="https://help.tableau.com/v0.0/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  Application Server são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizportal</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/v0.0/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

O que acontece quando ocorre uma falha em um processo do Servidor de aplicativos? Ocorrerá falha nas solicitações controladas por essa instância, mas as solicitações subsequentes serão encaminhadas para outros processos do Servidor de aplicativos em execução. Supondo que o nó que contém o Servidor de aplicativos com falha ainda esteja em execução, o processo com falha deverá reiniciar automaticamente em segundos.

## Resolução de problemas com o Servidor de aplicativos

A partir da versão 2024.2.0, os administradores podem ativar dados de rastreamento de atividades e recursos (ART) para solucionar problemas com o Servidor de aplicativos. Os dados ART capturados fornecem informações detalhadas sobre o uso de memória e CPU. Isso pode ser útil se o seu servidor estiver enfrentando [Gerenciador de recursos do servidor (SRM)](https://help.tableau.com/v0.0/server-linux/pt-br/perf_guidelines.htm#SRM) reinicia devido à saturação da memória nativa com o Servidor de aplicativos (VizPortal).

**Importante:** ao ativar o ART, entradas adicionais são gravadas nos registros vizportal java e cpp. Você não deve deixar o ART ativado após terminar a investigação. Certifique-se de desabilitar o ART para evitar uso extra de espaço em disco.

### Habilitar os dados ART no Tableau Server

Para ativar dados ART:

1. Abra um prompt de comando como administrador no nó inicial (o nó onde o TSM está instalado).
2. Execute os comandos do tsm a seguir:
    
    1. tsm configuration set -k [vizportal.enable\_art](https://help.tableau.com/v0.0/server-linux/pt-br/cli_configuration-set_tsm.htm#vizportal_enable_art) -v true
    2. tsm configuration set -k [vizportal.log\_art\_java](https://help.tableau.com/v0.0/server-linux/pt-br/cli_configuration-set_tsm.htm#vizportal_lot_art_java) -v true
    3. tsm configuration set -k [vizportal.art\_skip\_list](https://help.tableau.com/v0.0/server-linux/pt-br/cli_configuration-set_tsm.htm#vizportal_art_skip_list) -v "/v1/reportEventUnauthenticated,/v1/getSessionInfo,/v1/hasUnseenNotifications,/v1/refreshSession,/v1/getViews,/v1/getUsers,/v1/getWorkbooks,/v1/getView,/v1/getServerSettingsUnauthenticated,/v1/getProjectAncestors,/v1/getWorkbook"
    4. tsm restart

Os registros do Servidor de aplicativos são encontrados aqui por padrão:

C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\logs\\vizportal

### Desativar ART

Desative os dados ART após concluir sua investigação. Para desabilitar o ART, execute os seguintes comandos em um prompt de comando:

1. tsm configuration set -k vizportal.enable\_art -v false
2. tsm configuration set -k vizportal.log\_art\_java -v false
3. tsm configuration set -k vizportal.art\_skip\_list -v ""
4. tsm restart