---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db6396efd5a973fa041327f23066ed50db5af664eb50aae97a1ec8e7f1bf89c5
title: Manutenção do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 21b8a6982070d428c4f26faf11da163a3da539cdf61bf549101dd7c5c3d36630
description: Blueprint overview of regular maintenance activities that keep a Tableau deployment running smoothly.
---
[Pular para o conteúdo principal](#main-content)

# Manutenção do Tableau

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

À medida que o uso da análise cresce em toda a organização, o Tableau se torna essencial para as decisões de negócios baseada em dados. As atividades de manutenção regulares garantem o funcionamento da implantação do Tableau nas melhores condições. O monitoramento de dados será o motivador por trás de muitas decisões de manutenção.

Você vai operacionalizar os processos de gerenciamento de mudanças para oferecer suporte ao aumento do uso de análises, incluindo ajustes de desempenho, testes de carga e planejamento de capacidade para o Tableau Server. Tanto para o Tableau Server quanto para o Tableau Cloud, as atualizações devem ser planejadas e executadas com os planos de comunicação, educação e suporte para mudar para uma nova versão do Tableau.

## Tableau Server

Os administradores do Tableau Server serão responsáveis por verificar o status do servidor, analisar e monitorar a atividade do servidor, gerenciar tarefas agendadas e executar outras atividades de manutenção. As atividades de manutenção do Tableau Server estão listadas na tabela abaixo:

<table class="table--plain"><thead><tr><th><p>Tarefa</p></th><th><p>Descrição</p></th><th><p>Com</p></th><th><p>Frequência</p></th></tr></thead><tbody><tr><td><p>Sincronização do Active Directory</p></td><td><p>Sincroniza grupos do Active Directory</p></td><td><p>Configurações do Tableau Server</p></td><td><p>Diariamente</p></td></tr><tr><td><p>Backup do ambiente de produção</p></td><td><p>Cria uma cópia do conteúdo e das configurações em um local fora do cluster do Tableau Server, mantendo dados dos últimos sete dias.</p></td><td><p>CLI do TSM</p></td><td><p>Diariamente</p></td></tr><tr><td><p>Restaurar produção para o ambiente de teste</p></td><td><p>Coloca o ambiente de teste no estado atual do ambiente de produção</p></td><td><p>CLI do TSM</p></td><td><p>Antes do teste de carga, de testar uma atualização ou de participar do programa beta</p></td></tr><tr><td><p>Manutenção do banco de dados/</p><p>Limpeza do arquivo de registro</p></td><td><p>Remova e arquiva arquivos de log, arquivos temporários e linhas da tabela http_requests do Tableau Server no banco de dados PostgreSQL do Tableau Server</p></td><td><p>CLI do TSM</p></td><td><p>Mensalmente</p><p>&nbsp;</p></td></tr><tr><td><p>Teste de carga/<br>Planejamento de capacidade</p></td><td><p>Ajuda a entender a capacidade do Tableau Server em relação ao ambiente, aos dados, à carga de trabalho e ao perfil de uso da sua organização</p></td><td><p>TabJolt (somente Windows)</p></td><td><p>Trimestralmente</p></td></tr><tr><td><p>Gerenciamento de recursos</p></td><td><p>Arquiva conteúdo obsoleto não acessado em 180 dias</p></td><td><p>Exibição administrativa</p></td><td><p>Duas a quatro vezes por ano antes da atualização</p></td></tr><tr><td><p>Atualizações</p></td><td><p>Processo para avaliar novas versões e planejar/executar a atualização</p></td><td><p>CLI do TSM</p></td><td><p>Cadência acordada entre patrocinadores e equipe de projeto</p></td></tr></tbody></table>

## Tableau Cloud

Um dos benefícios do Tableau Cloud é o fato de ele ser gerenciado pela Tableau por ser uma plataforma de análise SaaS. Como resultado, são necessárias atividades mínimas de manutenção:

<table class="table--plain"><colgroup><col style="width: 135px;"><col style="width: 460px;"><col style="width: 83px;"><col></colgroup><thead><tr><th><p>Tarefa</p></th><th><p>Descrição</p></th><th><p>Com</p></th><th><p>Frequência</p></th></tr></thead><tbody><tr><td><p>Gerenciamento de conteúdo obsoleto</p></td><td><p>Arquiva conteúdo obsoleto não acessado em 180 dias</p></td><td><p>Exibição administrativa</p></td><td><p>Duas a quatro vezes por ano</p></td></tr><tr><td><p>Atualizações do cliente</p></td><td><p>Processo para avaliar novas versões e planejar/executar a atualização do cliente</p></td><td><p>Testes do cliente</p></td><td><p>Lançamento agendado</p></td></tr></tbody></table>

## Outros artigos nesta seção