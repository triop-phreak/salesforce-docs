---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 88269d793413e80f035eba18873797d36ac10c477529328958b183eee2ebcc78
title: Integração da ciência de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_external_services.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_external_services.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f3266a3cf6c1e3888179a4c4b58680f87ee0fe2dea25c5365983e058c54e14f
description: Blueprint overview of integrating data science tools and external services with Tableau.
---
[Pular para o conteúdo principal](#main-content)

# Integração da ciência de dados

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

As equipes de ciência de dados usam um conjunto de ferramentas diversificado e em constante evolução para extrair informações dos dados. Quando as equipes podem integrar essas ferramentas diretamente às visualizações interativas do Tableau, usuários de toda a organização podem visualizar e entender análises extremamente sofisticadas. A partir do Tableau 2020.1, a [API de extensões de análise](https://tableau.github.io/analytics-extensions-api/) traz novas formas de expandir a funcionalidade do Tableau, pois permite que os desenvolvedores integrem novas linguagens de programação e softwares à linguagem de cálculo dinâmica do Tableau. Assim, todas as equipes relevantes podem participar do processo de ciência de dados.

Com o lançamento da API, os serviços externos do Python, do R e do MATLAB existentes do Tableau ficaram conhecidos como “extensões de análise”. A API de extensões de análise foi desenvolvida a partir da [API de serviços externos do TabPy](https://github.com/tableau/TabPy) original, e o TabPy pode ser considerado a implementação de referência da API do Tableau. Os usuários podem conectar seus próprios serviços usando o tipo de conexão TabPy/API externa no Tableau com a possibilidade de passar as credenciais por meio da autenticação básica e SSL.

Um dos principais casos de uso das extensões de análise é a integração de modelos preditivos às visualizações do Tableau. Integrações dinâmicas possibilitam previsões em tempo real com base nos dados mais recentes, testes flexíveis de hipóteses e previsões com base em conjuntos de dados filtrados que, em sua totalidade, seriam muito grandes para serem pré-processados. Combinar análises estatísticas avançadas com o Tableau permite que usuários de todos os níveis se beneficiem, mesmo que não tenham um conhecimento profundo dos pacotes e funções estatísticas subjacentes. É necessária uma configuração adicional no Tableau Server para habilitar a funcionalidade de análise avançada externa.

Para saber mais sobre a API de extensões de análise, participe do [Programa de desenvolvedores do Tableau](https://www.tableau.com/pt-br/developer).