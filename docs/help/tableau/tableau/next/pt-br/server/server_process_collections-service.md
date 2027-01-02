---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 22e585f11010a5106c972e47cdf28835e2629585963946cc9fa1dff021d16e32
title: Serviço de Coleções do Tableau Server
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/server_process_collections-service.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/server_process_collections-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ab6b6a2ca0af28196230b12166a2318a38fdc6af13912c40c1bbabfb5c3e879
description: Understand the Tableau Server Collections Service that powers collections and favorites.
---
[Pular para o conteúdo principal](#main-content)

# Serviço de Coleções do Tableau Server

O serviço de Coleções do Tableau Server foi adicionado ao Tableau Server versão 2021.2. O serviço de Coleções capacita o recurso de coleções. Ele fornece informações sobre coleções e se conecta ao serviço de Exploração de conteúdo para obter metadados sobre coleções e itens dentro de coleções. O serviço de Coleções também oferece suporte ao recurso Favoritos.

## Configuração do servidor

O serviço de Coleções é automaticamente instalado no primeiro nó onde o Servidor de Aplicativos (vizportal) está instalado.

### Configuração em vários nós

Para alta disponibilidade e melhor desempenho, recomendamos que você instale uma instância do Serviço de exploração de Coleções em cada nó que está executando o Servidor de Aplicativos (vizportal).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Collections Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do  Collections Service fica visível na Página de status e na linha de comando, usando o comando <code> tsm status -v</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/v0.0/server/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  Collections Service  são encontrados em <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>collections</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/v0.0/server/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

## Impacto se o Serviço de Coleções não estiver funcionando corretamente

Se o Serviço de Coleções parar, ele deve reiniciar automaticamente, desde que o computador não tenha problemas.

### Uma instância do Serviço de Coleções

Se você tiver uma única instância do Serviço de Coleções configurada e ela falhar, as coleções e os favoritos não estarão disponíveis.

### Várias instâncias do serviço de Coleções

Se você tiver uma instalação de vários nós do Tableau Server, com instâncias de configuração do serviço de Coleções em vários nós, quando uma instância falhar, as coleções e favoritos podem não estar disponíveis para alguns usuários.

## Arquivos de registro

O Serviço de Coleções cria dois conjuntos de arquivos de registro:

- `control_collections*.log`: esses registros conterão informações sobre a inicialização e ativação do serviço.
- `collections_*.log`: os erros ou problemas são registrados aqui.

Para obter mais informações, consulte [Locais de arquivo de registro e registros do Tableau Server](https://help.tableau.com/v0.0/server/pt-br/logs_loc.htm).