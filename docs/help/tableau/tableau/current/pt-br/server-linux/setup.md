---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aab606bf39e84f84a8a9d2bb84d2548d67a4ca27a17af23365580dbcfcd514ab
title: Instalar e inicializar o TSM
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/setup.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 539f566583ab32a0b934bf76896e803161cc863cb6eb6c8050775c68bb768cf0
description: Install Tableau Services Manager (TSM) and Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Instalar e inicializar o TSM

Esse tópico é um guia pelo processo de instalação do Tableau Server e pela inicialização do Tableau Services Manager (TSM).

**Importante:** não instale uma versão beta do Tableau Server no seu ambiente de produção. Nunca se deve restaurar uma instalação de produção do Tableau Server por meio de um backup de uma versão beta.

## Pré-requisitos

Antes de prosseguir, analise o tópico, [Antes da instalação...](https://help.tableau.com/current/server-linux/pt-br/requ.htm).

### Consultar parâmetros de inicialização opcional

Antes de instalar e inicializar o TSM, é importante que consulte os parâmetros que pode ter definido opcionalmente como parte da operação de inicialização. Só é possível executar o `initialize-tsm` uma vez, então certifique-se de executá-lo com todas as opções que sua empresa precisa. Algumas opções, como usuário e grupo do sistema não padrão, só podem ser configuradas como parte da operação de inicialização. Outras configurações, como as configurações do proxy de encaminhamento e porta dinâmica, podem ser definidas manualmente depois de executar a inicialização, mas esse processo é muito mais trabalhoso.

Para obter uma lista completa dos parâmetros opcionais, consulte [Saída de ajuda para script initialize-tsm](https://help.tableau.com/current/server-linux/pt-br/initialize_tsm-h.htm).

Alguns cenários usuais nos quais os parâmetros de inicialização opcional são usados:

- Configuração do Tableau Server para trabalhar com um servidor do proxy de encaminhamento Consulte [Opcional: parâmetros initalize-tsm usuais](#optional_parameters), a seguir neste tópico, para configurar o Tableau Server durante a instalação. Além disso, configure o Tableau Server após a instalação, consulte [Configuração do Tableau Server no Linux para trabalhar com um proxy de encaminhamento](https://help.tableau.com/current/server-linux/pt-br/proxy.htm#Configur3)
- Especificar mapeamento dinâmico de portas. Por padrão, a maioria das portas necessárias pelo Tableau Server é atribuída (mapeada) dinamicamente de um intervalo de portas predefinido. As atribuições de portas são feitas para cada serviço ou processo durante a instalação. Se quiser modificar o mapeamento de porta, recomendamos configurar isto durante a instalação, consulte [Controle do remapeamento de porta com initialize-tsm](https://help.tableau.com/current/server-linux/pt-br/ports.htm#PortsAtInitializeTSM).
- Especificar usuário ou grupo de sistema não padrão. Esta alteração na configuração pode ser executada somente durante a inicialização. Consulte [Usuários e grupos do sistema](https://help.tableau.com/current/server-linux/pt-br/plan_identity_store.htm#System)
- Especificar um diretório de dados não padrão. Esta alteração na configuração pode ser executada somente durante a inicialização. Consulte [Diretório de dados](https://help.tableau.com/current/server-linux/pt-br/requ.htm#Data).
- Configurar o Tableau Server para rodar no modo FIPS. Consulte [Opcional: parâmetros initalize-tsm usuais](#optional_parameters), a seguir neste tópico, para configurar o Tableau Server durante a instalação. Você só pode configurar o Tableau Server para ser executado no modo FIPS na inicialização. Consulte [Conformidade com FIPS no Tableau Server no Linux](https://help.tableau.com/current/server-linux/pt-br/fips-compliance_tsm.htm#Configur3).

Como prática recomendada de segurança, não exponha a porta TSM (por padrão, `8850`) para a internet.

## Instalar o Tableau Server

Instale o Tableau Server com o seu gerenciador de pacotes de distribuição, depois execute um script para iniciar o TSM. O script está incluído no pacote instalado.

**Importante**: o nome de host do servidor não deve ser alterado após iniciar o TSM. Por exemplo, isso pode acontecer se o pacote cloud-init for usado para inicializar uma máquina virtual e o Tableau Server for instalado nesta máquina.

### Instalar o pacote do Tableau Server

Por padrão, o Tableau Server será instalado no diretório `/opt`. Em distribuições do tipo RHEL, você pode especificar um local de instalação diferente.

1. Faça logon com um usuário que tenha acesso `sudo` ao computador em que deseja instalar o Tableau Server.
    
    **Observação:** para evitar possíveis complicações, recomendamos uma conta de usuário que não inclua caracteres especiais (por exemplo, não ASCII, "+", "-"). Isso pode causar problemas, incluindo falha na instalação completa do Tableau Server, dependendo de como seu ambiente está configurado.
2. Baixe o pacote do instalador `.rpm` ou `.deb` da página [Downloads and notas de versão do Tableau Server](https://www.tableau.com/pt-br/support/releases/server/).
3. Navegue até o diretório onde você copiou o pacote `.rpm` ou `.deb`.
4. Use o gerenciador de pacotes para instalar o pacote do Tableau Server.
    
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

### Iniciar o TSM

Você pode especificar outro local para armazenamento de dados (extrações e metadados de extração), instalando ou não o Tableau no local padrão.

1. Navegue até o diretório `scripts`:
    
    cd /opt/tableau/tableau\_server/packages/scripts.<version\_code>/
    
    : atualiza as configurações do ambiente.
2. Execute o seguinte script para iniciar o TSM:
    
    `sudo ./initialize-tsm --accepteula --activation-service --<optional_parameters>`
    
    O único parâmetro exigido para o script `initialize-tsm` é `--accepteula`. Inclua esse parâmetro para aceitar o Contrato de licença de usuário final (EULA) do Tableau Server. O EULA está disponível no local a seguir:
    
    `/opt/tableau/tableau_server/packages/docs.<version_code>/Commercial_EULA.txt`
    
    Contudo, consulte estes parâmetros usuais antes de executar o script.
    
    Opcional: parâmetros initalize-tsm usuais
    
    Há vários parâmetros (também chamados de _sinalizadores_) que podem ser definidos ao executar o `initialize-tsm`. Os sinalizadores usuais estão listados abaixo. Para obter uma lista completa, execute o comando `sudo ./initialize-tsm -h`, ou consulte [Saída de ajuda para script initialize-tsm](https://help.tableau.com/current/server-linux/pt-br/initialize_tsm-h.htm).
    
    - Use a opção `--activation-service` para ativar o Tableau Server usando o serviço de autorização para execução (ATR) do Tableau. A partir deTableau Server 2021.4 e posterior, esta opção é o padrão para o Tableau Server no Microsoft Windows,Tableau Server no Linux e o Tableau Server em contêineres. O ATR Server é apenas para novas instalações, não upgrades. Esta opção é ideal para ambientes baseados em nuvem ou virtuais, mas está disponível para qualquer pessoa que possa ativar sua cópia do Tableau Server online. Selecionar ATR para ativação do produto é uma escolha permanente que não pode ser desfeita posteriormente. Para obter mais informações, consulte [Ativar o Tableau Server usando o serviço de autorização para execução (ATR)](https://help.tableau.com/current/server-linux/pt-br/atr_service.htm). Se você não quiser usar o Server ATR para ativar o Tableau Server, use a opção `--no-activation-service`.
    - O sinalizador `-a` para indicar o usuário a ser adicionado aos grupos do tsmadmin e do tableau, em vez do usuário que executa este script. Se estiver instalando com a conta raiz, é necessário especificar o sinalizador `-a`.
    - O sinalizador `--unprivileged-user` para definir uma conta de serviço diferente. Por padrão, um novo usuário chamado `tableau` será criado. Esta é uma conta de serviço sem privilégios na qual a maior parte do processos do Tableau é executada. Recomendamos criar um usuário diferente apenas se uma conta de usuário `tableau` já existir no computador.
    - O sinalizador `-d` para especificar um local não padrão do "diretório de dados" em que o Tableau Server armazena as extrações, as informações sobre extrações, entre outros.
        
        Por padrão, o Tableau Server usa a seguinte localização para o diretório:
        
        `/var/opt/tableau/tableau_server`
        
        Ao definir esse sinalizador, o script `intialize-tsm` criará e aplicará permissões ao diretório especificado. Há restrições importantes que se aplicam à alteração do caminho de diretório padrão. Consulte [Diretório de dados](https://help.tableau.com/current/server-linux/pt-br/requ.htm#Data).
    - Durante a instalação, recomenda-se configurar o Tableau Server para uma solução de proxy de encaminhamento.
        
        Para fazer isso, inclua os sinalizadores `--http_proxy` e/ou `--https_proxy` para especificar o servidor proxy de encaminhamento. Especifique a URL.e a porta, por exemplo:
        
        `--http_proxy=http://proxy.exampe.lan:80/`
        
        `--https_proxy=http://1.2.3.4:443/`
        
        Certifique-se de usar `http` ao especificar a URL da variável ambiental `https_proxy`. Não especifique o protocolo `https` para o valor da variável ambiental `https_proxy`.
        
        Para configurar o Tableau Server a ignorar o proxy de encaminhamento, inclua o sinalizador `--no_proxy`. Além disso, adicione exceções a esta configuração de proxy para garantir que toda a comunicação em um cluster do Tableau Server (se tiver um agora ou se tiver um posteriormente) não seja roteada para o servidor proxy. Por exemplo:
        
        `--no_proxy=localhost,127.0.0.1,localaddress,.localdomain.com`.
    - Se você quiser gerenciar manualmente as atribuições de portas para os processos do TSM e do Tableau Server, será necessário usar um ou mais switches de porta com `initialize-tsm`. Para obter mais informações, consulte [Controle do remapeamento de porta com initialize-tsm](https://help.tableau.com/current/server-linux/pt-br/ports.htm#PortsAtInitializeTSM).
    - O sinalizador `--enable-fips` inicializa o Tableau Server no modo FIPS (Federal Information Processing Standard). Uma vez no modo FIPS, o servidor não pode ser alternado para o modo não-FIPS.
        
        Essa seleção deve ser feita no momento da instalação e não pode ser alterada após a instalação. Em uma configuração com vários nós, todos os nós devem estar habilitados ou não para FIPS. Ambientes mistos não são suportados. Para obter mais informações, consulte [Conformidade com FIPS no Tableau Server no Linux](https://help.tableau.com/current/server-linux/pt-br/fips-compliance_tsm.htm).
        
        Para migrar um servidor do Tableau não FIPS para um Tableau Server com FIPS habilitado, siga as instruções nesta página:
        
        **Nota:** esse opção foi adicionado na versão 2025.3.1.
    - O sinalizador `--debug` para solução de problemas. Esta opção mostra cada comando no script quando é executado e pode facilitar a solução de problemas. O uso dessa opção resulta no amplo desempenho da tela.
        
        **Observação:** a partir da versão 2021.3, essa opção foi removida e a saída do script que deveria ser exibida é registrada no`/var/tmp/`.
3. Saia e faça logon novamente no terminal antes de configurar o Tableau Server.
    
    Ao entrar novamente, crie uma nova sessão na qual as alterações de associação ao grupo já foram efetivadas. A nova sessão também tem acesso às variáveis do ambiente adicionadas pelo script `initialize-tsm`.

## Próxima etapa

- [Ativar e registrar o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/activate.htm)