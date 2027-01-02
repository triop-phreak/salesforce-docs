---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d8366b96e571aaadf9cf818cf0569139479ce516323474701726740ea111fdd
title: Criar uma instância PostgreSQL do banco de dados do Azure no Azure
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_external_repo_configure_Azure.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_Azure.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a745096dcdc00654068a936e274da2d6bf33590d727f6c0198714753fd04e91
description: Create an Azure Database for PostgreSQL instance for the Tableau Server external repository.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Criar uma instância PostgreSQL do banco de dados do Azure no Azure

A partir da versão 2020.4, você pode hospedar seu Repositório externo na Plataforma Azure Cloud. Este tópico descreve como criar uma instância de banco de dados do Azure para PostgreSQL para usar como repositório externo do Tableau Server.

**Importante:** a partir da versão 2026.3, o Tableau Server instala serviços que exigem a extensão pgvector no banco de dados PostgreSQL (repositório).Isso já está instalado a partir da versão 2026.2 do Tableau Server, mas se estiver usando um repositório externo, talvez seja necessário instalar e configurar a extensão pgvector separadamente.Para obter detalhes, consulte [Sobre o Tableau Server e a extensão pgvector no PostgreSQL](https://help.tableau.com/current/server-linux/pt-br/server_repository_pgvector.htm).

## Requisitos e recomendações

- Recomendamos que você use servidor otimizado de memória 8 vCore com 50 GB de armazenamento para o repositório externo do Tableau Server, mas os requisitos exatos variam de acordo com suas exigências e uso. Se você já tiver um Tableau Server, avalie o uso do repositório existente para determinar as necessidades de armazenamento.
    
    Você também pode dimensionar seus recursos se achar que precisa de mais. Para obter mais informações, consulte [Dimensionamento dos recursos do Banco de Dados do Azure do PostgreSQL](https://docs.microsoft.com/pt-br/azure/postgresql/concepts-pricing-tiers#scale-resources).
- Comunicações seguras entre o Tableau Server e a instância externa de banco de dados PostgreSQL usando o SSL são recomendadas, mas não necessárias.
    
    Se você não deseja usar conexões seguras entre o Tableau Server e o Repositório externo, deve configurar o Banco de dados do Azure para permitir conexões não criptografadas.
- A instância de banco de dados PostgreSQL deve ser acessível por meio de todos os nós no cluster do Tableau Server. A instância do banco de dados deve ser configurada para permitir conexões de todos os nós do Tableau Server. Há duas maneiras de fazer isto:
    
    - Esta é a maneira mais segura: Configure o banco de dados do Azure para a instância PostgreSQL para permitir apenas acesso privado através do endpoint do serviço de Rede Virtual. Para obter mais informações, consulte [Usar endpoints de serviço de Rede Virtual e regras para o Banco de Dados do Azure para PostgreSQL](https://docs.microsoft.com/pt-br/azure/postgresql/concepts-data-access-and-security-vnet) e [Criar e gerenciar endpoints de serviço de VNet.](https://docs.microsoft.com/pt-br/azure/postgresql/howto-manage-vnet-using-portal)
        
        Você também pode querer rever o [tópico de visão geral](https://docs.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview) nas redes virtuais do Azure.
    - Como alternativa, o Banco de dados do Azure para PostgreSQL pode ser configurado para permitir conexões de uma série de endereços IP públicos. Esse método expõe o endpoint do Banco de dados do Azure ao acesso público na Internet.
- Ao configurar a instância do Banco de dados do Azure, recomendamos o uso de **postgres** como nome de usuário do Administrador. Se você optar por usar um nome de usuário diferente, certifique-se de que ele não comece com **pg**, ou **azure**. O nome de usuário também não pode ser **rails**, **tblwgadmin,** **tableau**, **readonly** ou **tbladminviews**.
- A versão do PostgreSQL deve coincidir com a versão usada pelo Tableau Server quando instalada localmente. Para obter uma lista completa das versões do PostgreSQL compatíveis com as versões do Tableau Server, consulte [Compatibilidade entre produtos](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_upgrade_postgres.htm#postgres-ts-compat).
- O Tableau gera senhas automaticamente para uso interno por usuários internos do banco de dados. Essas senhas têm 32 caracteres e consistem em letras minúsculas e números. Eles não podem ser acessados ou configurados por um administrador. A instância externa do PostgreSQL pode permitir que você defina uma política de senha (isso dependerá da plataforma que você está usando). Se você especificar uma política que inclua tipos de caracteres diferentes de números e letras minúsculas, isso poderá causar erros ao configurar o Tableau Server para usar o repositório externo.

## Criar uma instância de banco de dados PostgreSQL no Azure

### Etapa 1: criar uma sub-rede delegada para o Banco de dados do Azure para instância do PostgreSQL

Essa etapa é um pré-requisito para configurar o acesso privado para sua opção de rede, quando você criar a instância. Configurar acesso privado ao banco de dados é essencial para comunicações seguras. Isso permite que as máquinas virtuais criadas em qualquer lugar dessa Rede virtual se conectem à instância do banco de dados, o que não ocorre com as máquinas virtuais fora da Rede virtual.

Na mesma rede virtual onde você está hospedando seu Tableau Server, crie uma nova sub-rede delegada para a instância do Banco de dados do Azure. Para obter mais informações sobre a configuração de acesso privado, consulte [Opções de rede para banco de dados do Azure para PostgreSQL – Servidor flexível](https://docs.microsoft.com/pt-br/azure/postgresql/flexible-server/concepts-networking#private-access-vnet-integration) no site do Azure.

### Etapa 2: criar uma instância de Banco de dados do Azure para PostgreSQL

Para criar um novo Banco de dados do Azure para PostgreSQL, siga as instruções fornecidas no [site de documentação do Azure](https://docs.microsoft.com/pt-br/azure/postgresql/flexible-server/quickstart-create-server-portal).

Abaixo estão as opções de configuração e os valores necessários e nossas recomendações para a nova instância do repositório PostgreSQL:

- **Detalhes do servidor**
    
    - Especifique Nenhum como a Fonte de dados para criar um novo servidor.
    - Para o nome de usuário Administrador, recomendamos o uso de **postgres** como nome de usuário do Administrador. Se você optar por usar um nome de usuário diferente, certifique-se de que ele não comece com **pg**, ou **azure**. O nome de usuário também não pode ser **rails**, **tblwgadmin,** **tableau**, **readonly** ou **tbladminviews**.
    - Escolha uma senha que atenda aos requisitos do Azure.
    - Use a versão compatível do PostgreSQL para a versão do Tableau Server usada. Para obter uma lista completa das versões do PostgreSQL compatíveis com as versões do Tableau Server, consulte [Compatibilidade entre produtos](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_upgrade_postgres.htm#postgres-ts-compat).
    - Alocar pelo menos 512GB de armazenamento.
    - As extensões uuid-ossp e unaccent devem ser permitidas para uso por usuários "azure\_pg\_admin" no Banco de dados do Azure para PostgreSQL.
- **Computação e armazenamento**
    
    - No mínimo, use o Servidor flexível com nível de computador de propósito geral e tamanho de computador Standard\_D8s\_v3 (8 vCores, 32 GB de RAM).
- **Opções de rede**
    
    - Selecione Acesso privado (Rede virtual). Isso garante comunicações privadas e seguras para o banco de dados.
- Alta disponibilidade
    
    - Habilite a opção de alta disponibilidade de acordo com seus requisitos.
- **Backup**
    
    - Defina o período de retenção de acordo com seus requisitos. Esta seção refere-se a backups automatizados do Azure e não a backups do Tableau Server. É possível especificar as configurações que atendem aos requisitos.

### Etapa 3: configurar uma regra de firewall em nível de servidor

Uma vez criado o banco de dados, configure uma regra de firewall em nível de servidor para permitir o acesso aos nós do Tableau Server.

Verifique se a instância do banco de dados pode ser acessada por todos os nós do Tableau Server usando a sub-rede dedicada descrita na Etapa 1.

### Etapa 4: configurar a instância do banco de dados do Azure para PostgreSQL.

Da perspectiva do Tableau Server, a maioria dos valores de parâmetros da instância pode ser definida como padrão. Você pode modificar os valores dos parâmetros se tiver requisitos específicos de desempenho ou registro, mas recomendamos que os parâmetros a seguir sejam deixados com os valores padrão e não sejam alterados:

- `standard_conforming_strings`
- `escape_string_warning`

Recomendamos também o valor para o `work_mem` ser definido para pelo menos 16384 para ajudar a evitar problemas de desempenho.

Para obter informações sobre como configurar parâmetros do servidor, consulte esta [documentação do Azure](https://docs.microsoft.com/pt-br/azure/postgresql/howto-configure-server-parameters-using-portal#viewing-and-editing-parameters).

### Etapa 5: obter o endpoint da instância de banco de dados PostgreSQL

Quando a instância estiver pronta, obtenha as informações do endpoint que você usará para configurar o Tableau Server para usar essa instância no repositório do Tableau Server.

### Etapa 6: baixar o arquivo de certificado SSL

As comunicações seguras entre o Tableau Server e o Repositório externo usando SSL **não** é necessária, mas recomendada.

Se você deseja configurar conexões seguras entre o Tableau Server e o Repositório externo, baixe o arquivo de certificado: Você precisará desse arquivo de certificado ao configurar o Tableau Server para usar este repositório externo. Para obter mais informações, consulte [Configurar a conectividade TLS no banco de dados do Azure para PostgreSQL](https://docs.microsoft.com/pt-br/azure/postgresql/concepts-ssl-connection-security).

Se você não precisa usar conexões seguras entre o Tableau Server e o Repositório externo, configure o Banco de dados do Azure para permitir conexões não criptografadas.

## Configuração de alta disponibilidade para o banco de dados PostgreSQL

O Tableau Server não gerencia ou configura a alta disponibilidade para o repositório externo. O Azure oferece recursos de alta disponibilidade que podem ser usados para fornecer alta disponibilidade. Para obter mais informações, consulte [Alta disponibilidade do Banco de dados do Azure](https://docs.microsoft.com/pt-br/azure/postgresql/concepts-hyperscale-high-availability).

## Recuperação de desastres do banco de dados PostgreSQL

Em caso de desastre, talvez seja necessário configurar uma nova instância do Banco de dados do Azure para PostgreSQL. Há outros cenários em que você pode precisar se recuperar de um problema com a instância do banco de dados. Nesses cenários, para configurar o Tableau Server para usar a nova instância do banco de dados do Azure, siga as seguintes etapas:

1. **Restaurar o backup para uma nova instância do Banco de dados do Azure.** No Banco de dados do Azure para PostgresQL, realizar uma restauração cria um novo servidor com base nos backups do servidor original. Para obter mais informações sobre o backup e a restauração do banco de dados do Azure para PostgreSQL, consulte [Backup e restauração do Banco de Dados do Azure para PostgreSQL.](https://docs.microsoft.com/pt-br/azure/postgresql/concepts-backup)
2. **Crie um novo arquivo de configurações JSON** com informações de conexão para a instância do Banco de dados do Azure para PostgreSQL. Para obter mais informações sobre a criação de um arquivo de configurações JSON, consulte **Etapa 1** em [Instalar o Tableau Server com o repositório PostgreSQL externo](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_new_install.htm).
3. **Use o comando** `tsm topology external-services repository replace-host` para apontar o Tableau Server para a nova instância do Banco de dados do Azure para PostgreSQL.
    
    Para mais informações sobre o comando `tsm topology external-services repository replace-host`, consulte [tsm topology](https://help.tableau.com/current/server-linux/pt-br/cli_topology_tsm.htm).

## Quem pode fazer isso

Somente os administradores do Tableau Server podem configurar o Tableau Server para usar o repositório externo. Você também precisará de uma conta do Azure para criar um Banco de dados do Azure.

## Próximas etapas

Para novas instalações: [Instalar o Tableau Server com o repositório PostgreSQL externo](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_new_install.htm)

Se você deseja configurar o Tableau Server existente para usar um repositório externo, consulte [Reconfigurar o repositório do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_reconfigure.htm).