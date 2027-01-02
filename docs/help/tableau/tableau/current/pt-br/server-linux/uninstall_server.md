---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 328e842faa0c0d14eb61845a5d1786176f89bd7daa0e2baf4a7a60ab09894d46
title: Desinstalar o Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/uninstall_server.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/uninstall_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc7cc004ff6fdee6a49b539eef085eb2b06afe55793dce739c39729a3b750074
description: Uninstall a version of Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Desinstalar o Tableau Server

Não desinstale o Tableau antes da atualização. Para obter detalhes sobre atualização, consulte [Atualização do Tableau Server (Linux)](https://help.tableau.com/current/server-linux/pt-br/sug_plan.htm).

É possível ter várias versões do Tableau Server instaladas ao mesmo tempo. Isso permite executar a maior parte de uma atualização enquanto uma versão existente está em execução e reduz o tempo de inatividade e o impacto para os usuários. Depois de atualizar, você pode desinstalar a versão anterior. Isso libera espaço em disco. Não é necessário desinstalar a versão anterior.

Este artigo explica como desinstalar versões anteriores depois de atualizar para uma versão mais recente.

## Desinstalação e remoção completa do Tableau Server

Existem dois cenários principais de "desinstalação" compatíveis com o Tableau Server no Linux:

- **Desinstalar o Tableau Server:** _após atualizar_ para uma nova versão do Tableau Server, você pode desinstalar a versão anterior para liberar espaço em disco. Continue a leitura para obter informações sobre como desinstalar o Tableau.
- **Remover o Tableau Server:** se você quiser remover o Tableau Server completamente de um computador, use um script fornecido pelo Tableau para remover o Tableau Server e todos os arquivos relacionados. _Esse procedimento remove todos os dados, bem como os componentes do servidor, portanto, só deverá ser realizado se você souber que deseja redefinir o computador para um estado anterior ao Tableau._ Poderá ser necessário fazer isso se o Suporte técnico recomendar essa etapa ao solucionar um problema de instalação. É recomendável criar um backup dos dados antes de remover o Tableau. Salve o arquivo de backup em um local seguro no computador que não faça parte da instalação do Tableau. Remova completamente o Tableau Server sem desinstalar nenhuma versão primeiro. O script desinstalará todas as versões existentes encontradas no computador. Se já tiver desinstalado a versão existente e agora quiser remover o Tableau completamente, você poderá encontrar o script para fazer isso em um local temporário. Para obter mais detalhes, consulte [Remover o Tableau Server do computador](https://help.tableau.com/current/server-linux/pt-br/remove_tableau.htm).

## Desinstalar um pacote do Tableau Server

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

### Reinstalar um pacote do Tableau Server que foi desinstalado acidentalmente

_Não_ desinstale o pacote de sua versão em execução do Tableau Server. Isso inativa o servidor. Para remover completamente o Tableau Server e todos os seus arquivos, consulte [Remover o Tableau Server do computador](https://help.tableau.com/current/server-linux/pt-br/remove_tableau.htm).

Durante a desinstalação do pacote do Tableau Server de sua instância atual, as seguintes operações são executadas:

- Todos os arquivos em /opt/tableau/tableau\_server são removidos. Esses são os arquivos de instalação não modificados.
- Os serviços do Tableau Server são interrompidos e desativados.
- Os arquivos de serviço de todos os serviços do Tableau Server são mantidos.
- Os arquivos de dados são mantidos no local adequado

Se desinstalar acidentalmente o pacote da versão em execução do Tableau Server, siga este procedimento para corrigir a situação.

Para reinstalar após desinstalar a instância em execução do Tableau Server:

1. Reinstale o pacote da versão desinstalada por acidente.
2. Execute `initialize-tsm`.

## Outros artigos nesta seção