---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a87aa4a16e515719dc671508d256b75a114dba9b5a121463ab788f333015c6b4
title: Requisitos e considerações para uso do Explique os dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/explain_data_requirements.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/explain_data_requirements.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c89f701fc4ff4633e415f38576aa3e70e600f0b4c30551b76e8aaacbdc8a53a
description: Understand requirements and considerations for getting good results from Explain Data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Requisitos e considerações para uso do Explique os dados

Explique os dados está sempre disponível para os autores no Tableau Desktop.

Para Tableau Cloud e Tableau Server: quando Explique os dados está habilitado para um site, Creators e Explores com as permissões apropriadas podem executar Explique os dados ao editar uma pasta de trabalho. Todos os usuários com as permissões apropriadas podem executar Explique os dados no modo de exibição em pastas de trabalho publicadas. Para obter mais informações, consulte [Controle de acesso a Explique os dados](https://help.tableau.com/current/pro/desktop/pt-br/explain_data_control_access.htm).

## O que torna uma visualização boa candidata para Explique os dados

Explique os dados funciona melhor em visualizações que requerem exploração e análise mais profundas, em vez de visualizações descritivas em estilo infográfico que comunicam dados resumidos.

- Os dados em nível de linha são necessários para Explique os dados criar modelos de seus dados e gerar explicações. Visualizações com dados subjacentes em nível de linha, onde podem existir relacionamentos em campos não visualizados, são bons candidatos para executar o Explique os dados.
- Visualizações baseadas em dados pré-agregados sem acesso a dados em nível de linha não são ideais para a análise estatística realizada por Explique os dados.

## Quais dados funcionam melhor para Explique os dados

Quando estiver usando o Explique os dados em uma planilha, lembre-se que o Explique os dados funciona com:

- **Somente para uma única marca** \- Explique os dados analisa as marcas únicas. Não há suporte para a análise de várias marcas.
- **Dados agregados** - A exibição deve conter uma ou mais medidas agregadas usando SUM, AVG, COUNT ou COUNTD. Pelo menos uma dimensão também deve estar presente na exibição.
- **Somente com fontes de dados únicas**—Os dados devem ser coletados de uma única fonte de dados principal. O Explique os dados não funciona com fontes de dados combinadas ou em cubo.

Ao preparar uma fonte de dados para uma pasta de trabalho, tenha em mente as seguintes considerações se planejar usar o Explique os dados durante a análise.

- Use uma fonte de dados com dados subjacentes que sejam suficientemente amplos. Um conjunto de dados ideal tem pelo menos 10-20 colunas, além de uma (ou mais) medidas agregadas para serem explicadas.
- Dê nomes às colunas (campos) que sejam fáceis de entender.
- Elimine colunas redundantes e artefatos de preparação de dados. Para obter mais informações, consulte [Alterar campos usados para análise estatística](https://help.tableau.com/current/pro/desktop/pt-br/explain_data_lm_status.htm#IncludeExcludeFields).
- Não descarte colunas não visualizadas na fonte de dados. O Explique os dados considera campos nos dados subjacentes quando analisa uma marca.
- As dimensões de cardealidade baixa funcionam melhor. A explicação de uma dimensão categorizada é mais fácil de interpretar se sua cardinalidade não for muito alta (< 20 categorias). Dimensões com mais de 500 valores únicos não serão consideradas para análise.
- Como regra geral, não agregue previamente os dados. Mas se a fonte de dados for muito grande, considere pré-agregar os dados a um nível de detalhe apropriado.
- Use extrações em fontes de dados em tempo real. As extrações de dados são executadas mais rapidamente do que as fontes de dados em tempo real. Com as fontes de dados em tempo real, o processo de criação de explicações pode gerar muitas consultas (aproximadamente uma consulta para cada explicação candidata), o que pode resultar em mais demora ao gerar explicações.

## Situações em que Explique os dados não está disponível

Às vezes, o Explique os dados não estará disponível para uma marca selecionada, dependendo das características da fonte de dados ou da exibição. Se o Explique os dados não puder analisar o tipo de marca selecionado, o comando Explique os dados e o comando Menu de contexto não estarão disponíveis.

<table class="table--stripes"><colgroup><col style="width: 40%;"><col style="width: 60%;"></colgroup><tbody><tr><td>O Explique os dados não pode ser executado em exibições que usam:</td><td><ul><li>Filtros de coordenadas de mapa</li><li>Fontes de dados combinadas</li><li>Fontes de dados com parâmetros</li><li>Fontes de dados não compatíveis com a sintaxe COUNTD ou COUNT(DISTINCT ...), como o Access.</li><li>Filtros em medidas agregadas</li><li>Objetos de análise (qualquer um dos itens indicados no <a href="https://help.tableau.com/current/pro/desktop/pt-br/environ_workspace_analytics_pane.htm" target="_blank">Painel de análise</a>)<br></li><li>Medidas desagregadas<br></li></ul></td></tr><tr><td><p>O Explique os dados não pode ser executado se você selecionar:</p></td><td><ul><li>Várias marcas</li><li>Eixo</li><li>Legenda</li><li>Total geral</li><li>Linha de tendência ou linha de referência</li><li>Uma marca em uma exibição que contém um número muito baixo de marcas</li></ul></td></tr><tr><td>O Explique os dados não pode ser executado quando a medida a ser usada para uma explicação:</td><td><ul><li>Não é agregada usando SUM, AVG, COUNT, COUNTD</li><li>É um cálculo de tabela</li><li>É utilizada em valores de medida</li></ul></td></tr><tr><td><p>O Explique os dados não pode oferecer explicações de uma dimensão quando é:</p></td><td><ul><li>Um campo calculado</li><li>Um parâmetro</li><li>Utilizado em Nomes de medida e Valores de medida</li><li>Um campo com mais de 500 valores únicos. Dimensões com mais de 500 valores únicos não serão consideradas para análise.</li></ul></td></tr></tbody></table>