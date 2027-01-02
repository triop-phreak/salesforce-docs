---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca7d0e0392dac03f8b0a5ce89a132658f57459cc35a5c08c348fade2746bd179
title: Datas fiscais
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/dates_fiscal.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/dates_fiscal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4de49957d390e73ae2ee972c55fd7db104e31c25ae975cddc7358c9812038f0
description: Display dates using fiscal-year equivalents by setting a fiscal year start month on the data source.
products:
  - Tableau Desktop
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Datas fiscais

Em algumas situações, um campo de data precisa ser expressado em termos de ano fiscal de uma organização. Os anos do calendário civil vão de 1º de janeiro a 31 de dezembro, mas o ano fiscal de uma organização pode começar em um mês diferente. Por exemplo, o ano fiscal de uma empresa pode ser de 1º de junho a 31 de maio. Nesses casos, é recomendável exibir alguns valores da data em uma exibição usando equivalentes fiscais (Ano fiscal, Trimestre fiscal e Número da semana fiscal), em vez de seus equivalentes de calendário.

Para definir o mês de início do ano fiscal para uma fonte de dados, siga essas etapas:

1. Clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) na fonte de dados do painel Dados para abrir a caixa de diálogo Propriedades dos dados.
2. Defina o campo Início do ano fiscal como o mês apropriado.

Para cada dimensão de data, defina o mês de início do ano fiscal em separado. No painel Dados, clique com o botão direito do mouse na dimensão de data (Ctrl-clique no Mac) e selecione Propriedades padrão > Início do ano fiscal.

Um determinado nível de uma dimensão de data ser afetado ou não pelo uso do Calendário fiscal depende do caso específico.

<table class="table--plain"><thead><tr><th>Nível de data</th><th>Quando convertido para fiscal</th></tr></thead><tbody><tr><td>Ano</td><td>Reflete o ano fiscal. Por exemplo, se <span class="uicontrol">Início do ano fiscal</span> fosse definido como abril, o ano para a data 1º de junho de 2004 seria mostrado como FY 2005.</td></tr><tr><td>Trimestre</td><td><p>O Trimestre reflete o trimestre fiscal. Por exemplo, se <span class="uicontrol">Início do ano fiscal</span> fosse definido como abril, o trimestre para a data 1º de junho de 2004 seria Q1.</p></td></tr><tr><td>Mês</td><td>Nenhuma alteração no comportamento. O mês do calendário equivale ao mês fiscal.</td></tr><tr><td>Dia</td><td>Nenhuma alteração no comportamento. O dia do calendário equivale ao dia fiscal.</td></tr><tr><td>Hora</td><td>Nenhuma alteração no comportamento. A hora do calendário equivale à hora fiscal.</td></tr><tr><td>Minuto</td><td>Nenhuma alteração no comportamento. O minuto do calendário equivale ao minuto fiscal.</td></tr><tr><td>Segundo</td><td>Nenhuma alteração no comportamento. O segundo do calendário equivale ao segundo fiscal.</td></tr><tr><td>Número da semana</td><td><p>O Número indicativo de semana reflete o número da semana fiscal. Por exemplo, se <span class="uicontrol">Início do ano fiscal</span> fosse definido como abril, o número indicativo de semana para a data 1º de abril de 2004 seria 1.</p></td></tr><tr><td>Dia da semana</td><td>Nenhuma alteração no comportamento. O dia de semana do calendário equivale ao dia de semana fiscal.</td></tr><tr><td>MM/AAAA</td><td>Nenhuma alteração no comportamento. Este formato de data sempre exibe datas de calendário, mesmo quando um ano fiscal é atribuído.</td></tr><tr><td>D/M/A</td><td>Este formato de data sempre exibe datas de calendário, mesmo quando um ano fiscal é atribuído.</td></tr></tbody></table>

Os únicos níveis de data que indicam explicitamente que o calendário fiscal está em uso são os níveis de Ano e Trimestre. Especificamente, anos fiscais e trimestres são mostrados com o prefixo FY. Mas, isso não vale para meses fiscais ou números indicativos de semana, que não são mostrados com marcações fiscais especiais.

As designações de ano fiscal para qualquer dimensão de data específica são aplicadas a todas as instâncias do campo na pasta de trabalho do Tableau. As datas fiscais só podem ser aplicadas a dimensões em uma fonte de dados relacional.

A formatação do ano fiscal é aplicada a todos os formatos de data que incluam um ano ou um ano e um trimestre. Em especial, se você aplicar um formato de data personalizado e usar apenas os placeholders “y” e “q”, `FY` será acrescido a cada ano.

## Níveis de data

Quando uma dimensão de data está usando um calendário fiscal, apenas as seguintes partes e truncamentos de data presentes na exibição refletirão o calendário fiscal:

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><b>Parte ou truncamento de data</b></td><td><b>Durante o uso de um calendário fiscal</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Parte de data do ano</td><td>Se o <span class="uicontrol">Início do ano fiscal</span> fosse definido como abril, o ano para a data 1º de junho de 2004 seria mostrado como FY 2005.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Parte de data do trimestre</td><td>Se o <span class="uicontrol">Início do ano fiscal</span> fosse definido como abril, o trimestre para a data 1º de junho de 2004 seria Q1.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Parte de data do número indicativo de semana</td><td>Se o <span class="uicontrol">Início do ano fiscal</span> fosse definido como abril, o número indicativo de semana para a data 1º de abril de 2004 seria 1.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Truncamento de data do ano</td><td>Se o <span class="uicontrol">Início do ano fiscal</span> fosse definido como maio, a data 1º de junho de 2004 se tornaria 1º de maio de 2004.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Truncamento de data do trimestre</td><td>Se o <span class="uicontrol">Início do ano fiscal</span> fosse definido como julho, a data 1º de junho de 2004 se tornaria 1º de abril de 2004.</td></tr></tbody></table>