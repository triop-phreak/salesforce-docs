---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 29a2ace365e66f6a1103af82b50ea19c2c160e5473285c75f17d447a7e9a41cd
title: Configurar as definições do nó inicial
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/config_general.md
canonical_url: https://help.tableau.com/current/server/pt-br/config_general.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 98407605c2c7aec897616be17c769c6d4692154acc8ec62d01eb5cba7060ca50
description: Configure essential initial Tableau Server settings like identity store, run-as account, and gateway port.
---
[Pular para o conteúdo principal](#main-content)

# Configurar as definições do nó inicial

Este tópico descreve como definir as configurações fundamentais do servidor como parte do processo inicial de instalação do Tableau Server.

## Pré-requisitos

Antes de continuar com os procedimentos neste tópico, conclua os seguintes pré-requisitos, como descrito em [Instalação e configuração do Tableau Server](https://help.tableau.com/current/server/pt-br/install_config_top.htm):

- [Instalar o TSM](https://help.tableau.com/current/server/pt-br/setup.htm)
- [Ativar e registrar o Tableau Server](https://help.tableau.com/current/server/pt-br/activate.htm)

Após ter ativado e registrado o Tableau Server, o programa de instalação exibirá a página Configuração.

**Observação**: se você precisar configurar o Tableau Server para se conectar a um diretório LDAP que não seja um Active Directory, será necessário usar a CLI do TSM.

![Um formulário de configuração com configurações de instalação personalizáveis.](/tableau/current/pt-br/server/pt-br/Img/config_setup_default_win.png)

### Configurações do armazenamento de identidades

É obrigatório definir as configurações do armazenamento de identidades do computador com o Tableau Server. O armazenamento de identidades gerencia as contas do Tableau Server. Você pode configurar o armazenamento de identidades para sincronizar com um diretório externo (OpenLDAP ou Active Directory, por exemplo) ou configurá-lo para gerenciar e armazenar contas no Tableau Server. Se estiver usando um logon único na solução (OpenID, SAML, Kerberos etc), consulte os tópicos a seguir antes de configurar o armazenamento de identidades:

- [Repositório de identidades](https://help.tableau.com/current/server/pt-br/plan_identity_store.htm)
- [Autenticação](https://help.tableau.com/current/server/pt-br/security_auth.htm)

**Importante**: após configurar e aplicar as definições do armazenamento de identidades, ele não poderá ser alterado.

![Janela Armazenamento de identidades com o Active Directory selecionado e uma mensagem indicando que você não pode alterar o armazenamento de identidades após a inicialização.](/tableau/current/pt-br/server/pt-br/Img/tsm-ui-setup-id-store-ad.png)

Se você selecionar Active Directory, o Tableau Server preencherá os campos Domínio e NetBIOS do computador que executa a Configuração. Em alguns casos, a Configuração pode não exibir esses atributos. Para obter mais informações sobre como o Tableau Server se conecta e comunica com o Active Directory, consulte [Gerenciamento de usuários em implantações com armazenamentos de identidades externos](https://help.tableau.com/current/server/pt-br/users_manage_ad.htm).

**Permitir comunicações não criptografadas com Active Directory**

A infraestrutura do Active Directory deve gerenciar certificados e confiança em computadores associados ao domínio. Dessa forma, o canal de comunicação entre os recursos do Tableau Server e do Active Directory deve ser criptografado. Por padrão, o Tableau Server requer acesso de leitura ao canal criptografado ao Active Directory. Não recomendamos permitir comunicações não criptografadas com o Active Directory, pois essa configuração é vulnerável a ataques man-in-the-middle. No entanto, em alguns cenários de implantação, as organizações não criptografam o canal durante a configuração inicial. Se você precisar permitir temporariamente a comunicação não criptografada com o Active Directory, pode reativar a aplicação da comunicação criptografada posteriormente executando o comando tsm, [wgserver.domain.allow\_insecure\_connection](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm#wgserver6), ou fazendo login na interface de usuário do TSM e alternando a configuração em Identidade e acesso do usuário > Armazenamento de identidades.

### Conta de serviço Run As

Por padrão, o Tableau Server é executado sob a conta Serviço de rede. Para usar uma conta que se adapte à autenticação NT com fontes de dados, especifique um nome de usuário e uma senha. Consulte [Conta de serviço Run As](https://help.tableau.com/current/server/pt-br/runas.htm) para saber mais sobre como criar e usar uma conta de usuário específica.

**Important**e: inclua o nome de domínio com o nome de usuário, por exemplo, `example\tableaurunas`.

Insira a senha que você criou para essa conta.

![Caixa de diálogo de configuração da conta de serviço Run As.](/tableau/current/pt-br/server/pt-br/Img/config_setup_runas.png)

### Porta de gateway

A porta padrão para acesso na Web ao Tableau Server (via HTTP) é a porta 80. Se o programa de instalação determinar que a porta 80 está em uso quando você instalar pela primeira vez o Tableau Server, uma porta alternativa (por exemplo, 8000) é usada e mostrada na caixa Número de porta.

Talvez você precise alterar a porta devido a outras necessidades de rede, por exemplo, se tiver um firewall de hardware ou proxy que proteja o host do Tableau Server, o que poderá tornar indesejável a execução de um sistema back-end na porta 80.

![O número da porta do gateway padrão é 80.](/tableau/current/pt-br/server/pt-br/Img/config_setup_gw.png)

### Dados de uso do produto

Por padrão, o Tableau Server compartilha dados de uso com o Tableau, nos ajudando a entender melhor como você usa nossos produtos, melhora sua experiência geral e cria recursos altamente inteligentes que tornam o Tableau ainda mais avançado.

Desmarque essa opção se não quiser que os dados de uso sejam enviados ao Tableau.

![Opção para desabilitar a capacidade de enviar dados de uso para o Tableau.](/tableau/current/pt-br/server/pt-br/Img/config_setup_prod_usage.png)

Você também pode alterar essa configuração após a instalação, na guia Manutenção do TSM na UI da Web do TSM ou usando a CLI do TSM. Para obter mais informações, consulte [Dados de uso do servidor](https://help.tableau.com/current/server/pt-br/usage_data_server.htm).

### Instalação da pasta de trabalho de amostra

Por padrão, o Tableau Server instalará pastas de trabalho de amostra no site Padrão quando você inicializar o servidor.

![Caixa de configuração com a opção para incluir pastas de trabalho de amostra.](/tableau/current/pt-br/server/pt-br/Img/config_setup_samples.png)

Como alternativa, é possível publicar as amostras depois da instalação com o comando tabcmd [publishsamples](https://help.tableau.com/current/server/pt-br/tabcmd_cmd.htm#publishsamples).

### Inicializar a instalação

Após configurar as opções nesta página, clique em Inicializar.

O processo de inicialização pode levar alguns instantes. Quando a inicialização for concluída, a página a seguir será exibida:

![Caixa de diálogo de inicialização concluída com sucesso.](/tableau/current/pt-br/server/pt-br/Img/config_setup_initialize_complete.png)

Primeiro, configure a instalação do armazenamento de identidades, das configurações de gateway e da pasta de trabalho de modelo. Em seguida, aplique as alterações, verifique a conexão LDAP (opcionalmente) e inicialize o Tableau Server

### Definir as configurações do armazenamento de identidades

É obrigatório definir as configurações do armazenamento de identidades do computador com o Tableau Server.

**Importante**: após configurar e aplicar as definições do armazenamento de identidades, ele não poderá ser alterado.

Use o modelo json em [Entidade identityStore](https://help.tableau.com/current/server/pt-br/entity_identity_store.htm) para criar um arquivo json. Depois de preencher as opções com os valores adequados, transfira o arquivo json com este comando:

`tsm settings import -f path-to-file.json`.

### Definir as configurações do gateway (opcional)

Dependendo dos seus requisitos de rede, pode ser necessário definir as configurações do gateway para o computador do Tableau Server. Por exemplo, se você ativar o SSL ou configurar o acesso ao Tableau Server com um proxy reverso, talvez precise definir as configurações do gateway. Consulte [Entidade gatewaySettings](https://help.tableau.com/current/server/pt-br/entity_gateway.htm) para mais informações.

Use o modelo json em [Entidade gatewaySettings](https://help.tableau.com/current/server/pt-br/entity_gateway.htm) para criar um arquivo json. Depois de preencher as opções com os valores adequados, transfira o arquivo json com este comando:

`tsm settings import -f path-to-json-file.json`.

### Configurar dados de uso do produto (opcional)

Por padrão, o Tableau Server compartilha dados de uso com o Tableau para nos ajudar a entender melhor como você usa nossos produtos. Isso nos permite melhorar sua experiência geral e criar recursos altamente inteligentes que tornam o Tableau ainda mais poderoso.

O Tableau coleta apenas dados comportamentais e de uso, nunca qualquer um dos seus valores de banco de dados confidenciais e seus dados de uso nunca serão compartilhados ou vendidos; a única finalidade é melhorar sua experiência no Tableau.

Se você não desejar compartilhar dados de uso do produto, utilize o modelo de json em [Entidade shareProductUsageDataSettings](https://help.tableau.com/current/server/pt-br/entity_usage.htm) para criar um arquivo json e especifique um valor de `false`. Em seguida, transmita o arquivo json com este comando:

`tsm settings import -f path-to-json-file.json`.

Você também pode alterar essa configuração após a instalação, na guia Manutenção do TSM ou usando a CLI do TSM. Para obter mais informações, consulte [Dados de uso do servidor](https://help.tableau.com/current/server/pt-br/usage_data_server.htm).

### Configurar a instalação da pasta de trabalho de amostra (opcional)

Por padrão, o Tableau Server instalará pastas de trabalho de amostra no site Padrão quando você inicializar o servidor.

Caso não deseje instalar as pastas de trabalho de amostra durante a instalação, execute o comando a seguir:

`tsm configuration set -k install.component.samples -v false`

Publique as amostras depois da instalação com o comando tabcmd [publishsamples](https://help.tableau.com/current/server/pt-br/tabcmd_cmd.htm#publishsamples), se desejar.

### Aplicar alterações pendentes à configuração

Agora que você criou e definiu a configuração inicial, deve aplicá-la. Quando você aplicar as alterações de configuração, o tsm verificará as definições estabelecidas antes de confirmá-las.

Para aplicar as alterações de configuração ao Tableau Server, execute este comando:

`tsm pending-changes apply`

Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server/pt-br/cli_pending-changes.htm#pending-changes-apply).

Quando este comando for concluído, os processos do TSM serão executados e o Tableau Server estará configurado, mas ainda não estará em execução.

### Verificar a configuração LDAP (opcional)

Se o armazenamento de identidades usa o LDAP, é recomendado verificar a conectividade de LDAP antes de prosseguir.

Para isso, execute os seguintes comandos antes de inicializar o servidor:

`tsm user-identity-store verify-user-mappings -v <user name>`

`tsm user-identity-store verify-group-mappings -v <group name>`

Os nomes de usuários e de grupos devem ser nomes válidos que existem no servidor LDAP ao qual você está se conectando. Se a conexão LDAP tiver sido configurada corretamente, os atributos de usuário ou grupo serão retornados para o shell. Se a conexão não estiver definida corretamente, retornará um erro.

### Inicializar o Tableau Server

- Para inicializar o Tableau Server, use a opção `--start-server`:
    
    `tsm initialize --start-server --request-timeout 1800`
    
    Isso economiza tempo, ao deixar o servidor funcionando após a instalação.
- Caso queira reconfigurar o Tableau Server após a inicialização, deixe a opção `--start-server` desativada:
    
    `tsm initialize --request-timeout 1800`
    
    Isso interrompe o servidor após a inicialização.

Inicie o Tableau Server. Se a opção `--start-server` não foi utilizada durante a inicialização e a configuração do Tableau Server já foi concluída, use este comando para iniciar o servidor:

`tsm start --request-timeout 900`

## Próxima etapa

Após concluir a inicialização, crie a conta de usuário do administrador do Tableau Server. Consulte [Adicionar uma conta de administrador](https://help.tableau.com/current/server/pt-br/startup.htm).

## Outros artigos nesta seção