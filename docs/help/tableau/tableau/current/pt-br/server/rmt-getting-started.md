---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 73fb38d0ad029b98dec2002b48ac0d44e9ad48276b0a6ab0c1921b53a0bbf689
title: Introdução ao Resource Monitoring Tool
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/rmt-getting-started.md
canonical_url: https://help.tableau.com/current/server/pt-br/rmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb5922e984f3d928eda10715e3679e25e9143a7dea80efb4e8faa655c15273f7
description: Get started with the Tableau Resource Monitoring Tool, including prerequisites.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Começar a usar o Resource Monitoring Tool do Tableau

Este artigo o ajudará a começar a usar o Resource Monitoring Tool do Tableau. Ele contém links para outros artigos sobre informações que você precisa preparar antes de instalar o Resource Monitoring Tool, links para upgrade e outros recursos úteis.

Em um esforço para nos alinhar com os valores de Igualdade de nossa empresa, mudamos a terminologia não inclusiva sempre que possível. Como a alteração dos termos em determinados locais pode causar uma alteração significativa, mantemos a terminologia existente, Portanto, você pode continuar a ver os termos em comandos e opções da CLI, pastas de instalação e arquivos de configuração e outras instâncias. Para obter mais informações, consulte [Sobre o Tableau help](https://help.tableau.com/current/tableau/pt-br/about-tableau-help.htm).

## Pré-Instalação

### Compatibilidade do produto com o Tableau Server

O Resource Monitoring Tool pode ser instalado para monitorar as versões compatíveis do Tableau Server.

A tabela abaixo lista a compatibilidade da versão entre o Resource Monitoring Tool(RMT) e o Tableau Server:

<table style="width: 90%; margin-left: 0; margin-right: auto;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Versão do RMT</th><th>Suporte do sistema operacional</th><th><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> Versão</th></tr></thead><tbody><tr><td>2026.2.x</td><td>Windows, Linux</td><td>2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x, 2026.2.x</td></tr><tr><td>2026.1.x</td><td>Windows, Linux</td><td>2024.1.x, 2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x</td></tr><tr><td>2025.3.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x, 2025.3.x</p></td></tr><tr><td>2025.1.x, 2025.2.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x</p></td></tr><tr><td>2024.2.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x</p></td></tr><tr><td>2023.3.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x</p></td></tr><tr><td>2023.1.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x</p></td></tr><tr><td>2022.3.x</td><td>Windows, Linux</td><td><p>2022.3.x</p></td></tr></tbody></table>

### Compatibilidade do Resource Monitoring Tool Server (Servidor RMT) e do Agente

Geralmente, recomendamos que você instale a mesma versão do Servidor RMT e do Agente para ter certeza de que são compatíveis. Se você tiver Agentes usando versões não compatíveis com a versão do Servidor RMT, um incidente crítico será registrado. Para obter mais informações, consulte [Incidentes do agente](https://help.tableau.com/current/server/pt-br/rmt-incidents-agents-unlicensed.htm).

### Conceitos e termos

Familiarize-se com os conceitos e termos utilizados nos tópicos do Resource Monitoring Tool. Para obter mais informações, consulte [Conceitos](https://help.tableau.com/current/server/pt-br/rmt-concepts.htm).

### Arquitetura de instalação

O Resource Monitoring Tool tem dois componentes principais: Resource Monitoring Tool Server (Servidor RMT) e Agente. O Servidor RMT deve ser instalado em sua própria máquina, e o Agente é instalado em cada nó do cluster do Tableau Server. Para obter mais detalhes sobre a arquitetura de configuração, consulte [Instalar o Resource Monitoring Tool do Tableau](https://help.tableau.com/current/server/pt-br/rmt-admin-installation.htm).

Uma exibição de alto nível da configuração do Resource Monitoring Tool. Este diagrama mostra um cluster do Tableau Server de três nós.

![Diagrama ilustrando as relações entre um servidor mestre e clusters do Tableau Server para produção e desenvolvimento/teste.](/tableau/current/pt-br/server/pt-br/Img/rmt-setup-architecture.png)

### Requisitos mínimos de hardware e recomendações para o Resource Monitoring Tool

O Resource Monitoring Tool realiza todo o processamento, agregação, armazenamento e interface da Web para os dados de monitoramento coletados na instalação do Tableau Server. Para uso em produção, a máquina na qual você instala o Resource Monitoring Tool deverá atender ou exceder as recomendações mínimas de hardware. Para obter mais informações, consulte [Requisitos mínimos de hardware e recomendações para o Resource Monitoring Tool do Tableau](https://help.tableau.com/current/server/pt-br/rmt-min-hardware-req.htm).

### Lista de verificação de pré-instalação para Resource Monitoring Tool

Antes de instalar o Resource Monitoring Tool, examine estes itens de ação e conclua as etapas necessárias: lista de verificação de pré-instalação do [Lista de verificação de pré-instalação - Resource Monitoring Tool do Tableau](https://help.tableau.com/current/server/pt-br/rmt-install-checklist.htm)

## Atualização do Resource Monitoring Tool

Para obter instruções sobre como atualizar o Resource Monitoring Tool, consulte [Atualização do Resource Monitoring Tool](https://help.tableau.com/current/server/pt-br/rmt-admin-upgrade.htm).

## Solução de problemas

Certifique-se de verificar nossa [Solucionar problemas do Resource Monitoring Tool do Tableau](https://help.tableau.com/current/server/pt-br/rmt-faq.htm) para obter respostas a perguntas comuns antes de entrar em contato com o suporte.

## Outros artigos nesta seção