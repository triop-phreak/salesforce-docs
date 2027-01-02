---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba02c0173dccb5bb81d3cf90667e2ab36bd24043e766284ec675c95c604e1a70
title: Inserir métricas em páginas da Web (descontinuado)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/embed_metrics.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/embed_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 208076cd67f0eeddd955f1042246b3e1c26e37e961b2dc0e676fc9d2382c82e9
description: Embed legacy metrics into webpages. This retired feature was replaced by Tableau Pulse.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Inserir métricas em páginas da Web (descontinuado)

**Descontinuação do recurso de métricas herdado**

O recurso de métricas herdado do Tableau foi descontinuado no Tableau Cloud em fevereiro de 2024 e no Tableau Server versão 2024.2. Em outubro de 2023, o Tableau descontinuou a habilidade de inserir métricas herdadas no Tableau Cloud e no Tableau Server versão 2023.3. Com o Tableau Pulse, desenvolvemos uma experiência aprimorada para monitorar métricas e fazer perguntas sobre seus dados. Para obter mais informações, veja [Criar métricas com o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm) para conhecer a nova experiência e [Criar e solucionar problemas de métricas (descontinuado)](https://help.tableau.com/current/online/pt-br/metrics_create.htm) para o recurso descontinuado.

Você pode incorporar métricas para exibi-las ao lado de outro conteúdo da web, no contexto em que são mais relevantes para seus visualizadores. Ao carregar uma métrica inserida, você obtém os dados mais recentes disponíveis, porque está se conectando diretamente aos seus dados no Tableau Server ou Tableau Cloud.

Para inserir métricas em uma página da Web, copie o código HTML inserido fornecido no Tableau Server ou Tableau Cloud ou use o exemplo de JavaScript mostrado abaixo. Você pode incorporar várias métricas em uma única página, desde que as métricas venham do mesmo site do Tableau.

As métricas inseridas funcionam com os mesmos navegadores da web compatíveis com o Tableau Cloud e o Tableau Server. Para obter uma lista de navegadores compatíveis, consulte as [especificações técnicas](https://www.tableau.com/pt-br/products/techspecs). Embora a inserção seja aceita pelo Safari, os visualizadores devem desativar “Evitar rastreamento entre sites” para ver o conteúdo inserido.

O código inserido e os parâmetros para métricas inseridas diferem daqueles usados para visualizações inseridas. Para obter informações sobre como inserir exibições, consulte [Inserir exibições em páginas da Web](https://help.tableau.com/current/pro/desktop/pt-br/embed.htm).

**Observação:** o administrador do Tableau pode limitar os sites em que a inserção é permitida ou desabilitar totalmente a inserção. Se a métrica inserida não for carregada, verifique com o administrador se o site em que você a incorporou está na lista de permissões de incorporação. Para obter informações, consulte [Configurações do site do Tableau para inserção](https://help.tableau.com/current/api/embedding_api/pt-br/docs/embedding_api_site.html).

## Copie o código de inserção

A maneira mais rápida de inserir uma métrica é copiando o código inserido fornecido pelo Tableau.

1. No Tableau Cloud ou Tableau Server, navegue até a página de detalhes da métrica que deseja inserir.
2. Clique no botão Compartilhar métrica.
3. Clique em Copiar código de inserção.  
    ![Botão Copiar código inserido na caixa de diálogo de compartilhamento](/tableau/current/pt-br/pro/desktop/pt-br/Img/share_embed_code_metrics.png)
4. Cole o código inserido na página da Web onde deseja inserir a métrica.

## Escreva seu próprio código de inserção

Ao copiar o código inserido do Tableau Server ou Tableau Cloud, você está copiando o código HTML inserido, sem nenhum parâmetro opcional. Se desejar mais controle sobre a métrica inserida, você pode personalizar o HTML ou usar o exemplo de JavaScript para escrever seu próprio script.

### Exemplo de HTML

```
<tableau-metric
	src='https://mycompany/#/metrics/1'
	link-target='https://example.com'>
</tableau-metric>
<script type='module' src='https://mycompany/javascripts/api/tableau.metric.1.latest.min.js'></script>
```

### Exemplo de JavaScript

```
<div id='metricDiv'/>
<script type='module'>
	import { TableauMetric } from 'https://mycompany/javascripts/api/tableau.metric.1.latest.min.js';
				
	let metric = new TableauMetric();

	metric.src = 'https://mycompany/#/metrics/1';
	metric.linkTarget = 'https://example.com';document.getElementById('metricDiv').appendChild(metric);
</script>
```

## Parâmetros para código inserido

Os parâmetros para o código de inserção podem ser usados para personalizar as opções de inserção de HTML e JavaScript.

<table class="table--plain"><thead><tr><th>Parâmetro</th><th>Valores</th><th>Descrição</th><th>Exemplo</th></tr></thead><tbody><tr><td>src<br>(obrigatório)</td><td>cadeia de caracteres</td><td>A URL da métrica no Tableau Server ou no Tableau Cloud.</td><td><code>https://mycompany/#/metrics/1</code></td></tr><tr><td><p>link-target (HTML)</p><p>linkTarget (JavaScript)<br></p><p>(opcional)</p></td><td>cadeia de caracteres</td><td>A URL para o qual os visualizadores serão direcionados se clicarem na métrica. Se nenhum destino for especificado, a métrica inserida será vinculada à URL de origem.</td><td><code>http://example.com</code></td></tr></tbody></table>

## Autenticação para métricas inseridas

As métricas inseridas seguem as mesmas restrições de permissão e licenciamento usadas no Tableau Server e no Tableau Cloud. Para ver uma métrica inserida, o visualizador deve entrar em uma conta no site do Tableau de onde a métrica está inserida. Ao contrário das visualizações inseridas, as métricas inseridas não permitem o uso de uma conta de Convidado para exibir as métricas aos visualizadores que não estão conectados.

Os visualizadores que não entraram no Tableau Server ou Tableau Cloud em outra guia serão solicitados a entrar na própria métrica inserida. Para fazer login com sucesso a partir de uma métrica inserida, o navegador do visualizador deve ser configurado para permitir cookies de terceiros.

As métricas inseridas oferecem suporte a todos os métodos de autenticação para Tableau Server e Tableau Cloud, com exceção da autenticação confiável. Para métricas inseridas do Tableau Server, o servidor deve usar HTTPS para proteger a comunicação.

Para habilitar uma experiência de logon único de métricas inseridas, o administrador do Tableau deve configurar uma relação de confiança entre o Tableau Server e um servidor de autorização externo (somente Tableau Server) ou um aplicativo conectado ao Tableau e uma página da Web. Para obter mais informações, consulte [Registrar EAS para habilitar SSO para conteúdo inserido](https://help.tableau.com/current/server-linux/pt-br/connected_apps_eas.htm) na ajuda do Tableau Server ou [Configurar Tableau Connected Apps para habilitar SSO para conteúdo inserido](https://help.tableau.com/current/online/pt-br/connected_apps.htm) na ajuda do Tableau Cloud.

## Como as URLs da métrica são estruturadas

Para inserir uma métrica, você especifica a URL da métrica e a URL do JavaScript usado para renderizar a métrica. Os URLs de métrica seguem padrões ligeiramente diferentes no Tableau Cloud, ambientes do Tableau Server com um único site e ambientes do Tableau Server com vários sites. Se você não tiver certeza de como formatar a URL, copie o código de inserção, pois ele inclui a URL da métrica e a URL do JavaScript.

As métricas devem ser hospedadas no Tableau Server ou Tableau Cloud. Você não pode inserir uma métrica de um arquivo local.

### Estrutura de URL da métrica

- Site do Tableau Cloud: `https://<pod>.online.tableau.com/#/site/<sitename>/metrics/<metric>`
- Site único do Tableau Server (ou o site padrão):`https://<servername>/#/metrics/<metric>`
- Vários sites do Tableau Server:`https://<servername>/#/site/<sitename>/metrics/<metric>`

### Estrutura de URL do JavaScript

A URL da métrica muda com base no site do qual você está inserindo, mas a URL do JavaScript que renderiza a métrica não muda, porque não inclui o site.

- Site do Tableau Cloud: `https://<pod>.online.tableau.com/javascripts/api/tableau.metric.1.latest.min.js`
- Tableau Server: `https://<servername>/javascripts/api/tableau.metric.1.latest.min.js`