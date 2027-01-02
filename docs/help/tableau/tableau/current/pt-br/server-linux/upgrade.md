---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 123d3f77c6d887eb80c5ec239a06efdd90682aa4e000d702d5c1263ca0e1baf6
title: Visão geral da atualização do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb6bf3d405c1e15335d67556ad157e3d6612440ee8df599a281c69db0e45250c
description: Overview of upgrading Tableau Server on Windows.
---
[Pular para o conteúdo principal](#main-content)

# Visão geral da atualização do Tableau Server

Os tópicos nesta seção ajudam a atualizar uma instalação existente do Tableau Serverno Linux. Eles descrevem as etapas recomendadas de planejamento e teste _antes de_ executar a atualização. Oferecem informações sobre as práticas recomendadas e, quando estiver pronto para executar a atualização, as etapas para atualizar um servidor de nó único em uma instalação de vários nós. Onde possível, prevemos os possíveis problemas e os ajudamos a evitá-los.

**Observação:** use o [Tableau Release Navigator](https://public.tableau.com/shared/JJGWR3P65?:display_count=n&:origin=viz_share_link) para pesquisar recursos no Tableau Desktop, Server e Prep ou para ver uma lista completa de recursos ao comparar sua versão atual do Tableau com uma posterior.

Procurando o Tableau Server no Windows? Consulte [Visão geral da atualização do Tableau Server](https://help.tableau.com/current/server/pt-br/upgrade.htm "Abre o tópico em uma nova guia do navegador").

### Atualização de sistemas operacionais de computador

**Importante:** qualquer versão principal do sistema operacional ou atualização do kernel do sistema Linux. (por exemplo: RHEL 7.x para RHEL 8.x) deve ser feito usando as diretrizes Azul/Verde. **Não faça uma atualização de versão principal diretamente em uma máquina que já esteja executando o Tableau Server.** Mesmo se você seguir as etapas abaixo, o Tableau Server ficará em um estado instável se for iniciado.  
  
**Fazer uma atualização de versão principal do sistema operacional diretamente em uma máquina que esteja executando o Tableau Server tornará a instalação do Tableau Server incompatível.**  
  
Para obter mais detalhes sobre as atualizações azul/verde, consulte [Utilização de uma abordagem azul/verde para atualizar o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server-upgrade-blue-green.htm).

Se você estiver atualizando o sistema operacional do computador do Tableau Server ou os nós em um cluster, certifique-se de revisar e seguir as práticas recomendadas para atualizações. **Grandes atualizações (por exemplo:** **RHEL 7.x para RHEL 8.x****) deve ser feito usando as diretrizes Azul/Verde.** Para obter mais detalhes, consulte [Práticas recomendadas para atualizar o Computador com Tableau Server](https://help.tableau.com/current/server-linux/pt-br/upgrade_best_practices_server.htm) e [Utilização de uma abordagem azul/verde para atualizar o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server-upgrade-blue-green.htm).

**Importante:** a partir da versão 2026.3, o Tableau Server instala serviços que exigem a extensão pgvector no banco de dados PostgreSQL (repositório).Isso já está instalado a partir da versão 2026.2 do Tableau Server, mas se estiver usando um repositório externo, talvez seja necessário instalar e configurar a extensão pgvector separadamente.Para obter detalhes, consulte [Sobre o Tableau Server e a extensão pgvector no PostgreSQL](https://help.tableau.com/current/server-linux/pt-br/server_repository_pgvector.htm).

## Como escolher seu caminho de atualização

### Atualizações azul/verde

As atualizações azul/verde são um tipo especial de abordagem de atualização que fornece tempo de inatividade mínimo, mas requer uma equipe de TI experiente e recursos para implementação. Elas não são apropriadas para todas as organizações, mas podem ser a solução de atualização certa para aquelas com o conhecimento técnico e a equipe adequados. Para obter mais informações, consulte [Utilização de uma abordagem azul/verde para atualizar o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server-upgrade-blue-green.htm).

### Atualização no local

Para obter as etapas de atualização do Tableau Server no Linux, consulte [Atualização do Tableau Server (Linux)](https://help.tableau.com/current/server-linux/pt-br/sug_plan.htm).

## Outros artigos nesta seção