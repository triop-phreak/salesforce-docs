---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b7ccacb283ca3dd9c43f0faaccefafda499b245d7f5b8e7a0853e70cbe6df4fb
title: Atualização de vários nós - Executar instalação
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc927f3f9548785e0b29665f97701c9d58a7ab225c57c99a360a5d4d1344a331
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[Pular para o conteúdo principal](#main-content)

# Atualização de vários nós - Executar instalação

## Executar a instalação

1. Faça logon com as credenciais de um usuário com acesso ao sudo no nó inicial no cluster.
2. Navegue até o diretório onde você copiou o pacote `.rpm` ou `.deb` do Tableau Server.
3. Use o gerenciador de pacotes para instalar o pacote do Tableau Server.
    
    Você deve instalar a nova versão no mesmo local da versão existente. O local de instalação deve ser o mesmo em todos os nós. Não instale em um local usando um link simbólico ou para um diretório em um volume de Sistema de arquivos de rede (NFS).
    
    - Em distribuições do tipo RHEL, incluindo o CentOS, há a opção de instalar o Tableau em um local não padrão.
        
        - **Local padrão** — Para instalar o local padrão (`/opt/tableau/tableau_server`), execute os seguintes comandos, em que a `<version>` seja formatada como major-minor-maintenance (por exemplo: `2025-3-5`):
            
            `sudo yum update`
            
            `sudo yum install tableau-server-<version>.x86_64.rpm`
        - **Localização não padrão**— para instalar em um local não padrão, você deve usar o `rpm -i`. Além disso, será necessário instalar todos os pacotes dependentes. Consulte a observação abaixo.
            
            Execute o seguinte comando:
            
            sudo rpm -i --prefix /preferred/install/path tableau-server.rpm
        
        **Observação:** ao usar o `yum` para instalar o Tableau Server, todos os pacotes dependentes são baixados e instalados automaticamente. Esse é o método de preferência para instalar o Tableau. Se desejar instalar em um local não padrão ou se sua empresa não permite que você use o `yum` e requer que você instale usando o `rpm -i`, é necessário instalar todos os pacotes dependentes separadamente. Para obter informações sobre a instalação de pacotes dependentes, consulte [Instalação do Tableau Server em um computador fisicamente isolado com Linux](https://help.tableau.com/current/server-linux/pt-br/install_air_gapped.htm#InstallAirgap).
    - No Ubuntu, execute os seguintes comandos, em que a `<version>` seja formatada como major-minor-maintenance (por exemplo: `2019-2-5`):
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb

Continue a [Atualização de vários nós - Executar instalação em cada nó](https://help.tableau.com/current/server-linux/pt-br/server-upgrade-baseline-multinode-setup-add-nodes.htm).