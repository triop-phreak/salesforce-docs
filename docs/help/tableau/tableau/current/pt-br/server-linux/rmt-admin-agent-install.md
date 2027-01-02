---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd38404811ca11594aa097f6244231fbe4a2671777d97693721599496d6a4ff6
title: Instalar o Agente usando interface da Web
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-admin-agent-install.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-admin-agent-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b37f5e79f98d8001d06b4e16bb1c7ee06f7beedd4b825f448e769e49f761b69
description: Install the Resource Monitoring Tool Agent using the web interface.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Instalar o Agente usando interface da Web

O Agente é um processo leve que consome recursos mínimos do servidor e envia dados ao Resource Monitoring Tool Server (RMT Server). Instale o Agente do Resource Monitoring Tool em cada um dos nós do Tableau Server. Para instalar e registrar um Agente, baixe o arquivo de configuração bootstrap do agente e salve-o em um local acessível a partir dos nós do agente Resource Monitoring Tool.

Atualmente, a instalação pela interface da Web é aceita apenas em instalações do Windows. Se você quiser instalar no Linux, consulte [Instalar o Agente usando a linha de comando](https://help.tableau.com/current/server-linux/pt-br/rmt-admin-agent-install-cli.htm).

**Observação**: a partir da versão 2026.3.4, uma atualização para o instalador do Windows alterou um pouco o fluxo de trabalho de instalação.

## Antes da instalação

- Baixe o arquivo bootstrap. **Os arquivos de bootstrap são válidos apenas por 24 horas após o download. Você precisará gerar novamente o arquivo de bootstrap se aquele que você está usando tiver mais de 24 horas.**
- O registro do Agente precisará se comunicar por meio de um ponto de extremidade https e RabbitMQ para concluir. Certifique-se de que ambas as portas 443 e 5672 estejam abertas para essas comunicações.

## Etapas para baixar o arquivo bootstrap do agente

Use as etapas a seguir se ainda não tiver baixado o arquivo bootstrap do RMT Server.

1. Usando a interface na Web (_https://<hostname>_) no RMT Server, no menu Admin, selecione Environments.
2. O arquivo bootstrap pode ser baixado diretamente da guia Visão geral do ambiente na página inicial.
    
    **Observação:** se você não criou um ambiente como parte da configuração do RMT Server, siga as etapas de 12 a 15 descritas no tópico [Instalar o RMT Server usando interface da Web](https://help.tableau.com/current/server-linux/pt-br/rmt-admin-master-install.htm).
3. Salve o arquivo de configuração bootstrap em um local acessível a partir dos nós do Tableau Server onde você instalará o Agente Resource Monitoring Tool.

## Etapas para instalar o Agente

Atualmente, a instalação através da interface da Web é aceita apenas em [instalações do Windows](https://help.tableau.com/current/server-linux/pt-br/rmt-admin-agent-install.htm#steps-to-install-agent). Se você quiser instalar no Linux, consulte [Instalar o Agente usando a linha de comando](https://help.tableau.com/current/server-linux/pt-br/rmt-admin-agent-install-cli.htm).

## Quem pode fazer isso

Para instalar o Resource Monitoring Tool, você deve ter o seguinte:

- Permissões de administrador na máquina que você está instalando o Resource Monitoring Tool.
- Função de site Administrador no Tableau Server.

## Próximas etapas

[Configuração do servidor do Resource Monitoring Tool](https://help.tableau.com/current/server-linux/pt-br/rmt-config-configGui.htm#post-install-config)