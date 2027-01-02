---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b4ee431ca1fb0caebdf20aaa9cc9712c3d2c74e0c320e8b8e3b806ccad2eaad
title: Limpeza pós-atualização
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b625c1b5d416798fa728eab893eaeed59dc4b6743ff3fa5b5b4579e7eaf54895
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Pular para o conteúdo principal](#main-content)

# Limpeza pós-atualização

Como discutido no tópico [Como funciona a atualização do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server-upgrade-how-upgrade-works.htm), o processo de atualização do Tableau Server instala uma nova versão lado a lado com a versão existente. Agora que a atualização está concluída e verificada, você pode remover a versão mais antiga do Tableau Server para liberar o espaço em disco. Essa é uma etapa opcional.

## Desinstalar a versão anterior

Use este procedimento para liberar espaço em disco ao desinstalar pacotes de versões anteriores do Tableau Server depois de ter atualizado para uma nova versão.

1. Verifique o arquivo environment.bash para confirmar qual versão do Tableau Server que está sendo usada no momento. Em um prompt de comando, digite:
    
    grep TABLEAU\_SERVER\_DATA\_DIR\_VERSION /etc/opt/tableau/tableau\_server/environment.bash
2. Determine as versões do pacote do Tableau Server que estão instaladas no computador.
    
    - Em distribuições em RHEL, incluindo o CentOS, execute o comando a seguir:
        
        yum list installed tableau-server"\*"
    - No Ubuntu, execute o comando a seguir:
        
        apt list --installed tableau-server"\*"
3. Remova o pacote do Tableau Server com o gerenciador de pacotes.
    
    - Em distribuições em RHEL, incluindo o CentOS, execute o comando a seguir:
        
        sudo yum remove tableau-server-<version>.x86\_64
    - No Ubuntu, execute os comandos a seguir:
        
        ```
        sudo apt-get purge tableau-server-<version>
        ```