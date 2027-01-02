---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 854fc944cbb42496625e2d8003597e99f5454d56a2aead0d41c4114685d922f6
title: Integrar previsões do Einstein Discovery no Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/einstein_discovery_predictions.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/einstein_discovery_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a889408777d70ce2a6ae0517c9987f76480d5abfb3d3be54cf369dde117d8b2
description: Integrate Einstein Discovery predictions into Tableau views via calculated fields and extensions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Integrar previsões do Einstein Discovery no Tableau

Revele previsões dinâmicas do Einstein Discovery em exibições e painéis do Tableau. No Tableau 2021.1 e posterior, você pode acessar a eficiência das previsões do Einstein Discovery desta forma:

- Conecte-se à [extensão de análise do Einstein Discovery](#Analytic) para interagir com modelos preditivos alimentados pelo Einstein Discovery no Tableau.
- Incorporar previsões em uma pasta de trabalho do Tableau colando no Tableau os [scripts de cálculo de tabela gerados de Einstein Discovery](#Access) em campos calculados pelo Tableau.
- Dê aos usuários previsões dinâmicas e sob demanda com base em seus dados do Tableau usando a [extensão do painel Einstein Discovery](#Einstein).
- No Tableau Prep, [adicione etapas de previsão do Einstein Discovery aos fluxos](https://help.tableau.com/current/prep/pt-br/prep_predictions.htm) para enriquecer a saída de fluxo com previsões e, opcionalmente, melhorias e fatores principais.

**Observação**: para obter uma introdução ao Einstein Discovery no Tableau, consulte a página [Einstein Discovery no Tableau](https://www.tableau.com/pt-br/products/add-ons/einstein-discovery) e a [demonstração](https://www.tableau.com/pt-br/learn/webinars/einstein-discovery-tableau-demo) em [tableau.com](https://www.tableau.com/pt-br/) .

## O que é Einstein Discovery?

O Einstein Discovery é uma ferramenta de análise que aumenta a análise de dados com a eficiência da inteligência artificial usando modelos de aprendizado de máquina e análise estatística abrangente. O Einstein Discovery rapidamente peneira milhões de linhas de dados para encontrar correlações importantes, prever resultados e sugerir maneiras de melhorar esses resultados previstos.

Para obter mais informações sobre o Einstein Discovery, consulte a trilha [Obtenha informações com o Einstein Discovery](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) em [Trailhead](https://trailhead.salesforce.com/en/home).

**Observação**: o Einstein Discovery no Tableau é alimentado por [salesforce.com](https://www.salesforce.com/). Consulte seu contrato com a [salesforce.com](https://www.salesforce.com/) para obter os termos aplicáveis.

## Requisitos para acesso

Para configurar e usar as previsões do Einstein Discovery no Tableau, você e qualquer pessoa que esteja visualizando previsões em uma pasta de trabalho do Tableau precisarão de licenças, acesso e permissões específicos no Salesforce e no Tableau.

#### Requisitos do Salesforce

A integração do Tableau com o Einstein Discovery é aceita na versão 21.1 do Tableau ou posterior. A integração requer:

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">requisito</th><th class="table--plain" style="text-align: left;">description</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licença do Salesforce</b></p></td><td class="table--plain"><p>Uma das seguintes licenças:</p><ul><li>Licença Einstein Discovery no Tableau</li><li>Licença Tableau CRM Plus</li><li>Licença Einstein Predictions</li></ul><p>Essas licenças estão disponíveis por um custo extra.</p></td></tr><tr><td class="table--plain"><p><b>Conta de usuário do Salesforce</b></p></td><td class="table--plain"><p>Conta configurada para acessar o Einstein Discovery.</p><p>Se você usar a licença do Einstein Discovery no Tableau, sua conta de usuário deve ter a permissão do sistema de <b>Exibir recomendações do Einstein Discovery via API Connect</b> atribuída a ela.</p><p>Se você usar a licença Tableau CRM Plus ou Einstein Predictions:</p><ul><li>Para obter previsões usando previsões já implantadas do Einstein Discovery, a conta deve ter a permissão do sistema de <b>Exibir recomendações do Einstein Discovery</b> atribuída a ele.</li><li>Para criar, implantar e gerenciar previsões no Einstein Discovery, a conta deve ter a <b>Permissão de gerenciamento do Einstein Discovery</b> atribuída a ela.</li></ul><p>Para configurar as contas de usuário, consulte <a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="Link para o tópico de ajuda Configurar o Einstein Discovery no Salesforce." alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">Configurar o Einstein Discovery</a> na ajuda do Salesforce.</p></td></tr><tr><td class="table--plain"><p><b>Configurações do administrador</b></p></td><td class="table--plain"><p>Os administradores da Salesforce precisarão:</p><ul><li><b>Extensão Analytics</b>: configurar o Salesforce para <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">Criar um aplicativo conectado</a> para o Tableau Server<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">(básico</a>). Obrigatório apenas para Tableau Server.</li><li><b>Extensão de Painel</b>: adicione o domínio do site do Tableau Server ou Tableau Cloud à lista de permissões de compartilhamento de recursos entre origens (CORS) da Salesforce.</li></ul></td></tr></tbody></table>

#### Requisitos do Tableau  
  

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">requisito</th><th class="table--plain" style="text-align: left;">description</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licença e permissões de tableau</b></p></td><td class="table--plain"><p>Os autores que precisam configurar a extensão do painel Einstein Discovery precisarão de uma licença Creator ou Explorer e permissões que lhes permitam editar e salvar pastas de trabalho.</p><p>Creators, Explorers e Viewers precisarão fazer logon na conta da organização Salesforce para acessar previsões na extensão do painel do Einstein Discovery no Tableau.</p></td></tr><tr><td class="table--plain"><p><b>Conta de usuário do Tableau</b></p></td><td class="table--plain"><p>No Tableau Cloud e no Tableau Server, os usuários podem salvar as credenciais da conta de usuário do Salesforce junto com a conta de usuário do Tableau.</p></td></tr><tr><td class="table--plain"><p><b>Configurações do administrador</b></p></td><td class="table--plain"><p>Os administradores do Tableau Server precisarão configurar o Tableau Server para OAuth (permite o acesso às previsões do Tableau). Para obter mais informações, consulte <a href="https://help.tableau.com/current/server/pt-br/config_einstein_extensions.htm" target="_blank">Configurar integração do Einstein Discovery</a> na ajuda do Tableau Server.</p><p>Para permitir que os usuários vejam previsões nos cálculos de tabela publicados, os administradores do Tableau Server precisam habilitar extensões de análise para o site. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server/pt-br/config_r_tabpy.htm" target="_blank">Configurar conexão com extensões do Analytics</a> na ajuda do Tableau Server.</p><p>Para obter mais informações sobre a configuração do Tableau Server, consulte <a href="https://help.tableau.com/current/server/pt-br/config_einstein_extensions.htm" target="_blank">Configurar a integração do Einstein Discovery (Tableau Server)</a>.</p><p>Para obter mais informações sobre a configuração do Tableau Cloud, consulte <a href="https://help.tableau.com/current/online/pt-br/config_einstein_extensions.htm" target="_blank">Configurar a integração do Einstein Discovery (Tableau Cloud)</a>.</p></td></tr></tbody></table>

## Suporte de extensão de análise para previsões do Einstein Discovery

O Einstein Discovery no Tableau traz previsões e melhorias confiáveis e intuitivas do Einstein Discovery para todos os usuários do Tableau em toda a sua organização. Os criadores da pasta de trabalho podem criar e compartilhar visualizações e painéis que integram dinamicamente previsões de modelos preditivos implantados no Salesforce [Einstein Discovery](https://help.salesforce.com/articleView?id=sf.bi_edd_about.htm&type=5).

Os criadores criaram a extensão de análise do Einstein Discovery para uso em uma pasta de trabalho e, em seguida, podem incorporar previsões alimentadas pelo Einstein Discovery diretamente no Tableau usando os campos calculados.

![Uma caixa de diálogo com uma mensagem para conectar ao Einstein Discovery.](/tableau/current/pt-br/pro/desktop/pt-br/Img/external_analytics_05.png)

### Acessar previsões do Einstein Discovery em campos calculados pelo Tableau

Com o Tableau conectado à extensão de análise Einstein Discovery, você pode incorporar previsões diretamente em campos calculados. No Salesforce, use o Gerenciamento do modelo para gerar automaticamente um script de cálculo de tabela tableau e, em seguida, cole esse script em um campo calculado para uso em uma pasta de trabalho do Tableau. O script de cálculo de tabela acessa modelos preditivos implantados no Salesforce chamando a ID de previsão e passando os dados necessários para o modelo.

![Um trecho de código mostrando um script que define um modelo de previsão para entrega no prazo.](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_calcfieldscript.png)

Você pode criar visualizações com previsão aprimorada no Tableau Desktop, Tableau Cloud ou Tableau Server ou publicá-las na Web.

Para obter mais detalhes, consulte [Einstein Discovery](https://help.tableau.com/current/pro/desktop/pt-br/r_connection_manage.htm#Einstein2) em [Passar expressões com extensões de análise](https://help.tableau.com/current/pro/desktop/pt-br/r_connection_manage.htm).

## Extensão do painel do Einstein Discovery no Tableau

Integrar previsões sob demanda e interpretáveis do Einstein Discovery nos painéis do Tableau. Os criadores geram planilhas e o painel e, em seguida, configuram a extensão do painel Einstein Discovery para usar uma definição de previsão de Einstein Discovery selecionada, que usa dados de origem disponíveis no painel para obter previsões. Os visualizadores e usuários do painel podem clicar em diferentes marcas na visualização do Tableau para explorar previsões.

![Um exemplo de painel com previsões do Einstein Discovery](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_dashext_intro.gif)

Para obter mais informações, consulte [Explorar previsões no Tableau com a extensão do painel Einstein Discovery](https://help.tableau.com/current/pro/desktop/pt-br/einstein_discovery_dashboard_extension.htm).

## Outros artigos nesta seção