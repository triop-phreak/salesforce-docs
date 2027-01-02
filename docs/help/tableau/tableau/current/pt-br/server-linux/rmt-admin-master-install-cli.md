---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0be87c098caa6394cbcf2b63c119f27cd8578abaf3b9ec024318eb4b253b8c85
title: Instalar o RMT Server usando a linha de comando
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-admin-master-install-cli.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-admin-master-install-cli.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4222101027bfa6eedfbc792ce619caf46c60a50a3fe13b9a93292e964c092ec1
description: Install the RMT Server using the command line on Windows or Linux.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Instalar o RMT Server usando a linha de comando

O Resource Monitoring Tool Server (RMT Server) hospeda o aplicativo Web com os quais os usuários interagem. Ele também faz grande parte do processamento em segundo plano para agrupar e monitorar os dados dos Agentes. O RMT Server deve ser instalado no hardware dedicado.

Este tópico descreve as etapas que você pode usar para instalar o RMT Server usando a linha de comando. A instalação da linha de comando é aceita em sistemas operacionais Windows e Linux.

Em um esforço para nos alinhar com os valores de Igualdade de nossa empresa, mudamos a terminologia não inclusiva sempre que possível. Como a alteração dos termos em determinados locais pode causar uma alteração significativa, mantemos a terminologia existente, Portanto, você pode continuar a ver os termos em comandos e opções da CLI, pastas de instalação e arquivos de configuração e outras instâncias. Para obter mais informações, consulte [Sobre o Tableau help](https://help.tableau.com/current/tableau/pt-br/about-tableau-help.htm).

**Para instalar o RMT Server:**

1. **Instale o RMT Server:**
    
    1. Baixe o Instalador do RMT Server rpm ou .deb e salve-o em um local que você pode acessar na máquina onde você planeja instalar o RMT Server.
    2. Faça login na máquina onde você deseja que o RMT Server seja instalado como um usuário que tenha acesso do sudo.
    3. Execute o seguinte comando para instalar o RMT Server, onde <version> é formatado como manutenção major-minor-maintenance:
        
        Para distribuição semelhante a rhel, incluindo CentOS:
        
        `sudo yum install <pathtormtserverinstaller>/Tabrmt-Master-x86_64-<version>.rpm`
        
        Para distribuições do Ubuntu:
        
        `sudo apt install ./<pathtormtserverinstaller>/Tabrmt-Master-amd_64-<version>.deb`
    
    Isso instala o pacote e os pré-requisitos, incluindo RabbitMQ, Erlang e um banco de dados PostgreSQL. O banco de dados PostgreSQL é usado para armazenar dados de uso coletados do Tableau Server. Em seguida, ele vai instalar o RMT Server.
2. **Inicializar RMT Server:**
    
    Você deve aceitar explicitamente o Contrato de licença de usuário final (EULA) ao inicializar o RMT Server. Você também tem a opção de especificar configurações não padrão. Para inicializar o RMT Server com uma configuração padrão, execute este comando:
    
    sudo /opt/tableau/tabrmt/master/install-scripts/initialize-rmt-master --accepteula
    
    O EULA ser encontrado na pasta `/opt/tableau/tabrmt/master/docs`.
    
    A partir da versão 2023.1, você pode especificar uma conta Run As personalizada a ser usada pelo RMT, bem como outras opções de configuração. Por padrão, o RMT cria e usa uma conta chamada `rmt-master` para execução subjacente. Para especificar uma conta Run As personalizada a ser usada pelo RMT Server, inclua a opção `--unprivileged-user` ao executar o script de inicialização. Para obter informações sobre todos os switches disponíveis para o script `initialize-rmt-master`, consulte [Opções de script de inicialização do RMT Server](https://help.tableau.com/current/server-linux/pt-br/rmt-install-init-server-opts.htm#RMTServerInitOpts).
3. **Configuração do RMT Server:**
    1. Execute o seguinte comando como o usuário `tabrmt-master`:
        
        `sudo su --login tabrmt-master`
        
        `rmtadmin master-setup [options]`
        
        As opções de configuração podem ser fornecidas através do prompt de comando, um arquivo de configuração. Se você não fornecer as opções, os valores padrão serão aplicados, exceto pela senha do administrador. O nome de usuário do administrador será definido como administrador e você será solicitado a fornecer a senha.
        
        Comando de exemplo, incluindo o parâmetro de senha necessário:
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        A tabela a seguir lista as opções necessárias e algumas opções comumente usadas para configurar o RMT Server. Para obter uma lista completa das opções de configurações, consulte o [Utilitário de linha de comando rmtadmin](https://help.tableau.com/current/server-linux/pt-br/rmt-admin-cmdline.htm).
        
        **Observação:** exigir opção HTTPS garante comunicações seguras entre o RMT Server e os usuários. Quando você precisa de HTTPS para comunicações, você também deve selecionar um modo para o certificado que deve ser usado para essas comunicações. A tabela abaixo inclui as várias opções. Para saber mais sobre essas modalidades e certificados, consulte [Requisitos e modo de certificado SSL](https://help.tableau.com/current/server-linux/pt-br/rmt-admin-installation.htm#SSL-Linux)
        
        <table class="simple-table"><colgroup><col><col><col><col></colgroup><thead><tr><th>Opção</th><th>Obrigatório?</th><th><p>Padrão</p></th><th>Descrição</th></tr></thead><tbody><tr><td>admin-password</td><td><p>Sim</p><p>A senha pode ser fornecida na linha de comando ou fornecer um arquivo com a senha a ser usada. Se nenhuma for fornecida, você será solicitado a fornecer uma senha.</p></td><td>n/a</td><td>A senha do usuário administrador.</td></tr><tr><td>admin-password-file</td><td><p>Não</p><p>A senha pode ser fornecida na linha de comando ou fornecer um arquivo com a senha a ser usada. Se nenhuma for fornecida, você será solicitado a fornecer uma senha.</p></td><td>n/a</td><td><p>O arquivo onde a senha do usuário administrador é armazenada.</p><p class="note"><b>Observação:</b> <code>tabrmt-master</code>o usuário deve ter acesso a este arquivo. </p></td></tr><tr><td>admin-username</td><td>Não</td><td>admin</td><td>O nome de usuário administrador.</td></tr><tr><td>http-port</td><td>Não</td><td>80</td><td>&nbsp;</td></tr><tr><td>require-https</td><td>Não</td><td>True</td><td>Redirecione o tráfego http para HTTPS.</td></tr><tr><td>https-certificate-mode</td><td>Não</td><td><p><b>"Padrão"</b></p><p>Opções disponíveis:</p><p>Padrão</p><p>Local</p></td><td><p>O tipo de pesquisa de certificado para realizar o certificado HTTPS.</p><p><b>Padrão:</b> este modo usa o certificado de autoassinatura padrão fornecido pelo instalador.</p><p><b>Local:</b> permite que você especifique um certificado baseado em arquivo na pasta <i>/var/opt/tableau/tabrmt/master/config.</i></p></td></tr><tr><td>https-certificate-local-nome</td><td><p>Não</p><p>Nota: se não especificado, o <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> é instalado com um certificado autoassinado e usará esse certificado para comunicações HTTPS.</p></td><td>Nulo</td><td>O nome do arquivo de certificado HTTPS sem a extensão do arquivo.</td></tr><tr><td>https-certificate-local-senha</td><td>Não</td><td>Nulo</td><td>A senha a ser usada para o certificado HTTPS.</td></tr><tr><td>https-certificate-local-password-file</td><td>Não</td><td>Nulo</td><td>O caminho para o arquivo contendo a senha a ser usada para o certificado HTTPS.</td></tr></tbody></table>
4. **Crie um ambiente:**
    
    1. Execute o seguinte comando para criar um ambiente:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        Configure o ambiente usando as opções disponíveis para este comando. Aqui estão algumas opções de configuração principais a serem consideradas:
        
        - A REST API do Tableau Server e as configurações do Repositório do Tableau Server são usadas para se comunicar com o Tableau Server. A configuração do Repositório do Tableau Server é opcional, mas é um método de preferência para acessar o Tableau Server.
        - Você tem a opção de configurar a conexão criptografada segura quando o RMT se conectar ao Repositório do Tableau Server. Para usar as conexões SSL entre o banco de dados RMT e o Repositório do Tableau Server, o Tableau Server deve ser configurado para usar o SSL. Para obter mais informações, consulte [Como configurar o SSL para comunicação interna com o Postgres](https://help.tableau.com/current/server-linux/pt-br/ssl_config_postgres.htm).
        
        A tabela a seguir lista algumas das opções comuns. Para ver obter uma lista completa das opções, consulte o utilitário da linha de comando [Utilitário de linha de comando rmtadmin](https://help.tableau.com/current/server-linux/pt-br/rmt-admin-cmdline.htm).
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Opção</th><th>Obrigatório?</th><th>Padrão</th><th>Descrição</th></tr></thead><tbody><tr><td>--name</td><td>Sim</td><td>n/a</td><td>O nome do ambiente.</td></tr><tr><td>--gateway-url</td><td><p>Sim</p><p>&nbsp;</p></td><td>n/a</td><td><p>URL usado para acessar o gateway do Tableau Server.</p></td></tr><tr><td>--version</td><td>Sim</td><td>n/a</td><td>Versão do Tableau Server que este ambiente monitorará.</td></tr><tr><td>--api-username</td><td>Não</td><td>Nulo</td><td>Nome de usuário da conta usada para se conectar às APIs do Tableau Server. A conta de usuário deve ser um administrador do Tableau Server com acesso a todos os sites do Tableau Server.</td></tr><tr><td>--api-password</td><td><p>Não</p><p>(Se você especificar o nome de usuário da API do Tableau, fornecerá a senha ou especificará o caminho do arquivo e o arquivo que contém a senha)</p></td><td><p>Nulo</p></td><td><p>Senha da conta de usuário da API do Tableau Server usada para se conectar às APIs do Tableau Server.</p></td></tr><tr><td>--api-password-file</td><td>Não</td><td>Nulo</td><td>O caminho para o arquivo e o nome do arquivo que contém a senha da conta de usuário da API do Tableau Server.</td></tr><tr><td>--repository-server</td><td>Sim</td><td><p>Nulo</p></td><td>É o nome do servidor para o banco de dados PostgreSQL que está instalado com Tableau Server</td></tr><tr><td>--repository-port</td><td>Sim</td><td>Nulo</td><td>O número da porta do aplicativo do banco de dados do Repositório do Tableau Server.</td></tr><tr><td>--repository-username</td><td>Sim</td><td>Nulo</td><td><p>Nome de usuário usado para se conectar ao banco de dados PostgreSQL instalado com o Repositório do Tableau Server.</p><p>O <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> acessa o banco de dados do Repositório do Tableau Server diretamente, por motivos de desempenho. Para que isso funcione, o acesso ao repositório deve ser habilitado, com uma senha definida para o usuário do banco de dados <b>readonly</b> (somente leitura). Para obter detalhes, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/perf_collect_server_repo.htm#Get" class="xref">Habilitar o acesso ao repositório do Tableau Server</a>.</p></td></tr><tr><td>--repository-password</td><td>Sim</td><td>Nulo</td><td><p>Senha para a conta de usuário usada para se conectar ao banco de dados PostgreSQL instalado com o Tableau Server.</p><p>O <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> acessa o banco de dados do Repositório do Tableau Server diretamente, por motivos de desempenho. Para que isso funcione, o acesso ao repositório deve ser habilitado, com uma senha definida para o usuário do banco de dados <b>readonly</b> (somente leitura). Para obter detalhes, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/perf_collect_server_repo.htm#Get" class="xref">Habilitar o acesso ao repositório do Tableau Server</a>.</p></td></tr><tr><td>--repository-password-file</td><td>Não</td><td>Nulo</td><td>O caminho incluindo o nome do arquivo onde a senha da conta do usuário é usada para se conectar ao banco de dados PostgreSQL instalado com o Tableau Server.</td></tr><tr><td>--repository-ssl-mode</td><td><p>Não</p></td><td>Prefira</td><td><p>Modo SSL do repositório do Tableau Server:</p><p><b>Prefira</b> SSL ou <b>Exija</b> SSL para configurar conexões SSL para o repositório do Tableau.</p><p><b>Desative</b> para nunca usar SSL para fazer conexões de Repositório do Tableau Server.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>Não</p></td><td>Nulo</td><td>Você pode optar por fornecer a impressão digital gerada pelo Tableau Server ou copiar o arquivo <b>server.crt</b> para a máquina da Resource Monitoring Tool Server (RMT Server). Se você optar por copiar o arquivo de certificado, não precisará fornecer a impressão digital. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/ssl_config_direct_cx.htm" class="xref">Configurar Postgres SSL para permitir conexões diretas de clientes</a>.</td></tr></tbody></table>
    2. Baixe o arquivo bootstrap e salve-o em um local que pode ser acessado no Tableau Server.
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`
5. **Etapa opcional - somente se não usar SSD:** O Resource Monitoring Tool é otimizado para SSD por padrão. Se você não estiver usando hardware SSD, execute o comando:
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize --no-ssd`

**Para instalar o RMT Server:**

1. **Execute o programa de instalação do RMT Server:**
    
    1. Baixe o instalador do RMT Server e salve-o em um local que você pode acessar na máquina onde você planeja instalar o RMT Server.
    2. Abra o prompt de comando como um administrador.
    3. Navegue até a localização do instalador do RMT Server e execute o arquivo exe usando o seguinte comando
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1`
        
        > [!TIP]
        > 
        > **Observação:** use o switch /silent ou /quiet para executar a configuração sem vigilância e sem exibir qualquer interface do usuário ou prompts.
        
        A pasta de instalação padrão é normalmente parecida com _C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\master_. Para fornecer um local de instalação diferente, execute o seguinte comando:
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1 InstallFolder="D:\Tableau Resource Monitoring Tool\master"`
        
        A lista completa de todas as propriedades de comando de instalação e switches pode ser encontrada [nesta seção](#Windows-install-switches)abaixo.
    
    Isso instala o pacote e os pré-requisitos, incluindo RabbitMQ, Erlang e um banco de dados PostgreSQL. O banco de dados PostgreSQL é usado para armazenar dados de uso coletados do Tableau Server. Em seguida, ele vai instalar o RMT Server.
2. **Configuração do RMT Server:**
    1. Execute o seguinte comando e forneça as opções:
        
        `rmtadmin master-setup [options]`
        
        As opções de configuração podem ser fornecidas através do prompt de comando, um arquivo de configuração. Se você não fornecer as opções, os valores padrão serão aplicados, exceto pela senha do administrador. O nome de usuário do administrador será definido como administrador e você será solicitado a fornecer a senha.
        
        Comando de exemplo, incluindo o parâmetro de senha necessário:
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        A tabela a seguir lista as opções necessárias e algumas opções comumente usadas para configurar o RMT Server. Para obter uma lista completa das opções de configurações, consulte o [Utilitário de linha de comando rmtadmin](https://help.tableau.com/current/server-linux/pt-br/rmt-admin-cmdline.htm).
        
        **Observação:** exigir opção HTTPS garante comunicações seguras entre o RMT Server e os usuários. Quando você precisa de HTTPS para comunicações, você também deve selecionar um modo para o certificado que deve ser usado para essas comunicações. A tabela abaixo inclui as várias opções. Para saber mais sobre esses modos e certificados, consulte [Instalar o Resource Monitoring Tool do Tableau](https://help.tableau.com/current/server-linux/pt-br/rmt-admin-installation.htm#ssl-win)
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col></colgroup><thead><tr><th>Opção</th><th>Obrigatório?</th><th>Padrão</th><th>Descrição</th></tr></thead><tbody><tr><td>admin-password</td><td><p>Sim</p><p>A senha pode ser fornecida na linha de comando ou fornecer um arquivo com a senha a ser usada. Se nenhuma for fornecida, você será solicitado a fornecer uma senha.</p></td><td>n/a</td><td>A senha do usuário administrador.</td></tr><tr><td>admin-password-file</td><td><p>Não</p><p>A senha pode ser fornecida na linha de comando ou fornecer um arquivo com a senha a ser usada. Se nenhuma for fornecida, você será solicitado a fornecer uma senha.</p></td><td>n/a</td><td>O arquivo onde a senha do usuário administrador é armazenada.</td></tr><tr><td>admin-username</td><td>Não</td><td>admin</td><td>O nome de usuário administrador.</td></tr><tr><td>http-port</td><td>Não</td><td>80</td><td>&nbsp;</td></tr><tr><td>require-https</td><td>Não</td><td>True</td><td>Redirecione o tráfego http para HTTPS.</td></tr><tr><td>https-certificate-mode</td><td>Não</td><td><p><b>Padrão </b></p><p>Opções disponíveis:</p><ul><li>Padrão</li><li>De identidade</li><li>Local</li></ul></td><td><p>O tipo de pesquisa de certificado para realizar o certificado HTTPS.</p><p><b>Padrão:</b> este modo usa o certificado de autoassinatura padrão fornecido pelo instalador.</p><p><b>Armazenamento:</b> permite que você digite a impressão digital de um certificado na loja de certificados do Windows.</p><p><b>Local:</b> permite especificar um certificado baseado em arquivo na pasta <i>&lt;installation directory&gt;\config</i>. Como padrão, é <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config</i>.</p></td></tr><tr><td>https-certificate-store-thumbprint</td><td>Não</td><td>Nulo</td><td>O certificado HTTPS hash/impressão digital para procurar no modo de certificado 'store'.</td></tr><tr><td>https-certificate-local-nome</td><td>Não</td><td><p>Nulo</p><p>Nota: se não especificado, o <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> é instalado com um certificado autoassinado e usará esse certificado para comunicações HTTPS.</p></td><td>O nome do arquivo de certificado HTTPS sem a extensão do arquivo.</td></tr><tr><td>https-certificate-local-senha</td><td>Não</td><td>Nulo</td><td>A senha a ser usada para o certificado HTTPS.</td></tr><tr><td>https-certificate-local-password-file</td><td>Não</td><td>Nulo</td><td>O caminho para o arquivo contendo a senha a ser usada para o certificado HTTPS.</td></tr></tbody></table>
3. **Crie um ambiente:**
    
    1. Execute o seguinte comando para criar um ambiente:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        Configure o ambiente usando as opções disponíveis para este comando. Aqui estão algumas opções de configuração principais a serem consideradas:
        
        - A REST API do Tableau Server e as configurações do Repositório do Tableau Server são usadas para se comunicar com o Tableau Server. A configuração do Repositório do Tableau Server é opcional, mas é um método de preferência para acessar o Tableau Server.
        - Você tem a opção de configurar a conexão criptografada segura quando o RMT se conectar ao Repositório do Tableau Server. Para usar as conexões SSL entre o banco de dados RMT e o Repositório do Tableau Server, o Tableau Server deve ser configurado para usar o SSL. Para obter mais informações, consulte [Como configurar o SSL para comunicação interna com o Postgres](https://help.tableau.com/current/server-linux/pt-br/ssl_config_postgres.htm).
        
        A tabela a seguir lista algumas das opções comuns. Para ver obter uma lista completa das opções, consulte o utilitário da linha de comando [Utilitário de linha de comando rmtadmin](https://help.tableau.com/current/server-linux/pt-br/rmt-admin-cmdline.htm).
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Opção</th><th>Obrigatório?</th><th>Padrão</th><th>Descrição</th></tr></thead><tbody><tr><td>--name</td><td>Sim</td><td>n/a</td><td>O nome do ambiente.</td></tr><tr><td>--gateway-url</td><td><p>Sim</p><p>&nbsp;</p></td><td>n/a</td><td><p>URL usado para acessar o gateway do Tableau Server.</p></td></tr><tr><td>--version</td><td>Sim</td><td>n/a</td><td>Versão do Tableau Server que este ambiente monitorará.</td></tr><tr><td>--api-username</td><td>Não</td><td>Nulo</td><td>Nome de usuário da conta usada para se conectar às APIs do Tableau Server. A conta de usuário deve ser um administrador do Tableau Server com acesso a todos os sites do Tableau Server.</td></tr><tr><td>--api-password</td><td><p>Não</p><p>(Se você especificar o nome de usuário da API do Tableau, fornecerá a senha ou especificará o caminho do arquivo e o arquivo que contém a senha)</p></td><td><p>Nulo</p></td><td><p>Senha da conta de usuário da API do Tableau Server usada para se conectar às APIs do Tableau Server.</p></td></tr><tr><td>--api-password-file</td><td>Não</td><td>Nulo</td><td>O caminho para o arquivo e o nome do arquivo que contém a senha da conta de usuário da API do Tableau Server.</td></tr><tr><td>--repository-server</td><td>Sim</td><td><p>Nulo</p></td><td>É o nome do servidor para o banco de dados PostgreSQL que está instalado com Tableau Server</td></tr><tr><td>--repository-port</td><td>Sim</td><td>Nulo</td><td>O número da porta do aplicativo do banco de dados do Repositório do Tableau Server.</td></tr><tr><td>--repository-username</td><td>Sim</td><td>Nulo</td><td><p>Nome de usuário usado para se conectar ao banco de dados PostgreSQL instalado com o Repositório do Tableau Server.</p><p>O <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> acessa o banco de dados do Repositório do Tableau Server diretamente, por motivos de desempenho. Para que isso funcione, o acesso ao repositório deve ser habilitado, com uma senha definida para o usuário do banco de dados <b>readonly</b> (somente leitura). Para obter detalhes, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/perf_collect_server_repo.htm#Get" class="xref">Habilitar o acesso ao repositório do Tableau Server</a>.</p></td></tr><tr><td>--repository-password</td><td>Sim</td><td>Nulo</td><td><p>Senha para a conta de usuário usada para se conectar ao banco de dados PostgreSQL instalado com o Tableau Server.</p><p>O <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> acessa o banco de dados do Repositório do Tableau Server diretamente, por motivos de desempenho. Para que isso funcione, o acesso ao repositório deve ser habilitado, com uma senha definida para o usuário do banco de dados <b>readonly</b> (somente leitura). Para obter detalhes, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/perf_collect_server_repo.htm#Get" class="xref">Habilitar o acesso ao repositório do Tableau Server</a>.</p></td></tr><tr><td>--repository-password-file</td><td>Não</td><td>Nulo</td><td>O caminho incluindo o nome do arquivo onde a senha da conta do usuário é usada para se conectar ao banco de dados PostgreSQL instalado com o Tableau Server.</td></tr><tr><td>--repository-ssl-mode</td><td><p>Não</p></td><td>Prefira</td><td><p>Modo SSL do repositório do Tableau Server:</p><p><b>Prefira</b> SSL ou <b>Exija</b> SSL para configurar conexões SSL para o repositório do Tableau.</p><p><b>Desative</b> para nunca usar SSL para fazer conexões de Repositório do Tableau Server.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>Não</p></td><td>Nulo</td><td>Você pode optar por fornecer a impressão digital gerada pelo Tableau Server ou copiar o arquivo <b>server.crt</b> para a máquina da Resource Monitoring Tool Server (RMT Server). Se você optar por copiar o arquivo de certificado, não precisará fornecer a impressão digital. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/ssl_config_direct_cx.htm" class="xref">Configurar Postgres SSL para permitir conexões diretas de clientes</a>.</td></tr></tbody></table>
    2. Baixe o arquivo bootstrap e salve-o em um local que pode ser acessado no Tableau Server.
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`

### O Windows instala propriedades e switches

Switches:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Switch</th><th>Descrição</th><th>Comentários</th></tr></thead><tbody><tr><td><code>/install | /uninstall</code></td><td>Execute a configuração para instalar ou desinstalar <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</td><td><p>O padrão é instalar, exibir a interface do usuário e todos os prompts. Se nenhum diretório for especificado usando a propriedade InstallFolder em uma nova instalação, C<i>:\Program Files\Tableau\Tableau\Tableau Resource Monitoring Tool\master</i> será adotado. Se o <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> já estiver instalado, a Instalação assumirá o mesmo local da instalação atual.</p><p>Para remover completamente o <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> incluindo o diretório de dados, use <code>/uninstall DELTEDATADIR=1</code></p></td></tr><tr><td><code>/passive</code></td><td>Execute a Instalação com interface do usuário mínima e sem prompts.</td><td>&nbsp;</td></tr><tr><td><code>/quiet | /silent</code></td><td>Executar a instalação em modo totalmente silencioso e não supervisionado. Nenhuma interface da Web ou prompts são exibidos.</td><td>Use /quiet ou /silent, não ambos.</td></tr><tr><td><code>/norestart</code></td><td>Execute a Instalação sem reiniciar o Windows, mesmo que seja necessária uma reinicialização.</td><td>Em casos raros específicos, uma reinicialização não poderá ser cancelada, mesmo se essa opção for usada. Isso é mais provável quando uma reinicialização do sistema anterior foi ignorada. Por exemplo, se a reinicialização foi ignorada durante a instalação de outro software.</td></tr><tr><td><code>/log &lt;log-file&gt;</code></td><td>Registrar informações no arquivos e caminho especificados. Por padrão, os arquivos de registro são criados em  %TEMP%, com nome semelhante a Tableau_Resource_Monitoring_Tool_&lt;version_code&gt;.</td><td><p>Se nenhuma localização de arquivo for especificada, o arquivo de registro será gravado na pasta TEMP - <i>C:\Users\&lt;username&gt;\AppData\Local\Temp</i>. Verifique se há erros neste arquivo de registro, após a instalação.</p><p>Por exemplo: <code>&lt;Setup file&gt; /quiet /log="C:\Tableau\Logs\RmtInstall</code></p></td></tr></tbody></table>

Propriedades:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Propriedade</th><th>Descrição</th><th>Comentários</th></tr></thead><tbody><tr><td><code>InstallFolder=&lt;path\to\installation\directory&gt;</code></td><td>Instalar no local de instalação não padrão especificado.</td><td><p>Especifica a localização para instalar o RMT. Se não for usado, o RMT é instalado <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>.</p><p>Exemplo: <code>&lt;Setup file&gt; /silent InstallFolder="D:\Tableau\Tableau Resource Monitoring Tool\master"</code></p></td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Aceita o Contrato de licença do usuário final (EULA). Exigido para instalação quieta, silenciosa e passiva nos nós inicial e adicional. 1 = true, aceita o EULA, 0 = false, não aceita o EULA.</td><td>Se não estiver incluído quando /passive, /silent ou /quiet forem utilizados, a configuração falhará de modo silencioso. Se incluído, mas definido como 0, a instalação falha.</td></tr></tbody></table>

## Quem pode fazer isso

Para instalar o Resource Monitoring Tool, você deve ter o seguinte:

**Windows**

- Permissões de administrador na máquina que você está instalando o Resource Monitoring Tool.
- Função de site Administrador no Tableau Server.
- Resource Monitoring Tool Conta de administrador.

Linux

- Acesso do sudo completo para a conta de usuário que é usada para instalar o Agente.
- Portas de comunicação da Resource Monitoring Tool

## Próxima etapa

[Instalar o Agente usando a linha de comando](https://help.tableau.com/current/server-linux/pt-br/rmt-admin-agent-install-cli.htm)