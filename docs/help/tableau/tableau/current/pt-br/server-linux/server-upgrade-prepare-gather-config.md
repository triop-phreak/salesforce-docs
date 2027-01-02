---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a5eb325b28cb0d8f455bf6d7dff3ae052b453664446536a393523142688f723
title: Atualização do servidor - coletar detalhes de configuração
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server-upgrade-prepare-gather-config.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server-upgrade-prepare-gather-config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d95d12aeb8db40d1150e4bd1d0199a7042c32886510709c832714ec2f891eaf
description: Gather configuration details before a Tableau Server upgrade.
---
[Pular para o conteúdo principal](#main-content)

# Atualização do servidor - coletar detalhes de configuração

Se estiver executando uma atualização no local (não está atualizando o hardware como parte da atualização), então quase todos os dados de configuração serão preservados. A rigor, não é necessário coletar todas as informações de configuração nesse caso. No entanto, recomendamos coletar as informações conforme detalhado neste tópico. No pior cenário, caso a atualização falhe, então você terá um registro de todas as informações de configuração, caso precise restaurar. De qualquer forma, você pode usar os detalhes de configuração coletados para verificar a atualização quando concluída.

## Tirar capturas de tela

Uma maneira relativamente rápida de capturar as noções básicas da configuração é tirar capturas de tela das páginas da interface na Web do TSM e da área de administração do Tableau Server.

Clique em todas as páginas visíveis e tire capturas de tela:

- [Fazer logon na interface do usuário na Web do Tableau Services Manager](https://help.tableau.com/current/server-linux/pt-br/sign_in_tsm.htm)
- [Fazer logon na área de administração do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/sign_in_server_admin.htm)

## Contagem de objetos de registro

Quando estiver na área administrativa do Tableau Server, conte e registre o seguinte em cada site:

- Projetos, pastas de trabalho, exibições e fontes de dados
- Usuários e grupos

## Configuração de registro do firewall

Se tiver configurado um firewall local para o Tableau Server no Linux, copie a configuração dos seus registros.

Nossa documentação de configuração descreve como usar o [Firewalld](http://www.firewalld.org/) para configurar o firewall nas implantações de nó único e de vários nós do Tableau Server em execução nas distribuições RHEL/CentOS. Consulte [Configurar o firewall local](https://help.tableau.com/current/server-linux/pt-br/config_firewall_linux.htm).

Execute o comando a seguir para recuperar a configuração de firewall:

sudo firewall-cmd --list-all

## Verificar a expiração do certificado do Controlador TSM

Verifique se o certificado do Controlador TSM ainda é válido.

Para verificar a data de expiração do certificado SSL do Controlador do TSM:

1. Abra uma sessão do terminal.
2. Digite os seguintes comandos para exibir as datas de validade do certificado:
    
    openssl s\_client -connect <tsm\_servername>:8850
    
    echo | openssl s\_client -connect <tsm\_servername>:8850 2>/dev/null | openssl x509 -noout -dates
3. Se o certificado estiver vencido, [abra uma ocorrência](https://www.tableau.com/pt-br/support/case) com nossa equipe de Suporte para que ela forneça orientações.

## Reunir arquivos de ativo

Muitos dos arquivos de apoio (certificados, metadados de IdP, logotipos etc) que você carrega no Tableau Server não são acessíveis com o TSM depois de carregá-los. Especificamente, os arquivos carregados e gerenciados pelo Serviço de arquivos do cliente são renomeados e ofuscados antes de serem distribuídos pela implantação. Esse processo também parametriza os atributos de arquivo exigidos pelos serviços do Tableau. Como resultado, os arquivos não são mapeados para um único local de arquivo no sistema de arquivos dos seguintes arquivos. Se tiver carregado qualquer um dos seguintes arquivos, certifique-se de ter cópias salvas do computador que está executando o Tableau Server:

- Arquivo de certificado SAML
- Arquivo-chave SAML
- Arquivo de metadados IdP SAML
- OpenID.static.file
- Arquivo Kerberos.keytab
- Arquivo keytab do Kerberos LDAP
- Arquivo de conf. Kerberos LDAP
- Arquivo de certificado SSL mútuo
- Arquivo de revogação SSL mútuo
- Arquivo de logotipo do cabeçalho de personalização
- Arquivo de logotipo de logon de personalização
- Arquivo de logotipo compacto de personalização

## Reunir informações de configuração personalizadas

Algumas informações de configuração não são exibidas nas páginas da Web do TSM ou do Tableau Server. Esta seção inclui detalhes de configuração que você pode precisar coletar dependendo de como personalizou sua implantação do Tableau.

### SMTP seguro

Se tiver configurado O TLS para Tableau Server, então precisará gravar as configurações relacionadas ao TLS, que não estão incluídas na configuração do Servidor de e-mail da Interface na Web do TSM.

Para coletar as configurações relacionadas ao TLS, execute `tsm configuration get` com os seguintes valores principais:

- `svcmonitor.notification.smtp.ssl_enabled`
- `svcmonitor.notification.smtp.ssl_required`
- `svcmonitor.notification.smtp.ssl_check_server_identity`
- `svcmonitor.notification.smtp.ssl_trust_all_hosts`
- `svcmonitor.notification.smtp.ssl_ciphers`
- `svcmonitor.notification.smtp.ssl_versions`

Por exemplo, para recuperar a lista de cifras configuradas para SMTP TLS, execute o seguinte comando:

tsm configuration get -k svcmonitor.notification.smtp.ssl\_ciphers

Encontrar mais informações sobre cada uma das chaves acima na seção da CLI do TSM da [Configurar o SMTP](https://help.tableau.com/current/server-linux/pt-br/config_smtp.htm).

### Extensões do Analytics

Se tiver configurado extensões do Analytics (antes chamadas de serviços externos), precisará registrar as informações de configuração. A atualização para o Tableau Server 2020.2 ou posterior removerá toda a configuração deste recurso.

Para recuperar a configuração de extensões do Analytics das versões do Tableau Server 2019.1 até 2020.1, execute o seguinte comando:

tsm security vizql-extsvc-ssl list

Para recuperar a senha armazenada para a conexão de extensões do Analytics (se houver), execute o comando tsm a seguir:

tsm configuration get -k vizqlserver.rserve.password

Você também deve ter uma cópia do certificado das extensões do Analytics se tiver configurado o SSL.

### Repositório externo

Isso só se aplica se você estiver usando a configuração do Repositório externo com o Tableau Server. Se você não tiver certeza se isso se aplica a você, consulte [Repositório externo do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_external_repo.htm).

Se você estiver usando um Repositório externo, pode ser necessário executar etapas adicionais ao atualizar.

- **Nenhuma alteração de versão** — Se não houver alteração de versão no PostgreSQL, não serão necessárias ações especiais.
- **Alteração de versão secundária** — Se houver uma alteração de versão secundária no PostgreSQL, você precisará atualizar seu repositório externo antes de atualizar o Tableau Server. Na maioria dos casos, existem métodos no local para fazer isso. O método que você usa depende da localização do seu repositório e está além do escopo desta documentação.
- **Alteração de versão principal** — Se houver uma alteração de versão principal no PostgreSQL, você precisará seguir as etapas descritas em [Fazer upgrade do Tableau Server com repositório externo para uma nova versão principal do PostgreSQL](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_upgrade_postgres.htm).
    
    As etapas incluem:
    
    1. Crie uma nova instância do banco de dados PostgreSQL. Para obter mais informações, consulte:
        - [Criar uma instância de banco de dados PostgreSQL no Serviço de banco de dados relacional (RDS) da AWS](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_RDS.htm)
        - [Criar uma instância PostgreSQL do banco de dados do Azure no Azure](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_Azure.htm).
        - [Criar uma instância PostgreSQL no Google Cloud](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_gcp.htm)
        - [Criar um banco de dados PostgreSQL como uma instalação autônoma](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_standalone.htm)
    2. Crie um arquivo de configuração e baixe o arquivo de certificado SSl para a nova instância que você criou na Etapa 1.
    
    Durante a atualização, você precisará apontar o Tableau Server para a nova instância usando o arquivo de configuração. O processo de atualização migrará o conteúdo do repositório externo atual para a nova instância. Para obter mais detalhes, consulte [Fazer upgrade do Tableau Server com repositório externo para uma nova versão principal do PostgreSQL](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_upgrade_postgres.htm).

### Armazenamento de arquivo externo

Não há etapas, ações ou configurações especiais necessárias ao atualizar o Tableau Server configurado com armazenamento de arquivo externo. Você pode atualizar o Tableau Server usando o procedimento normal.

### Personalização da porta

Se tiver alterado o intervalo dinâmico da porta ou configurado as portas manualmente para o Tableau Server, registre as alterações feitas.

Execute o seguinte comando:

tsm topology list-ports

Para obter mais informações, consulte [Portas do Tableau Services Manager](https://help.tableau.com/current/server-linux/pt-br/ports.htm).

Prossiga para [Atualização do servidor - verificar o status do licenciamento](https://help.tableau.com/current/server-linux/pt-br/server-upgrade-prepare-verify-licensing.htm)