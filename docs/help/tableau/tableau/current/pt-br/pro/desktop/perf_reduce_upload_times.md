---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: abbf82f1647c8d463975eecfdfed5397c010401f958b8b6c8e5b1d1815bfa7fb
title: Reduzindo tempos de upload
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/perf_reduce_upload_times.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/perf_reduce_upload_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85908717d49273abb90129a5a7439228079701275f06d15cdc16e391e23b8c1a
description: Reduce upload times when publishing workbooks to Tableau Server.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Reduzir tempos de upload no Tableau Server

Você criou a pasta de trabalho e analisou o seu registro de desempenho para certificar-se de que ele foi otimizado para ser rápido. Agora você está pronto para publicar a pasta de trabalho no Tableau Server. Nem sempre é possível reduzir os tempos de upload no Tableau Server, mas aqui estão algumas considerações que se deve ter em mente.

### Evitar publicar pastas de trabalho em pacote

É uma prática recomendada publicar pastas de trabalho (arquivos .twb) e fontes de dados separadamente, em vez de publicá-las juntas como uma pasta de trabalho em pacote (arquivos .twbx). Isso talvez não deixe os seus uploads iniciais de pasta de trabalho e fonte de dados mais rápidos do que publicá-los juntos, mas agiliza a republicação de pastas de trabalho (caso você também não precise republicar fontes de dados), além de disponibilizar fontes de dados on-line para novas pastas de trabalho. Para fontes de dados que sejam extrações, também é permitido agendar atualizações automatizadas.

### Diminuir extrações

Para extrações do Tableau, você pode ajudar a agilizar uploads diminuindo a sua extração. Ao criar extrações, leve em consideração:

- Removendo campos inutilizados de extrações.
- Diminuindo extrações com amostragem e filtragem.
- Agregando dados para dimensões visíveis.

### Consulte também

[Extrair seus dados](https://help.tableau.com/current/pro/desktop/pt-br/extracting_data.htm)

[Publicar uma fonte de dados](https://help.tableau.com/current/pro/desktop/pt-br/publish_datasources.htm)