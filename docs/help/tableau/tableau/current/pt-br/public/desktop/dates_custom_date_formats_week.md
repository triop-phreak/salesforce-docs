---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c06f6064743c8e1eaa2402078e33bb45b897b4c0504852bdcad69711dca1da13
title: Utilização de placeholders baseados em semana em formatos de data personalizada
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/dates_custom_date_formats_week.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/dates_custom_date_formats_week.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09e6d7fcdf02fa1fe0a1be55e2efca8c3468d5545eb68ca2bef74091d23e3f6e
description: Use ISO-8601 week and year placeholders in custom date formats for supported locales.
products:
  - Tableau Desktop
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Formatos de data com semanas e anos ISO-8601

Para muitas localidades europeias (listadas abaixo), o Tableau permite formatar datas com semanas e anos ISO-8601.

Expanda para ver localidades europeias que são compatíveis com ISO-8601 no Tableau

da-DK, Dinamarquês (Dinamarca)

se-SE, Sami, Norte (Suécia)

rm-CH, Romansh (Suíça)

sms-FI, Sami, Skolt (Finlândia)

is-IS, Islandês (Islândia)

de-DE, Alemão (Alemanha)

km-KH, Khmer (Camboja)

nl-NL, Holandês (Países Baixos)

smj-SE, Sami, Lule (Suécia)

fi-FI, Finlandês (Finlândia)

nn-NO, Norueguês Nynorsk (Noruega)

it-IT, Italiano (Itália)

it-CH, Italiano (Suíça)

nb-NO, Norueguês Bokmål (Noruega)

pl-PL, Polonês (Polônia)

sv-SE, Sueco (Suécia)

et-EE, Estoniano (Estônia)

lv-LV, Letão (Letônia)

hsb-DE, Sorábio Superior (Alemanha)

kl-GL, Groenlandês (Groenlândia)

mk-MK, Macedônio (Macedônia do Norte)

fo-FO, Faroês (Ilhas Faroés)

se-NO, Sami, Norte (Noruega)

as-IN, Assamês (Índia)

fy-NL, Frísio (Países Baixos)

se-FI, Sami, Norte (Finlândia)

ps-AF, Pachto (Afeganistão)

prs-AF, Dari (Afeganistão)

de-CH, Alemão (Suíça)

sv-FI, Sueco (Finlândia)

dsb-DE, Sorábio Inferior (Alemanha)

de-LU, Alemão (Luxemburgo)

fr-CH, Francês (Suíça)

smj-NO, Sami, Lule (Noruega)

de-LI, Alemão (Liechtenstein)

sma-NO, Sami, Sul (Noruega)

sma-SE, Sami, Sul (Suécia)

smn-FI, Sami, Inari (Finlândia)

A numeração de semana e ano em um calendário ISO-8601 é diferente de um calendário gregoriano padrão. O dia 2 de janeiro de 2011 seria representado da seguinte forma:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Sistema de calendário</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Número da semana</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Número do ano</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gregoriano padrão</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2011</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">52</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2010</td></tr></tbody></table>

Ao formatar datas, é importante garantir que os números de mês, semana e ano se originem do mesmo sistema de calendário. Caso contrário, a data poderá não ter sentido. Há duas maneiras de fazer isto:

- Deixar o Tableau decidir qual sistema de calendário deseja usar para cada placeholder. Por exemplo, se você digitar `mm yyyy` (um mês seguido por um ano), o Tableau usa o ano gregoriano padrão. Neste caso, faz sentido usar o ano em questão com um número do mês.
- Na sua cadeia de caracteres de formato, coloque uma anotação após cada placeholder de semana (ww) ou ano (yyyy), para indicar qual tipo de placeholder ela deve ser:
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Anotação</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Uso do calendário</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Amostra de cadeia de caracteres de formato</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">[Y]</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ww[Y] yyyy[Y]</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[y]</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Gregoriano padrão</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ww[y] yyyy[y]</td></tr></tbody></table>

  

Importante: para obter o número indicativo de semana ISO-8601 correto, o local do computador pessoal deve ser definido como uma das localidades [acima](#Expand) e você deve definir o início da semana da fonte de dados como Segunda-feira. (Para obter informações sobre como fazer isso, consulte [Propriedades de data para uma fonte de dados](https://help.tableau.com/current/public/desktop/pt-br/date_properties.htm).)

Caso contrário, o Tableau vai numerar as semanas usando a configuração de início de semana da fonte de dados, que pode resultar em semanas parciais no início e no término dos anos que estão sendo criados.

**Observação**: a numeração da semana ISO não ocorrerá se você estiver usando um ano fiscal que não inicia em janeiro, independentemente do arquivo de registro escolhido.

## Amostras de formatos de cadeias de caracteres para a data 31 de dezembro de 2013

Aqui são apresentadas amostras de cadeia de caracteres para a data 31 de dezembro de 2013, em que m representa um placeholder de mês ou dia do mês. Os placeholders de hora, como horas, minutos e segundos não influencia se um ano é ou não baseado em semana ou ano.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Cadeia de caracteres de formato</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Saída formatada</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy[y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy mm ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww mm yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12 (o formato é ambíguo)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy[y] mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">yyyy mm ww yyyy</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2013 12 1 2014</td></tr></tbody></table>