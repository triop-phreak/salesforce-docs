---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cff2a75975f7cffbf27d7cd52880431c3a3acdcf24ff0421ad6ac1c638c2ee63
title: Práticas recomendadas para contar grandes histórias
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/story_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/story_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b6356937c8f5bc53f97b883be7d7e03e8e8ac1cb0044381082628dd1903bba36
description: Best practices for telling great data stories in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Práticas recomendadas para contar grandes histórias

Uma história de dados adequada concretiza dados e fatos. Consulte as dicas deste artigo sobre as práticas recomendadas para usar com o recurso de pontos da história do Tableau.

## Qual é o objetivo da sua história?

Antes de começar a criar sua história, concentre-se no objetivo da história e na jornada pretendida para seus visualizadores. É uma história de ação, uma simples narrativa ou você está apresentando um caso?

Se você estiver apresentando um caso, opte por apresentar pontos de dados que levam a uma conclusão no final ou comece com uma conclusão e, depois, mostre os pontos de dados de suporte. A última abordagem é ideal para um público-alvo ocupado.

Por fim, o esboço da história no papel ou em um quadro pode ajudar a identificar rapidamente os problemas com a sequência.

## Os sete tipos de história de dados

Quando você usa o recurso de história, está criando uma sequência de pontos. Cada ponto pode conter uma exibição, um painel ou apenas texto. Algumas histórias mostram a mesma exibição durante toda a história, com anotações de texto e diferentes filtros aplicados a pontos distintos para suportar o arco da narrativa.

A tabela a seguir descreve sete abordagens de histórias de dados diferentes e fornece um exemplo de cada uma. Cada tipo de história de dados também é ilustrado na [Pasta de trabalho com exemplos de histórias de dados](http://public.tableau.com/profile/ben.jones#!/vizhome/WorldPopulationDay/1_ChangeOverTime?:embed=y&amp;:display_count=yes) no Tableau Public. Uma única história pode usar mais de uma abordagem — consulte [Exemplo - Uma história que analisa uma tendência](https://help.tableau.com/current/pro/desktop/pt-br/story_example.htm).

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>Tipo de história de dados</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Descrição</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/story_best_practices_changeovertime.png" alt="Um tipo de história de dados que muda ao longo do tempo."></p><p style="text-align: center;">Mudança ao longo do tempo</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>O que faz</b>: usa uma cronologia para ilustrar uma tendência.</p><p><b>Discussões que provoca </b>: por que isso aconteceu ou está acontecendo? O que podemos fazer para evitar ou deixar acontecer?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/story_best_practices_drilldown.png" alt="Um tipo de história de dados de detalhamento."></p><p style="text-align: center;">Detalhamento</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>O que faz</b>: define contexto para que o público-alvo entenda melhor o que está acontecendo em uma determinada categoria.</p><p><b>Discussões que provoca </b>: por que a pessoa, o lugar ou outro item é diferente? Como a apresentação da pessoa, do lugar ou do item é comparada?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/story_best_practices_zoomout.png" alt="Um tipo de história de dados com pontos importantes."></p><p style="text-align: center;">Pontos importantes</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>O que faz</b>: descreve como uma preocupação do público-alvo está relacionada à ideia geral.</p><p><b>Discussão iniciada</b>: como sua preocupação é comparada com a ideia geral? Qual é o efeito de uma área na ideia geral?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/story_best_practices_contrast.png" alt="Uma história de dados que mostra contraste entre dois assuntos."></p><p style="text-align: center;">Contraste</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>O que faz</b>: mostra como diferenciar dois ou mais assuntos.</p><p><b>Discussões que provoca</b>: por que estes itens são diferentes? como podemos fazer com que A faça o mesmo que B? Em que área devemos nos concentrar e qual é a melhor?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/story_best_practices_intersections.png" alt="Um tipo de história de dados de interseções."></p><p style="text-align: center;">Interseções</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>O que faz</b>: destaca mudanças importantes quando uma categoria ultrapassa a outra.</p><p><b>Discussões que provoca </b>: o que causa essas mudanças? São boas ou ruins? Como afetam outros aspectos do seu plano?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/story_best_practices_factors.png" alt="Um tipo de história de dados de fatores."></p><p style="text-align: center;">Fatores</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>O que faz</b>: explica um assunto ao dividi-lo em tipos em categorias.</p><p><b>Discussões que provoca</b>: devemos nos concentrar mais em uma determinada categoria? Estes itens afetam mais ou menos a métrica que nos preocupa?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/story_best_practices_outliers.png" alt="Um tipo de história de dados de exceções."></p><p style="text-align: center;">Exceções</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><b>O que faz</b>: mostra anomalias ou onde os itens são excepcionalmente diferentes.</p><p><b>Discussões que provoca </b>: por que este item é diferente?</p></td></tr></tbody></table>

## Manter a simplicidade

Um erro comum é tentar colocar muitas exibições e painéis em uma única história. O resultado é o excesso de pontos que aparecem para seus visualizadores.

A clareza de cada ponto da história também é importante. Observe sua história a partir da perspectiva de uma pessoa que nunca a viu. Cada elemento deve ter um objetivo. Se legendas, títulos e linhas de grade não forem necessários, livre-se deles!

<table class="table--plain"><tbody><tr><th style="text-align: center;">Antes</th><th style="text-align: center;">Depois</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/story_best_practices_declutter_before.png" alt="Uma história de dados confusa."></td><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/story_best_practices_declutter_after.png" alt="Uma história de dados simplificada."></td></tr></tbody></table>

## Usar "Ajustar para" nos painéis

Os painéis são ingredientes comuns nas histórias do Tableau. Nos painéis que você planeja incluir na história, é possível usar a opção Ajustar para em Tamanho no Painel. O painel será redimensionado de modo que se ajuste ao tamanho ideal para a história que você está criando.

![Um menu suspenso que lista tamanhos fixos para exibir seu painel.](/tableau/current/pt-br/pro/desktop/pt-br/Img/story_fit_to_story.png)

## Planejar para tempos de carregamento rápidos

A história mais linda do mundo não terá muito impacto se demorar muito para ser carregada na sua publicação. A demora é muito frustrante para as pessoas.

A filtragem é responsável pelos carregamentos lentos. Embora os filtros sejam eficientes na restrição da quantidade de dados que estão sendo analisados, também afetam o desempenho da consulta. Por exemplo, os filtros Excluir são mais lentos do que os filtros Manter apenas. Isso ocorre porque os filtros Excluir carregam todos os dados de uma dimensão em vez de carregar apenas o que você deseja manter. Com a [Ordem de operação do Tableau](https://help.tableau.com/current/pro/desktop/pt-br/order_of_operations.htm), é possível reduzir os tempos de carregamento.

Algumas decisões importantes de desempenho são feitas pelo autor antes de ele criar a primeira exibição ou história, no estágio de preparação de dados. Reserve um momento para se familiarizar com os dados trabalhados. Consulte [Conhecer seus dados no nível de banco de dados](https://help.tableau.com/current/pro/desktop/pt-br/perf_data.htm) e [Testar seus dados e usar extrações](https://help.tableau.com/current/pro/desktop/pt-br/perf_extracts.htm) na Ajuda on-line do Tableau Desktop para obter dicas sobre o que procurar e sobre formas inteligentes de trabalhar com os dados.