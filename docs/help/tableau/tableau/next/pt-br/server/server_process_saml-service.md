---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ac4421c54f393a23347a36f76847b0d7fc97de14c728480461a98b46d482b35
title: Serviço SAML do Tableau Server
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/server_process_saml-service.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/server_process_saml-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 71cd6af082351d34a5b92062b7a58f97d8d3612f301bd86c9fbb4041e2bafbfe
description: Understand the Tableau Server SAML Service for site-specific SAML.
---
[Pular para o conteúdo principal](#main-content)

# Serviço SAML do Tableau Server

Para instalações do Tableau Server com SAML específico do site habilitado, também haverá uma instância do serviço SAML em execução em cada nó configurado com o Servidor de aplicativos. Este serviço será configurado automaticamente quando o SAML específico do site tiver sido habilitado no servidor.

- Na versão 2023.1.x e posterior, o serviço SAML no Tableau Server não é exibido até que o SAML do site seja habilitado.
- Na versão 2022.3.x e anterior, o serviço SAML no Tableau Server é mostrado como interrompido, a menos que o SAML do site seja habilitado.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> SAML Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de  SAML Service não está visível na página Status. Use a CLI do TSM para exibir o status. Para obter mais informações, consulte <a href="https://help.tableau.com/v0.0/server/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  SAML Service são encontrados em <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>samlservice</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/v0.0/server/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

Se este processo entrar em um estado com falha, os usuários não poderão entrar no Tableau Server se a solicitação de usuário for encaminhada para um Servidor de aplicativos nesse nó. Como outros processos, quando ocorre uma falha em um nó que contém o Serviço SAML, o processo com falha deve ser reiniciado automaticamente em segundos.