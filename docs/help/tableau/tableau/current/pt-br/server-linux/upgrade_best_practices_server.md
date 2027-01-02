---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12e49f3b87552f05fa1f549de581fd049f6b3656918101ae16357f9e7caf8f4c
title: Práticas recomendadas para atualizar o Computador com Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 25a9396265499aa4f97c8120024fea3479166d70219243989be05e5dd2d1b0c2
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Práticas recomendadas para atualizar o Computador com Tableau Server

Este tópico fornece as etapas para fazer pequenas atualizações de versão ou patches em um computador executando o Tableau Server.

**Importante:** qualquer versão principal do sistema operacional ou atualização do kernel do sistema Linux. (por exemplo: RHEL 7.x para RHEL 8.x) deve ser feito usando as diretrizes Azul/Verde. **Não faça uma atualização de versão principal diretamente em uma máquina que já esteja executando o Tableau Server.** Mesmo se você seguir as etapas abaixo, o Tableau Server ficará em um estado instável se for iniciado.  
  
**Fazer uma atualização de versão principal do sistema operacional diretamente em uma máquina que esteja executando o Tableau Server tornará a instalação do Tableau Server incompatível.**  
  
Para obter mais detalhes sobre as atualizações azul/verde, consulte [Utilização de uma abordagem azul/verde para atualizar o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server-upgrade-blue-green.htm).

Para fazer uma atualização de versão secundária ou um patch do sistema operacional ou do kernel Linux de um computador executando o Tableau Server:

1. Use o TSM para interromper o Tableau Server:
    
    Em um prompt de comando, digite: `tsm stop` e aguarde até que todos os serviços sejam completamente interrompidos.
2. Pare os serviços administrativos do TSM executando o script `stop-administrative-services`, por padrão:
    
    `/opt/tableau/tableau_server/packages/scripts.<version_code>/stop-administrative-services`
3. Aplique o patch no sistema operacional conforme as instruções da sua equipe de TI ou do fornecedor do sistema operacional para todos os nós do cluster.
4. Se o patch exigir uma reinicialização do sistema operacional, certifique-se de que todos os hosts no cluster do Tableau Server concluam a reinicialização antes de reiniciar o Tableau Server.
5. Inicie o Tableau Server com o TSM:
    
    Em um prompt de comando, digite: `tsm start` e aguarde até que todos os serviços sejam completamente iniciados.