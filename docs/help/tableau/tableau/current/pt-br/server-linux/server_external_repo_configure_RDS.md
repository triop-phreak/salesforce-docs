---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fefc7cf5e90cf2e59fdf00799eb1aab1fbb64e8e9a55bc014e453d44848e66c
title: Criar uma instância de banco de dados PostgreSQL no Serviço de banco de dados relacional (RDS) da AWS
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_external_repo_configure_RDS.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_RDS.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b830f2015e63adf2b7af5212fba2a048abde0f8bde131c75ccdec93e35f8d3a5
description: Create a PostgreSQL DB instance on AWS RDS for the Tableau Server external repository.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Criar uma instância de banco de dados PostgreSQL no Serviço de banco de dados relacional (RDS) da AWS

A partir da versão 2019.3, você pode hospedar seu Repositório externo na Plataforma AWS Cloud. Este tópico descreve como criar uma instância de banco de dados PostgreSQL RDS da AWS para usar como repositório externo do Tableau Server.

Para ver uma lista completa de hosts que você pode usar para o repositório externo, consulte [Repositório externo do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_external_repo.htm).

## Requisitos e recomendações

- No mínimo, use uma instância com 8vCPUs e 32 GB de RAM. Esse é o tamanho mínimo recomendado para a instância do AWS RDS a ser usado no repositório externo do Tableau Server, mas os requisitos exatos variam de acordo com os requisitos e o uso. Recomendamos o uso de 16 vCPUs e 128 GB de RAM de tipos de instâncias otimizadas para memória do Amazon RDS para obter um bom desempenho.
    
    Você pode começar com um tipo de instância menor e, se posteriormente você achar que precisa de um tipo de instância maior, pode atualizar a instância RDS existente. Para obter mais informações, consulte [Atualizar a Instância de RDS](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_upgrade_RDS_instance_type.htm).
    
    A comunicação segura entre o Tableau Server e a instância de banco de dados PostgreSQL externa usando conexões SSL **não** é necessária, mas recomendada.
- A instância de banco de dados PostgreSQL deve ser acessível por meio de todos os nós no cluster do Tableau Server. Uma das maneiras de fazer isso é tornar a instância de banco de dados PostgreSQL um membro de um grupo de segurança, que tenha as permissões de acesso necessárias por meio de todos os nós no cluster do Tableau Server.
- A versão do PostgreSQL deve coincidir com a versão usada pelo Tableau Server quando instalada localmente. O Tableau Server 2020.4 usa o PostgreSQL versão 12.
- O Tableau gera senhas automaticamente para uso interno por usuários internos do banco de dados. Essas senhas têm 32 caracteres e consistem em letras minúsculas e números. Eles não podem ser acessados ou configurados por um administrador. A instância externa do PostgreSQL pode permitir que você defina uma política de senha (isso dependerá da plataforma que você está usando). Se você especificar uma política que inclua tipos de caracteres diferentes de números e letras minúsculas, isso poderá causar erros ao configurar o Tableau Server para usar o repositório externo.

## Criar uma instância de banco de dados PostgreSQL no RDS da Amazon

### Etapa 1: criar um grupo de parâmetros

Os parâmetros de PostgreSQL definidos para uma instância de PostgreSQL local no arquivo _postgresql.conf_ são mantidos no grupo de parâmetros de banco de dados para a instância de banco de dados. Ao criar uma instância de banco de dados, os parâmetros no grupo de parâmetros de banco de dados associado são carregados.

Da perspectiva do Tableau Server, a maioria dos parâmetros pode ser definida como padrão. Você pode modificar os valores dos parâmetros se tiver requisitos específicos de desempenho ou registro, mas recomendamos que os parâmetros a seguir sejam deixados com os valores padrão e não sejam alterados:

- `standard_conforming_strings`
- `escape_string_warning`

Recomendamos também o valor para o `work_mem` ser definido para pelo menos 16384 para ajudar a evitar problemas de desempenho.

