---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1f015225e9b31d6bdc35480ecb72fe01a90a2f4ee84dbfac8fd2d793d041bae
title: Práticas recomendadas para atualizar o Computador com Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/current/server/pt-br/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ec4e937e6989e3ed0858abc20dde8373079700cbc6024d3da7953725cea3bc1
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Práticas recomendadas para atualizar o Computador com Tableau Server

Este tópico fornece as etapas para fazer pequenas atualizações de versão ou patches em um computador executando o Tableau Server.

**Importante:** qualquer versão principal do sistema operacional ou atualização do kernel do sistema Linux. (por exemplo: Windows 2019 para Windows 2022) deve ser feito usando as diretrizes Azul/Verde. **Não faça uma atualização de versão principal diretamente em uma máquina que já esteja executando o Tableau Server.** Mesmo se você seguir as etapas abaixo, o Tableau Server ficará em um estado instável se for iniciado.  
  
**Fazer uma atualização de versão principal do sistema operacional diretamente em uma máquina que esteja executando o Tableau Server tornará a instalação do Tableau Server incompatível.**  
  
Para obter mais detalhes sobre as atualizações azul/verde, consulte [Utilização de uma abordagem azul/verde para atualizar o Tableau Server](https://help.tableau.com/current/server/pt-br/server-upgrade-blue-green.htm).

Para fazer uma atualização de versão secundária ou um patch do sistema operacional ou do kernel Linux de um computador executando o Tableau Server:

1. Use o TSM para interromper o Tableau Server:
    
    Em um prompt de comando, digite: `tsm stop` e aguarde até que todos os serviços sejam completamente interrompidos.
2. Pare os serviços administrativos do TSM executando o script `stop-administrative-services`, por padrão:
    
    `C:\Program Files\Tableau\Tableau Server\packages\scripts.<Build number>\stop-administrative-services.cmd`
3. Aplique o patch no sistema operacional conforme as instruções da sua equipe de TI ou do fornecedor do sistema operacional para todos os nós do cluster.
4. Se o patch exigir uma reinicialização do sistema operacional, certifique-se de que todos os hosts no cluster do Tableau Server concluam a reinicialização antes de reiniciar o Tableau Server.
5. Inicie o Tableau Server com o TSM:
    
    Em um prompt de comando, digite: `tsm start` e aguarde até que todos os serviços sejam completamente iniciados.