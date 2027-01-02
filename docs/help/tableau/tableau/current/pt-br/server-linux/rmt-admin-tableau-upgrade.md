---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd564495df56348806817cf124f9c8d5b683a0d0f06e9f3a8809e20ebd7bddd7
title: Atualização do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc17b3bec637beccdf335d68809d2cb153812546e565c13e4e524602c1b78dfd
description: Steps to follow when upgrading Tableau Server monitored by RMT.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Atualização do Tableau

Ao atualizar uma instalação do Tableau Server que é monitorada pelo Resource Monitoring Tool do Tableau, há algumas etapas adicionais que precisam ser seguidas.

## Garantir que o Resource Monitoring Tool suporte a nova versão do Tableau

Antes de atualizar o Tableau, você desejará certificar-se de que a versão do Resource Monitoring Tool instalada suporte à versão do Tableau para a qual você está atualizando.

A maneira mais rápida de verificar é fazer logon na interface da Web do Resource Monitoring Tool e navegar até a tela _Admin_ | _Environments_. Edite o ambiente que você está atualizando e verifique o menu suspenso da _Tableau Version_ para a versão à qual está sendo atualizada.

## Parar agentes

Os agentes do Resource Monitoring Tool devem ser interrompidos enquanto você atualiza o Tableau Server. Siga as etapas a seguir em cada máquina no cluster do Tableau Server.

Execute o seguinte comando como o usuário `tabrmt-master`:

`sudo su --login tabrmt-master`

`rmtadmin stop --agent`

## Atualizar o Tableau

Siga o processo normal para atualizar o Tableau Server. Esse processo é descrito [na documentação do Tableau Server](https://help.tableau.com/current/server/pt-br/upgrade.htm).

## Atualizar a versão do Tableau no Resource Monitoring Tool

1. Faça logon na interface da Web do Resource Monitoring Tool.
2. Vá para _Admin_ | _Environments_
3. Edite o ambiente que você atualizou.
4. Modifique a _Tableau Version_ para correspondência

## Reiniciar agentes

Após a conclusão da atualização, você estará pronto para reiniciar os agentes do Resource Monitoring Tool. Siga as etapas a seguir em cada máquina no cluster do Tableau Server.

Execute o seguinte comando como o usuário `tabrmt-master`:

`sudo su --login tabrmt-master`

`rmtadmin restart --agent`

## Quem pode fazer isso

Para atualizar o Resource Monitoring Tool, você deve ter o seguinte:

- Acesso total ao sudo para o usuário na máquina que você está instalando o Resource Monitoring Tool.
- Função de site Administrador no Tableau Server.
- Resource Monitoring Tool Conta de administrador.