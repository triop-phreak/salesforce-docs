---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f18b1a6ed1602eb6f88e32c84098f535950ed9fdbb8f864f9ecf1064b36d0aa
title: Instalar o Tableau Server com o repositório PostgreSQL externo
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_external_repo_new_install.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_external_repo_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dac6807a2a43e5138c6614e0212858380303a31613ca8ab9c96f985f78a69dd6
description: Install Tableau Server with an external PostgreSQL repository.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Instalar o Tableau Server com o repositório PostgreSQL externo

Este tópico descreve como instalar e configurar o Tableau Server para usar um serviço externo para o repositório do Tableau Server.

## Antes da instalação

- Você deve ter Advanced Management ativados no seu Tableau Server.Para obter mais informações sobre o Advanced Management, consulte [Sobre o Tableau Advanced Management no Tableau Server](https://help.tableau.com/current/server-linux/pt-br/itm_intro.htm).
- Seu ambiente do Tableau Server deve ser um dos seguintes:
    
    - Serviços de nuvem pública:
        - Serviço de nuvem da AWS.Para obter mais informações sobre instalação do Tableau Server na AWS, consulte [Instalar o Tableau Server na Amazon Web Services](https://help.tableau.com/current/server-linux/pt-br/ts_aws_welcome.htm).
        - Serviços de nuvem do Azure.Para obter mais informações sobre instalação do Tableau Server no Azure, consulte [Instalar o Tableau Server no Microsoft Azure](https://help.tableau.com/current/server/pt-br/ts_azure_welcome.htm).
        - Serviços de nuvem do Google.Para obter mais informações sobre instalação do Tableau Server do Google Cloud, consulte [Instalar o Tableau Server para integridade no Google Cloud Platform](https://help.tableau.com/current/server/pt-br/ts_gcp_welcome.htm).
    - Local: é o Tableau Server em execução no hardware localizado em sua organização ou empresa e não em uma nuvem pública.
- Você deve ter uma instância de banco de dados PostgreSQL instalada e pronta.Você também precisará do endpoint da instância de banco de dados PostgreSQL.
    
    - Tableau Server na **AWS**
        - Para uma opção de servidor totalmente gerenciada, usando Amazon RDS, siga as orientações detalhadas em [Criar uma instância de banco de dados PostgreSQL no Serviço de banco de dados relacional (RDS) da AWS](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_RDS.htm).
        - Para uma opção de servidor autogerenciado: use AWS EC2 e [Criar um banco de dados PostgreSQL como uma instalação autônoma](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_standalone.htm)
    - Tableau Server no **Azure**:
        - Para obter uma opção de servidor totalmente gerenciado usando o banco de dados do Azure, consulte [Criar uma instância PostgreSQL do banco de dados do Azure no Azure](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_Azure.htm).
        - Para uma opção de servidor autogerenciado, use a VM do Azure e [Criar um banco de dados PostgreSQL como uma instalação autônoma](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_standalone.htm).
    - Tableau Server no **Google Cloud**:
        - Para obter uma opção de servidor totalmente gerenciado usando a instância PostgreSQL do Google Cloud, siga as orientações em [Criar uma instância PostgreSQL no Google Cloud](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_gcp.htm)
        - Para uma opção de servidor autogerenciado, use a VM do Google Cloud e [Criar um banco de dados PostgreSQL como uma instalação autônoma](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_standalone.htm).[Criar um banco de dados PostgreSQL como uma instalação autônoma](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_standalone.htm)
    - Se você estiver instalando no local, consulte [Criar um banco de dados PostgreSQL como uma instalação autônoma](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_standalone.htm)
- Baixar o certificado SSL:
    
    Conexões seguras entre o Tableau Server e o Repositório Externo **não** são necessárias, mas recomendadas.
    
    Se você deseja configurar conexões SSL para comunicações entre o Tableau Server e o Repositório Externo, faça o seguinte:
    
    - Amazon RDS: consulte [Uso de SSL para criptografar a conexão a uma instância de banco de dados](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL).
    - Banco de dados do Azure para PostgreSQL: consulte [Configurar a conectividade TLS no banco de dados do Azure para PostgreSQL](https://docs.microsoft.com/pt-br/azure/postgresql/concepts-ssl-connection-security).
    - Banco do Google Cloud: consulte [Como configurar certificados SSL/TLS.](https://cloud.google.com/sql/docs/postgres/configure-ssl-instance#enforcing-ssl)
    - Banco de dados PostgreSQL autônomo: o certificado CA que você usou para configurar SSL para o banco de dados deve ser copiado para o nó inicial do Tableau Server.Para obter mais informações sobre como configurar SSL para o banco de dados PostgreSQL, consulte [Configurar o SMTP](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_standalone.htm#configure-ssl).

## Instalação e configuração do Tableau Server

### Etapa 1: crie um arquivo de configuração

Crie um arquivo json com as seguintes definições de configuração:

{
 "flavor":"<flavor name>",
 "masterUsername":"<admin user name>",
 "masterPassword":"<password>", 
 "host":"<instance host name>",
 "port":5432
}

- **flavor:** é o tipo de serviço externo que você usará para o repositório do Tableau Server.
    
    - Amazon RDS: use "rds"
    - Banco de dados do Azure: use "azure"
    - Banco de dados do Google Cloud: use "gcp"
    - Banco de dados PostgreSQL autônomo: use "generic"
- **masterUsername:**
    
    - Amazon RDS: use "trilhas" para o nome de usuário.Este é o usuário que você especificou ao criar a instância de RDS.
        
        > [!IMPORTANT]
        > 
        > Você deve usar "rails" como o masterUsername.Isso é necessário para que o repositório externo funcione corretamente com o Tableau Server.
    - Banco de dados do Azure ou instância do Google Cloud PostgreSQL: escolha um nome de usuário que atenda aos seus requisitos.Recomendamos usar **postgres** como nome de usuário do Administrador. Se você optar por usar um nome de usuário diferente, certifique-se de que ele não comece com **pg**, ou **azure**.O nome de usuário também não pode ser **rails**, **tblwgadmin,****tableau**, **readonly** ou **tbladminviews**.
- **masterPassword:** esta é a mesma senha que você especificou ao criar a instância do banco de dados PostgreSQL.
- **host:** este é o endpoint da instância de banco de dados PostgreSQL.
- **port:** a porta do banco de dados que você especificou ao criar a instância de banco de dados PostgreSQL.

### Etapa 2: instale o Tableau Server e configurar o repositório externo

**Uso da CLI do TSM:**

1. [Instalar e inicializar o TSM](https://help.tableau.com/current/server-linux/pt-br/setup.htm): siga as instruções de “Usar a CLI do TSM” fornecidas neste tópico e conclua as etapas de 1 a 5, que executam o programa de instalação e instalam o TSM.
2. [Ativar e registrar o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/activate.htm): forneça a chave do Tableau Server e a chave do Advanced Management na etapa de ativação.Você precisará executar o seguinte comando duas vezes, primeiro com a chave do produto Tableau Server e, em seguida, a chave do produto do Advanced Management:
    
    `tsm licenses activate -k <product key>`
3. [Configurar as definições do nó inicial](https://help.tableau.com/current/server-linux/pt-br/config_general.htm): siga as instruções de “Usar a CLI do TSM” fornecidas no tópico para configurar as configurações iniciais do nó.
    
    > [!IMPORTANT]
    > 
    > Importante!Não execute a etapa **Inicialização do Tableau Server** ao configurar o nó inicial. Após concluir as outras etapas no tópico [Configurar as definições do nó inicial](https://help.tableau.com/current/server-linux/pt-br/config_general.htm), retorne a esta página e siga o restante das instruções.
4. Configure o Tableau Server para usar o repositório externo usando os seguintes comandos:

- Especifique as configurações de repositório externo usando o arquivo json criado na etapa anterior:
    
    `tsm topology external-services repository enable -f <filename>.json -c <ssl certificate file>`
    
    O arquivo json é o arquivo que você criou na primeira etapa com as definições de configuração.
    
    **Observação:** o certificado SSL é necessário apenas se você estiver usando conexões criptografadas entre o Tableau Server e o repositório externo.Se isso não for obrigatório para você, especifique a opção --no-ssl.Nesse caso, o comando tsm ficaria assim:  
    `tsm topology external-services repository enable -f <filename>.json --no-ssl`
- Aplique as alterações:
    
    `tsm pending-changes apply`

### Etapa 3: conclua o tsm initialize

Para inicializar o Tableau Server

`tsm initialize --start-server --request-timeout 1800`

### Etapa 4: conclua a instalação

[Adicionar uma conta de administrador](https://help.tableau.com/current/server-linux/pt-br/startup.htm) e conclua a instalação.

## Quem pode fazer isso

Os administradores do Tableau Server podem instalar e configurar o Tableau Server.