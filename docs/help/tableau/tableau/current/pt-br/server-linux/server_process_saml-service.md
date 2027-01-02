---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51d8bd061b6e5fcb6801137cf1a67715db87a358552d1990ac4fdef6a6390e20
title: Serviço SAML do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_saml-service.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_saml-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c942b7c52cc1db9c4ca7226a176ba291d12e9313ab8523a33162d55452a512e
description: Understand the Tableau Server SAML Service for site-specific SAML.
---
[Pular para o conteúdo principal](#main-content)

# Serviço SAML do Tableau Server

Para instalações do Tableau Server com SAML específico do site habilitado, também haverá uma instância do serviço SAML em execução em cada nó configurado com o Servidor de aplicativos. Este serviço será configurado automaticamente quando o SAML específico do site tiver sido habilitado no servidor.

- Na versão 2023.1.x e posterior, o serviço SAML no Tableau Server não é exibido até que o SAML do site seja habilitado.
- Na versão 2022.3.x e anterior, o serviço SAML no Tableau Server é mostrado como interrompido, a menos que o SAML do site seja habilitado.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> SAML Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de  SAML Service não está visível na página Status. Use a CLI do TSM para exibir o status. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  SAML Service são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>samlservice</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

Se este processo entrar em um estado com falha, os usuários não poderão entrar no Tableau Server se a solicitação de usuário for encaminhada para um Servidor de aplicativos nesse nó. Como outros processos, quando ocorre uma falha em um nó que contém o Serviço SAML, o processo com falha deve ser reiniciado automaticamente em segundos.