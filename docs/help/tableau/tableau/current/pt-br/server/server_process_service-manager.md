---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3bc940f28b693a5a677f0c131d341b4a772e023aa123db3e9a793378c7c4cf9c
title: Gerenciador de serviço do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/server_process_service-manager.md
canonical_url: https://help.tableau.com/current/server/pt-br/server_process_service-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed2786c921bfd2b7556aebd578ae3ef0f74047a1058f221ad5353c393510a001
description: Understand the Tableau Server Service Manager process.
---
[Pular para o conteúdo principal](#main-content)

# Gerenciador de serviço do Tableau Server

O Gerenciador de serviços gerencia o ciclo de vida dos processos de negócios do Tableau Server:

- Gateway
- Repositório e controlador do cluster
- Armazenamento de arquivo
- Serviço do aplicativo
- Serviço SAML
- Processador em segundo plano
- Servidor de dados
- VizQL Server
- Processador de Dados
- Servidor de cache
- Procurar e Navegar

Este processo será configurado automaticamente em cada nó do cluster durante a instalação.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Service Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de  Service Manager não está visível na página Status. Use a CLI do TSM para exibir o status. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  Service Manager são encontrados em <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabsvc</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

O que acontece quando ocorre uma falha em um processo do Gerenciador de serviços? Também ocorrerá falha em todos os serviços de negócios desse nó. Dependendo dos serviços executados no nó, o Tableau Server poderá ser executado em um estado degradado.

O Gerenciador de serviços será reiniciado automaticamente se a máquina estiver sem problemas. Se o Gerenciador de serviços não iniciar no nó, tente iniciar os serviços manualmente executando o seguinte comando:

`sc start tabsvc_0`