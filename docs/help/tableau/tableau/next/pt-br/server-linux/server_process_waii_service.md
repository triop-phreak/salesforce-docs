---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ae28f85230ab2d64f87ff68d58b6dc6e6a3579c3a02ce1f7e31abdc6dbbdfb2
title: Serviço WAII do Tableau Server
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/server_process_waii_service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/server_process_waii_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4aeec26ed4fe8cb5bd2d521773f9d1e33101b8e40eb10f0b1e85c1278d4b6f36
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Pular para o conteúdo principal](#main-content)

# Serviço WAII do Tableau Server

O serviço WAII é instalado a partir do Tableau Server 2026.3.0 e é compatível com o recurso Análise conversacional para usuários corporativos.

O serviço WAII está disponível se você tiver uma licença Server+.

**Importante:** este serviço requer uma configuração específica do PostgreSQL (o repositório) e não pode ser instalado ou habilitado se isso estiver ausente.Para obter mais informações, consulte [Sobre o Tableau Server e a extensão pgvector no PostgreSQL](https://help.tableau.com/v0.0/server-linux/pt-br/server_repository_pgvector.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Server WAII Service (<code>waiiservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do  Tableau Server WAII Service fica visível na Página de status e na linha de comando do TSM, usando o comando <code>tsm status -v</code>.Para obter mais informações, consulte <a href="https://help.tableau.com/v0.0/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  Tableau Statistical Service são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>waiiservice</code>.Para obter mais informações, consulte <a href="https://help.tableau.com/v0.0/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

## Impacto se o serviço WAII falhar

Se o serviço WAII parar de funcionar, o Tableau Agent em painéis exibirá erros e ficará indisponível.

## Topologia e configuração

Por padrão, o serviço WAII é instalado no nó inicial, junto com o serviço [Serviço Hyper HBI](https://help.tableau.com/v0.0/server-linux/pt-br/server_process_hyper-hbi.htm).Recomendamos que mova esses serviços para um nó diferente (um que não hospede o Tableau Administration Service) e que os dois fiquem no mesmo nó.

Há um limite de uma única instância do serviço WAII.Para obter mais informações sobre como configurar a topologia de um nó do Tableau Server, consulte [Configurar nós](https://help.tableau.com/v0.0/server-linux/pt-br/config_nodes.htm).

## Recomendações de desempenho e escala

O serviço WAII pode exigir muita CPU e RAM.Recomendamos monitorar o Tableau Server e ajustar sua implantação conforme necessário, isolando os serviços WAII e HyperHBI em um nó separado ou adicionando recursos do servidor.Um nó com 64 GB de RAM é recomendado para um cluster grande.