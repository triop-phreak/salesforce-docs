---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e2e0edf1244f74173b8c0b1b2b662b744455dc1ffc95df1ae84e10cc20bebd9
title: Definir o fuso horário do site para extrações
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3baa1dcf2ff508a6055ae1eb45e0ffea67a3115faef21a7cf87f36e4fda6e37b
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Definir o fuso horário do site para extrações

O fuso horário padrão para as fontes de dados baseadas em extrações em um site é o Tempo Universal Coordenado (UTC). Os administradores do Server podem definir um fuso horário diferente.

Para definir o fuso horário do site para extrações:

1. Entre no Tableau como um administrador.
2. No site que deseja configurar, clique em `Settings`.
3. Na seção `Site Time Zone for Extracts`, selecione um fuso horário e clique em `Save`.

Em campos calculados, as funções como NOW() ou TODAY() se baseiam no fuso horário. Para obter mais informações sobre Extrações, consulte [Extrair seus dados](https://help.tableau.com/current/pro/desktop/pt-br/extracting_data.htm) na Ajuda do Tableau Desktop.

A configuração do fuso horário, além de ser usada para fontes de dados baseadas em extrações, também afeta as extrações internas. Por exemplo, quando o Tableau se conecta a fontes de dados baseadas em arquivo, como arquivos de texto, uma extração é automaticamente criada internamente. Da mesma forma, isso acontece quando o Tableau usa uma extração interna para integrar dados de diferentes fontes.

A configuração do fuso horário também afeta como as legendas do filtro de data relativa são renderizadas.

**Observação:** ao visualizar uma pasta de trabalho em um navegador, as legendas de filtro de data relativa (por exemplo, “últimos 7 dias”) são exibidas usando seu fuso horário local. No entanto, os arquivos exportados (Baixar > Imagem ou Download > PDF) são renderizados no pod do Tableau Cloud, que usa o fuso horário do pod. Isso pode fazer com que a legenda do filtro exportada seja diferente da visualização do seu navegador em até um dia. Isso afeta apenas o texto da legenda e seus dados subjacentes permanecem precisos. Para manter legendas consistentes no navegador e nas exibições exportadas, use um **Intervalo de datas** Em vez disso, filtre com datas de início e término fixas.