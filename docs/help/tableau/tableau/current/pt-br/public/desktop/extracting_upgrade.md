---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a6dae463ed9a2548295cc8d57c25c76a83228cad9e3140a5f2ff141b3e981de
title: Como extrair atualizações de .tde para .hyper
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/extracting_upgrade.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/extracting_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75def2b2803a38e10302f3054d912278aa55757a28cc64578e5d5e8bed8021dd
description: Upgrade extracts from the legacy .tde format to the .hyper format.
---
[Pular para o conteúdo principal](#main-content)

# Atualização de extrações para o formato .hyper

Na versão 2018 do Tableau, introduzimos o formato `.hyper` para que as extrações do Tableau substituam o antigo formato `.tde`.O formato `.hyper` tem sido o padrão usado pelo Tableau para criar extrações desde 2018, e a grande maioria das extrações agora são arquivos `.hyper`.Desde o início de 2023, a Tableau descontinuou o suporte para o formato `.tde` no Tableau Cloud e Tableau Public.Para obter mais detalhes sobre obsoleto, consulte esta [postagem da Comunidade do Tableau](https://community.tableau.com/s/feed/0D54T00001BHiGwSAL).

## Descontinuação do suporte para arquivos .tde

A partir de 2023, o formato `.tde` para extrações do Tableau ficou obsoleto.Esse formato foi substituído pelo `.hyper` em 2018, mas continuou válido para arquivos enviados até março de 2023.

- Essa alteração ocorreu no Tableau Cloud e no Tableau Public a partir de março de 2023.
- A partir da versão 2023.1.0 do Tableau Server, o carregamento de arquivos de formato `.tde` é desabilitado.
- 2024.2 é a última versão do Tableau Desktop compatível com pastas de trabalho, fontes de dados ou marcadores baseados em .tde.As versões 2024.3 e posteriores suportam apenas o formato .hyper.

## Faça upgrade manualmente da sua extração .tde usando o Tableau Desktop

Ao gerenciar as extrações localmente, é possível atualizar manualmente uma extração `.tde` para `.hyper` usando o Tableau Desktop.

**Observação**: essa funcionalidade está disponível apenas nas versões do Tableau Desktop anteriores a 2024.2.

1. No Tableau Desktop, abra uma pasta de trabalho que use uma extração `.tde`.
2. Selecione a fonte de dados da extração no menu Dados e depois selecione Extração > Atualizar.
3. Selecione Arquivo > Salvar, que salva a pasta de trabalho e conclui a atualização da extração.