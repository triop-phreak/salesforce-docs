---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f90d84ccbe8c11a7230cccfe0c9047cc8719e754172efe6a024295ba69d2836e
title: Definir o fuso horário do site para extrações
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/online/pt-br/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87f668e3c573b0d33b82c4ab92ad9eed5833b6c6ec69c57e08b31e64f4537d89
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Alterar as configurações de tempo

Há duas configurações relacionadas ao tempo que você pode fazer ao trabalhar com o Tableau Cloud.

## Definir o fuso horário do site para extrações

O fuso horário padrão para as fontes de dados baseadas em extrações em um site é o Tempo Universal Coordenado (UTC). Os administradores do Site podem definir um fuso horário diferente.

Para definir o fuso horário do site para extrações:

1. Entre no Tableau como um administrador.
2. No site que deseja configurar, clique em `Settings`.
3. Na seção `Site Time Zone for Extracts`, selecione um fuso horário e clique em `Save`.

Em campos calculados, as funções como NOW() ou TODAY() se baseiam no fuso horário. Para obter mais informações sobre Extrações, consulte [Extrair seus dados](https://help.tableau.com/current/pro/desktop/pt-br/extracting_data.htm) na Ajuda do Tableau Desktop.

A configuração do fuso horário, além de ser usada para fontes de dados baseadas em extrações, também afeta as extrações internas. Por exemplo, quando o Tableau se conecta a fontes de dados baseadas em arquivo, como arquivos de texto, uma extração é automaticamente criada internamente. Da mesma forma, isso acontece quando o Tableau usa uma extração interna para integrar dados de diferentes fontes.

A configuração do fuso horário também afeta como as legendas do filtro de data relativa são renderizadas.

**Observação:** ao visualizar uma pasta de trabalho em um navegador, as legendas de filtro de data relativa (por exemplo, “últimos 7 dias”) são exibidas usando seu fuso horário local. No entanto, os arquivos exportados (Baixar > Imagem ou Download > PDF) são renderizados no pod do Tableau Cloud, que usa o fuso horário do pod. Isso pode fazer com que a legenda do filtro exportada seja diferente da visualização do seu navegador em até um dia. Isso afeta apenas o texto da legenda e seus dados subjacentes permanecem precisos. Para manter legendas consistentes no navegador e nas exibições exportadas, use um **Intervalo de datas** Em vez disso, filtre com datas de início e término fixas.

## Sincronizar o relógio do seu computador com UTC

Os carimbos de data/hora exibidos no site do Tableau Cloud estão no Tempo Universal Coordenado (UTC) do pod no qual seu site está implantado. Para garantir que a hora do seu computador corresponda à hora usada pelo seu site, você pode sincronizar o relógio do sistema do seu computador com o UTC usando uma das seguintes sugestões:

- Se o seu computador estiver implantado na Amazon Web Services (AWS), você poderá sincronizar o relógio do sistema do seu computador usando fontes do Network Time Protocol (NTP), conforme descrito na postagem do [blog Keeping Time With Amazon Time Sync Service](https://aws.amazon.com/blogs/aws/keeping-time-with-amazon-time-sync-service/) no site da AWS.
- Se o seu computador estiver implantado fora da AWS, você poderá sincronizar o relógio do sistema do seu computador usando um dos servidores de horário do National Institute of Standards and Technology (NIST), conforme descrito em [Definir o relógio do seu computador pela Internet usando ferramentas integradas](https://www.nist.gov/pml/time-and-frequency-division/time-distribution/internet-time-service-its) na página do sistema operacional em o site do NIST.