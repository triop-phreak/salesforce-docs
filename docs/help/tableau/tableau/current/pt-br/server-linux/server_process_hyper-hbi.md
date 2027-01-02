---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 892a4f7c0ee9f8d73c7b3f7f445c65aac96d5909a065dfa7aef92db8c2c04a63
title: Serviço Hyper HBI
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_hyper-hbi.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_hyper-hbi.htm
source_site: help.tableau.com
content_type: documentation
content_hash: beea331d7c5e0fe2e4a278e9c84a3e3b2641077f625575d9e5b94d172d68fe30
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Pular para o conteúdo principal](#main-content)

# Serviço Hyper HBI

O Serviço Hyper HBI é compatível com consultas em linguagem natural do WAII.Ele executa um processo Hyper dedicado que executa o SQL gerado por IA produzido pelo serviço Waii e chama o HBI (VizQL Data Service) por meio de UDFs do Arrow Flight.Ele é separado do processo Hyper padrão que atende consultas de extração.

O Serviço Hyper HBI está disponível se você tiver uma licença Server+ e o recurso WAII estiver habilitado.Não está disponível quando o modo FIPS está ativado, porque o serviço Waii não é compatível com o FIPS.

**Importante:** este serviço requer uma configuração específica do PostgreSQL (o repositório) e não pode ser instalado ou habilitado se isso estiver ausente.Para obter mais informações, consulte [Sobre o Tableau Server e a extensão pgvector no PostgreSQL](https://help.tableau.com/current/server-linux/pt-br/server_repository_pgvector.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> HyperHBI Service (<code>hyperhbi</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do  Hyper HBI Service fica visível na Página de status e na linha de comando do TSM, usando o comando <code>tsm status -v</code>.Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  Tableau Statistical Service são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>hyperhbi</code>.Os arquivos de registro têm o prefixo hyperhbi_0.Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

## Impacto se o Serviço Hyper HBI falhar

Se o serviço Hyper HBI falhar, o gerenciador de serviços do TSM o reinicia automaticamente após 300 segundos.Enquanto o Hyper HBI estiver inativo, as consultas WAII não podem ser executadas.As consultas padrão do Hyper e de extração não são afetadas porque usam um processo separado.

## Topologia e configuração

- Por padrão, o Hyper HBI é instalado no nó inicial.
- O Hyper HBI está limitado a uma única instância em uma instalação do Tableau Server e não pode ser configurado para alta disponibilidade no momento.
- Recomendamos executar o serviço WAII e o VizQL Data Service no mesmo nó que o Hyper HBI, correspondendo à topologia padrão de nó único.
- Nenhuma restrição de topologia impede que qualquer serviço compartilhe um nó com o Hyper HBI.
- O Hyper HBI é pareado um para um com o serviço WAII, e o TSM permite no máximo uma instância.Quando o recurso WAII está habilitado (o padrão) e o servidor tem uma licença Server+, o TSM requer uma instância.A licença o adiciona à topologia automaticamente.Quando uma instância do Hyper HBI é adicionada, é necessário aplicar a alteração de configuração, que reinicia o servidor e inicia o Serviço Hyper HBI.Quando licenciado, é possível mover o Hyper HBI para um nó diferente, mas não é possível removê-lo completamente da instalação do servidor.

## Alta disponibilidade

O Hyper HBI padrão é uma única instância, em execução no nó inicial.O Hyper HBI é limitado a uma única instância, portanto, não pode ter alta disponibilidade no momento.

Em clusters de vários nós, recomendamos mover o Hyper HBI, o serviço WAII e o HBI do nó inicial para um nó dedicado a fim de isolar a carga de inteligência artificial.

Apenas um processo do Hyper HBI é executado, portanto, sua falha interrompe a execução de consultas WAII até que ele seja reiniciado.As solicitações não são redirecionadas para outra instância.Outras funções do servidor não são afetadas.

## Recomendações de desempenho e escala

O Hyper HBI pode exigir muita CPU e RAM.Recomenda-se monitorar o Tableau Server e ajustar sua implantação conforme necessário, isolando o Hyper HBI em um nó separado ou adicionando recursos do servidor.

Como há um limite de uma única instância do Hyper HBI, não é possível adicionar instâncias adicionais para escalonar entre os nós.