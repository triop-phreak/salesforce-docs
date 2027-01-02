---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a4a174b5f617e0a1eb1a9d354d861ac919c4b16dda99035b2ae92cb53c4f65e
title: Instalar o Agente usando a linha de comando
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/rmt-admin-agent-install-cli.md
canonical_url: https://help.tableau.com/current/server/pt-br/rmt-admin-agent-install-cli.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9655a75f52da385f5be8c920b9ee23f764222ec770dee8e25687818a8721f611
description: Install the Resource Monitoring Tool Agent using the command line.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Instalar o Agente usando a linha de comando

O Agente é um processo leve que consome recursos mínimos do servidor e envia dados ao Resource Monitoring Tool Server (RMT Server). Instale o Agente do Resource Monitoring Tool em cada um dos nós do Tableau Server. Para instalar e registrar um Agente, baixe o arquivo de configuração bootstrap do agente e salve-o em um local acessível a partir dos nós do agente Resource Monitoring Tool.

Este tópico descreve as etapas que você pode usar para instalar o Agente do Resource Monitoring Tool usando a linha de comando. A instalação da linha de comando é aceita em sistemas operacionais Windows e Linux.

Em um esforço para nos alinhar com os valores de Igualdade de nossa empresa, mudamos a terminologia não inclusiva sempre que possível. Como a alteração dos termos em determinados locais pode causar uma alteração significativa, mantemos a terminologia existente, Portanto, você pode continuar a ver os termos em comandos e opções da CLI, pastas de instalação e arquivos de configuração e outras instâncias. Para obter mais informações, consulte [Sobre o Tableau help](https://help.tableau.com/current/tableau/pt-br/about-tableau-help.htm).

## Antes da instalação

- Faça download do arquivo de inicialização e salve-o em um local acessível aos nós nos quais você instalará o Agente RMT. **Os arquivos de bootstrap são válidos apenas por 24 horas após o download. Você precisará gerar novamente o arquivo de bootstrap se aquele que você está usando tiver mais de 24 horas.**
- O registro do Agente precisará se comunicar por meio de um ponto de extremidade https e RabbitMQ para concluir. Certifique-se de que ambas as portas 443 e 5672 estejam abertas para essas comunicações.

**Para instalar e configurar o Agente:**

1. Baixe o arquivo bootstrap e salve-o em um local que pode ser acessado no Tableau Server.
    
    `rmtadmin bootstrap-file --env=<myenvironment> --filename<The absolute or relative path including the file name>`
2. Execute o programa de instalação do Agente:
    1. Baixe o instalador do Agente e salve-o em um local que você pode acessar nas máquinas do Tableau Server.
    2. Abra o prompt de comando como um administrador.
    3. Navegue até a localização do instalador do Agente e execute o arquivo **exe** usando o seguinte comando
        
        `Tabrmt-Agent-64bit-<version>.exe /silent ACCEPTEULA=1 RUN_AS_USER_CUSTOM=1 RUN_AS_USERNAME=<username> RUN_AS_PASSWORD=<password>`
        
        A partir de 2021.4, você deve especificar uma conta de usuário Run As para o agente. Essa conta é usada para acessar o Tableau Server para coletar informações de monitoramento.
        
        Para a conta de usuário Run As, especifique a mesma conta que você usa atualmente para a conta de usuário do Tableau Server. Se as informações da conta que você fornecer não forem iguais às do Tableau Server, o Agente não poderá coletar os dados de monitoramento nesse nó.
        
        - Use RUN\_AS\_NETWORK\_SERVICE=1 se o seu Tableau Server estiver configurado para usar a conta do serviço de rede como o usuário Run As.
        - Use RUN\_AS\_USER\_CUSTOM=1 se o Tableau Server estiver configurado para usar um usuário personalizado. Use as mesmas credenciais de conta especificadas para o Tableau Server.
        
        A pasta de instalação padrão é normalmente parecida com _C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\agent_. Para fornecer um local de instalação diferente, execute o seguinte comando:
        
        `Tabrmt-Agent-64bit-<version>.exe/silent ACCEPTEULA=1 RUN_AS_USER_CUSTOM=1 RUN_AS_USERNAME=<username> RUN_AS_PASSWORD=<password> InstallFolder="D:\Tableau Resource Monitoring Tool\agent"`
        
        > [!TIP]
        > 
        > **Observação:** use o switch /silent ou /quiet para executar a configuração sem vigilância e sem exibir qualquer interface do usuário ou prompts.
3. Registre o Agente:
    1. Execute o seguinte comando para registrar o Agente:
        
        `rmtadmin register <bootstrap file path\file> --server-name=<Friendly name of machine> --server-description=<server description> --username <name of the RMT admin user> --password <password for the user account>`
        
        A tabela a seguir lista as opções de configuração usadas para registrar o Agente:
        
        <table style="width: 100%;" class="TableStyle-Basic-Border"><colgroup><col><col><col><col></colgroup><thead><tr><th>Opção</th><th>Obrigatório?</th><th><p>Padrão</p></th><th>Descrição</th></tr></thead><tbody><tr><td>--bootstrap file</td><td>Sim</td><td>&lt;nenhum&gt;</td><td>A localização do arquivo bootstrap.</td></tr><tr><td>--username</td><td>Sim</td><td>&lt;nenhum&gt;</td><td>Normalmente, é o usuário administrador que você criou durante a instalação do RMT Server.</td></tr><tr><td>--password</td><td>Sim</td><td>&lt;nenhum&gt;</td><td>Esta é a senha da conta do usuário</td></tr><tr><td>--password-file</td><td><p>Não</p><p>A senha pode ser fornecida na linha de comando ou em um arquivo que contenha a senha. Se nenhuma for fornecida, você será solicitado a fornecer uma senha.</p></td><td>&lt;nenhum&gt;</td><td>Caminho incluindo o nome do arquivo onde a senha está armazenada.</td></tr><tr><td>--server-name</td><td>Não</td><td>Nome do host da máquina</td><td>Nome do computador que tem o Agente instalado. Se nenhuma opção for fornecida, este campo será padrão para o nome host da máquina.</td></tr><tr><td>--server-description</td><td>Não</td><td>&lt;nenhum&gt;</td><td>Descrição do computador que tem o Agente instalado. Se nenhuma opção for fornecida, este campo permanecerá em branco.</td></tr></tbody></table>
        
        ### O Windows instala propriedades e switches
        
        **Switches:**
        
        | Switch | Descrição | Comentários |
        | --- | --- | --- |
        | `/passive` | Execute a Instalação com interface do usuário mínima e sem prompts. |   |
        | `/quiet | /silent` | Executar a instalação em modo totalmente silencioso e não supervisionado. Nenhuma interface da Web ou prompts são exibidos. | Use /quiet ou /silent, não ambos. |
        
        Propriedades:
        
        <table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Propriedade</th><th>Descrição</th><th>Comentários</th></tr></thead><tbody><tr><td><code>InstallFolder=&lt;path\to\installation\directory&gt;</code></td><td>Instalar no local de instalação não padrão especificado.</td><td><p>Especifica a localização para instalar o RMT. Se não for usado, o RMT é instalado <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>.</p><p>Exemplo: <code>&lt;Setup file&gt; /silent InstallFolder="D:\Tableau\Tableau Resource Monitoring Tool\agent"</code></p></td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Aceita o Contrato de licença do usuário final (EULA). Exigido para instalação quieta, silenciosa e passiva nos nós inicial e adicional. 1 = true, aceita o EULA, 0 = false, não aceita o EULA.</td><td>Se não estiver incluído quando /passive, /silent ou /quiet forem utilizados, a configuração falhará de modo silencioso. Se incluído, mas definido como 0, a instalação falha.</td></tr></tbody></table>

**Para instalar e configurar o Agente:**

1. **Instalar:**
    1. Baixe o instalador do atente .rpm ou .deb e salve-o em um local que você pode acessar na máquina onde você planeja instalar o Agente.
    2. Execute o seguinte comando para instalar o Agente, onde <version> é formatado como manutenção major-minor-maintenance:
        
        Para distribuições semelhante a RHEL, incluindo CentOS:
        
        `sudo yum install Tabrmt-Agent-x86_64-<version>.rpm`
        
        Para o Ubuntu:
        
        `sudo apt install Tabrmt-Agent-amd64-<version>.deb`
2. **Inicializar RMT Agent:**
    
    Você deve aceitar explicitamente o Contrato de licença de usuário final (EULA) ao inicializar o RMT Agent. Você também tem a opção de especificar configurações não padrão. Para inicializar o RMT Agent com uma configuração padrão, execute este comando:
    
    sudo /opt/tableau/tabrmt/agent/install-scripts/initialize-rmt-agent --accepteula
    
    O EULA ser encontrado na pasta `/opt/tableau/tabrmt/agent/docs`.
    
    A partir da versão 2023.1, você pode especificar uma conta Run As personalizada a ser usada pelo RMT, bem como outras opções de configuração. Por padrão, o RMT cria e usa uma conta chamada `rmt-agent` para execução subjacente. Para especificar uma conta Run As personalizada a ser usada pelo RMT Agent, inclua a opção `--unprivileged-user` ao executar o script de inicialização. Para obter informações sobre todos os switches disponíveis para o script `initialize-rmt-agent`, veja [Opções de script de inicialização do RMT Agent](https://help.tableau.com/current/server/pt-br/rmt-install-init-agent-opts.htm#RMTServerInitOpts).
3. **Registrar:**
    1. Saia e entre como _tabrmt-agent_ para que você possa executar comandos rtmadmin que sempre exigem que você execute como _tabrmt-agent_. Além disso, ao entrar novamente, crie uma nova sessão na qual as alterações de associação ao grupo já foram efetivadas.
        
        `sudo su --login tabrmt-agent`
    2. Execute o seguinte comando e forneça o caminho onde o arquivo bootstrap está localizado. Forneça o nome amigável e uma descrição do nó onde o Agente está sendo instalado.
        
        `rmtadmin register <bootstrap file path\file> --server-name=<Friendly name of machine> --agent-description=<server description> --username=<name of the RMT admin user>`
        
        Será solicitada a senha do usuário do administrador do RMT.
        
        **Observação:** o usuário não pode executar comandos `tabrmt-agent` do diretório de trabalho base: `/var/opt/tableau/tabrmt/agent`, portanto, você deve especificar o caminho completo do arquivo de acordo. Por exemplo, se você colocar o arquivo bootstrap na pasta `/var/opt/tableau/tabrmt/agent/bootstrap/` conforme recomendado, o caminho do arquivo seria `/var/opt/tableau/tabrmt/agent/bootstrap/<bootstrap_file_name>.json`
        
        A tabela a seguir lista as opções de configuração usadas para registrar o Agente:
        
        <table style="width: 100%;" class="TableStyle-Basic-Border"><colgroup><col><col><col><col></colgroup><thead><tr><th>Opção</th><th>Obrigatório?</th><th>Padrão</th><th>Descrição</th></tr></thead><tbody><tr><td>--bootstrap file</td><td>Sim</td><td>&lt;nenhum&gt;</td><td>A localização do arquivo bootstrap.</td></tr><tr><td>--username</td><td>Sim</td><td>&lt;nenhum&gt;</td><td>Normalmente, é o usuário administrador que você criou durante a instalação do RMT Server.</td></tr><tr><td>--password</td><td>Sim</td><td>&lt;nenhum&gt;</td><td>Esta é a senha da conta do usuário</td></tr><tr><td>&nbsp;</td><td><p>Não</p><p>A senha pode ser fornecida na linha de comando ou em um arquivo que contenha a senha. Se nenhuma for fornecida, você será solicitado a fornecer uma senha.</p></td><td>&lt;nenhum&gt;</td><td>Caminho incluindo o nome do arquivo onde a senha está armazenada.</td></tr><tr><td>--server-name</td><td>Não</td><td>Nome do host da máquina</td><td>Nome do computador que tem o Agente instalado. Se nenhuma opção for fornecida, este campo será padrão para o nome host da máquina.</td></tr><tr><td>--server-description</td><td>Não</td><td>&lt;nenhum&gt;</td><td>Descrição do computador que tem o Agente instalado. Se nenhuma opção for fornecida, este campo permanecerá em branco.</td></tr></tbody></table>

### Instalação do agente em vários nós do Tableau Server

Execute as etapas descritas acima em cada um dos nós do Tableau Server. Na interface da Web do RMT Server você deve ser capaz de ver todos os nós onde o Agente está instalado.

## Quem pode fazer isso

Para instalar o Resource Monitoring Tool, você deve ter o seguinte:

**Windows:**

- Permissões de administrador na máquina que você está instalando o Resource Monitoring Tool.
- Função de site Administrador no Tableau Server.

**Linux:**

- Acesso do sudo completo para a conta de usuário que é usada para instalar o Agente.

## Próxima etapa

[Configurar Resource Monitoring Tool do Tableau](https://help.tableau.com/current/server/pt-br/rmt-config-index-config.htm)