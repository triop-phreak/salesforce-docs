---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f0b856a529f36cc249a2296a16500effcd5eebdd8ce8ce6fa62b315f00b1e75
title: Atualização de servidor único - Executar instalação
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server-upgrade-baseline-singlenode-setup.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server-upgrade-baseline-singlenode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd0e81eb86688f37e410d9dce91e049ecc9318c2aa3eeda8be95e4c1edee95bc
description: Run Setup to upgrade a single-node Tableau Server installation.
---
[Pular para o conteúdo principal](#main-content)

# Atualização de servidor único - Executar instalação

## Executar a instalação

Siga estas etapas para atualizar uma instalação de nó único do Tableau Server.

1. Faça logon com as credenciais de um usuário com acesso ao sudo no computador que estiver atualizando.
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
4. Execute o script de atualização.
    
    Se o Tableau Server não for interrompido ao executar o script, você será avisado pelo script que ele vai interromper o servidor. Você também pode optar por interromper o servidor antes de executar o script usando o comando `tsm stop`. O Tableau Server deve ser interrompido para concluir a atualização.
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/upgrade-tsm --accepteula
    
    em que `<version_code>` é o formato longo da nova versão para a qual você está atualizando, por exemplo, `scripts.20183.18.1128.2033`.
    
    Quando você faz upgrade, o script é executado usando a conta à qual você está conectado. Se solicitado, digite a senha. Para obter mais informações, consulte [O que mudou - O que é preciso saber antes da atualização](https://help.tableau.com/current/server-linux/pt-br/upgrade_know_before.htm#NoPasswordUpgrade-19-3). É possível especificar um usuário diferente com permissões administrativas usando a opção `-u`. Você também pode especificar um usuário com permissões administrativas no computador onde o nó inicial está instalado. Será solicitada a senha do usuário administrativo.
    
    Para ver todas as opções disponíveis do script `upgrade-tsm`, use a opção `-h`. Por exemplo: 
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/upgrade-tsm -h
5. Quando a atualização for concluída, saia da sessão de terminal e faça logon novamente. Isso garante que a sessão usará a versão atualizada do TSM.
6. Inicie o Tableau Server:
    
    `tsm start`

Continue para [Verificar a atualização do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server-upgrade-baseline-verify-ug.htm).