Para obter mais informações e uma lista completa de parâmetros de PostgreSQL, consulte [Trabalho com parâmetros de PostgreSQL](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Appendix.PostgreSQL.CommonDBATasks.html#Appendix.PostgreSQL.CommonDBATasks.Parameters) no site AWS.

### Etapa 2: criar uma instância de banco de dados PostgreSQL no RDS da Amazon

Para criar uma nova instância de banco de dados PostgreSQL, siga as instruções fornecidas no [site de documentação da Amazon](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.PostgreSQL.html).

Abaixo estão as opções de configuração e os valores recomendados para a nova instância de banco de dados PostgreSQL:

- **Especificações da instância**
    
    - Usar o grupo de parâmetros criado na **Etapa 1**.
    - Use a versão compatível do PostgreSQL para a versão do Tableau Server usada. Para obter uma lista completa das versões do PostgreSQL compatíveis com as versões do Tableau Server, consulte [Compatibilidade entre produtos](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_upgrade_postgres.htm#postgres-ts-compat).
    - Usar a classe de instância de banco de dados que é db.m4.2xlarge ou maior.
    - Alocar pelo menos 100 GB de armazenamento.
    - Tipo de armazenamento e IOPS de provisionamento: deixar padrão (as recomendações podem mudar dependendo do teste de carregamento).
- **Configurações**
    
    - Você **deve** usar **trilhas** como nome de usuário mestre.
        
        > [!IMPORTANT]
        > 
        > **Esse é um requisito para que o repositório externo funcione corretamente com o Tableau Server.**
    - Escolha uma senha que atenda aos requisitos do AWS.
- **Rede e segurança**
    
    - Verifique se a instância do RDS pode ser acessada por todos os nós do Tableau Server. Isso geralmente envolve a criação de um grupo de segurança que permite acesso a partir dos nós.
- **Opções de banco de dados**
    
    - Não crie um banco de dados inicial. O nome do Banco de dados deve ficar em branco, pois o Tableau Server criará os bancos de dados necessários na instância do RDS.
    - A porta pode ser qualquer valor, mas é recomendável deixá-la como padrão 5432.
    - Defina o Grupo de parâmetros de banco de dados como o criado na **Etapa 1**.
    - Deixe a autenticação de banco de dados IAM desabilitada.
- **Criptografia**
    
    - Você pode escolher se deseja criptografia ou não.
- **Backup**
    
    - Esta seção refere-se a backups automatizados do AWS e não a backups do Tableau Server. É possível especificar as configurações que atendem aos requisitos.
- Monitoramento
    
    - É possível especificar as configurações com base nos seus requisitos.
- **Exportações de registro**
    
    - É possível especificar as configurações com base nos seus requisitos.
- **Manutenção**
    
    - Desabilite a atualização automática da versão secundária. O Tableau Server é criado para usar uma versão específica do PostgreSQL. Você será solicitado a atualizar a versão do PostgreSQL, se necessário, durante a atualização do Tableau Server.
- **Proteção contra exclusão**
    
    - É possível especificar as configurações com base nos seus requisitos.

### Etapa 3: Obter o endpoint da instância de banco de dados PostgreSQL

Após criar a instância de banco de dados PostgreSQL, não é possível utilizá-la até que a inicialização seja concluída pelo AWS e isso pode demorar alguns minutos. Quando a instância estiver pronta, obtenha as informações do endpoint que você usará para configurar o Tableau Server para usar essa instância no repositório do Tableau Server.

### Etapa 4: baixar o arquivo de certificado SSL (arquivo .pem)

As conexões seguras entre o Tableau Server e o Repositório externo usando SSL **não** é necessária, mas recomendada.

Se quiser configurar conexões seguras entre o Tableau Server e o Repositório externo, você precisará do arquivo .perm ao configurar o Tableau Server para usar a instância DB para o seu Repositório do Tableau Server. Para obter mais informações, consulte [Uso de SSL para criptografar a conexão com a uma instância de banco de dados](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL).

Se você não precisa usar conexões seguras entre o Tableau Server e o Repositório externo, precisa configurar a instância RDS para permitir conexões não criptografadas.

> [!IMPORTANT]
> 
> **Importante:** se, como parte de um vencimento planejado do certificado SSL da instância RDS, você precisa atualizar sua instância RDS com o novo arquivo de certificado, você também precisa atualizar as configurações do Tableau Server para usar o novo arquivo de certificado. Você pode fazer isso ao baixar o arquivo mais recente e executar o comando _tsm topology external-services repository replace-host_ e fornecer o novo arquivo de certificado.

## Configuração de alta disponibilidade para o banco de dados PostgreSQL

O Tableau Server não gerencia ou configura a alta disponibilidade para o repositório externo. O RDS da Amazon oferece recursos de alta disponibilidade que podem ser usados para fornecer alta disponibilidade, gerenciar failover etc. Para obter mais informações, consulte a [Alta disponibilidade do RDS da Amazon](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html).

## Recuperação de desastres do banco de dados PostgreSQL

Em caso de desastre, talvez seja necessário configurar uma nova instância RDS. Há outros cenários em que você pode precisar se recuperar de um problema com a instância RDS. Por exemplo, ao atualizar o Tableau Server, também pode precisar atualizar a versão PostgreSQL na instância RDS. Caso a atualização do PostgreSQL não seja bem sucedida, pode ser necessário usar uma nova instância RDS. Nesses cenários, para configurar o Tableau Server para usar a nova instância RDS, siga as seguintes etapas:

1. **Restaurar o instantâneo em uma nova instância RDS.** O AWS não é compatível com restaurar um instantâneo em uma instância RDS existente. Para obter mais informações sobre backup e restauração de instantâneos RDS, consulte [Backup e restauração do Amazon RDS](https://aws.amazon.com/rds/details/backup/).
2. **Crie um novo arquivo de configurações JSON** contendo informações de conexão para a nova instância RDS. Para obter mais informações sobre a criação de um arquivo de configurações JSON, consulte **Etapa 1** em [Instalar o Tableau Server com o repositório PostgreSQL externo](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_new_install.htm).
3. **Use o **comando**** `tsm topology external-services repository replace-host` para direcionar o Tableau Server para a nova instância RDS.
    
    Para mais informações sobre o comando `tsm topology external-services repository replace-host`, consulte [tsm topology](https://help.tableau.com/current/server-linux/pt-br/cli_topology_tsm.htm).

## Quem pode fazer isso

Somente os administradores do Tableau Server podem configurar o Tableau Server para usar o repositório externo. Você também precisará de uma conta do AWS para criar uma instância RDS.

## Próximas etapas

Para novas instalações: [Instalar o Tableau Server com o repositório PostgreSQL externo](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_new_install.htm)

Se você deseja configurar o Tableau Server existente para usar um repositório externo, consulte [Reconfigurar o repositório do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_reconfigure.htm).