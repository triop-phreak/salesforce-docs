---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b7d4c983ed9a1061de4f580e8a39576757f7878fcd18cade1189e1ba39d9578d
title: Controlador de administração do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_tsm-admin-controller.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_tsm-admin-controller.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b1e9d8087613a2c79e7ed915d80dde44412485628f7611c5a8e3d1061d9466c
description: Understand and manage the Tableau Server Administration Controller (TSM Controller).
---
[Pular para o conteúdo principal](#main-content)

# Controlador de administração do Tableau Server

O processo do Controlador de administração hospeda a REST API do TSM para configurar e gerenciar a implantação do Tableau Server. Pode haver apenas uma única instância do Controlador de administração no cluster inteiro.

Esse processo será configurado automaticamente no nó inicial do cluster durante a instalação, não é necessária uma configuração.

O Controlador de administração também é chamado _Controlador TSM_  e _Controlador de Administração TSM_.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Controller</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de  Administration Controller é visível na página Status, exibido como <span class="uicontrol">Controlador do TSM</span>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  Administration Controller são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tabadmincontroller</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

## O que acontece quando o processo do Controlador de administração falha?

Se o Controlador de Administração falhar, o cluster do Tableau Server deverá continuar funcionando; no entanto, os comandos tsm e a interface do usuário da Web do TSM não estarão disponíveis. Você não poderá fazer alterações ou atualizações na configuração ou na topologia até que o Controlador de administração esteja funcionando e em execução. Como outros serviços do TSM, o Controlador de administração é reiniciado automaticamente se for interrompido ou ocorrer falhas.

Se o Controlador de administração não iniciar no nó, você poderá tentar iniciar o serviço manualmente executando o seguinte comando:

`sudo su -l tableau`

`systemctl --user start tabadmincontroller_0`

## Movimentação do Controlador de administração

Se o nó inicial falhar, você precisa mover o Controlador de administração e o Serviço de licenciamento para um nó diferente para que o Tableau Server possa continuar funcionando. Para obter detalhes sobre como fazer isso, consulte [Recuperação de falha no nó inicial](https://help.tableau.com/current/server-linux/pt-br/distrib_ha_init_node_fail.htm).

## Reinicialização do Controlador de administração

Reinicie o Controlador de administração do TSM (como a conta de sistema do _tableau_):

`sudo su -l tableau -c "systemctl --user restart tabadmincontroller_0.service"`

**Observação:** pode demorar alguns minutos para tabadmincontroller reiniciar. Se você tentar aplicar alterações pendentes na próxima etapa, antes que o controlador tenha reiniciado completamente, o TSM não conseguirá se conectar ao controlador. Use o comando `tsm status -v` para garantir que o controlador esteja funcionando. O Controlador de administração do Tableau Server deve ser listado como "em execução".