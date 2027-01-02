---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4348b4c7cdb3be36bedbdf86e7d1694d2818a921ce4810dccf6e87c752998e1
title: Opções de script de inicialização do RMT Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-install-init-server-opts.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-install-init-server-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4bfb16394d9acf88003c4a3cd7ba0faf32bf0a4d7c329c744596eb08dca7f44
description: Reference for RMT Server initialization script options.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Opções de script de inicialização do RMT Server

Depois de instalar o RMT Server, você precisa inicializar o servidor. Por padrão, o único sinalizador obrigatório que você deve incluir ao executar o script de inicialização é `--accepteula`. Outras opções oferecem flexibilidade para personalizar a instalação com base em seu ambiente e nos requisitos de segurança de sua empresa.

\--accepteula

Obrigatório.

Indica que você leu e aceitou os termos do Contrato de Licença de Usuário Final (EULA).

\-a <username>

Opcional.

Adicione o nome de usuário fornecido aos grupos apropriados, em vez do usuário executando o script de inicialização. Isso dá ao usuário acesso aos recursos pertencentes aos grupos. Isso não é o mesmo que a conta de usuário Run As.

Padrão: o usuário executando o script de inicialização

\-f

Opcional.

Ignorar mensagens de aviso ou verificação de versão de distribuição.

\-h | -?

Opcional.

Exibe o texto de ajuda do script.

\-q

Opcional.

Silencioso, suprime a saída, exceto para erros e avisos.

\--debug

Opcional.

Imprima cada comando conforme ele é executado para fins de depuração. Produz saída extensa.

\--default-group=<value>

**Versão:** adicionado na versão 2023.1.0

Opcional.

Nome do grupo que permite autorização para acessar o Tableau RMT Agent. Se especificado então `--unprivileged-user` também deve ser especificado.

\---desabilitar-criação-de-conta

**Versão:** adicionado na versão 2023.1.0

Opcional.

Contas/grupos inexistentes não serão criados. Se especificado, você também deve especificar o parâmetro `--unprivileged-user` e uma combinação de `--default-group` e/ou outros parâmetros `--rmt-<...>-group`. A ID do usuário e os grupos aos quais esses parâmetros se referem já devem existir.

\--enable-fips

**Versão:** adicionado na versão 2025.3.0 Somente RHEL 8 Linux. Para obter mais informações, consulte [Conformidade com FIPS no Resource Monitoring Tool do Tableau](https://help.tableau.com/current/server-linux/pt-br/rmt-fips-compliance.htm).

Opcional.

Ative o modo FIPS no RMT ao instalar em computadores com RHEL 8.

\--rmt-authorized-group=<value>

**Versão:** adicionado na versão 2023.1.0

Opcional.

Nome do grupo que tem o diretório de instalação base de instalação e a pasta `install_dir/prerequisites`. Se especificado então `--unprivileged-user` também deve ser especificado.

Padrão: valor "`rmtmasterapp`" ou `--default-group`

\--rmt-config-group=<value>

**Versão:** adicionado na versão 2023.1.0

Opcional.

Nome do grupo que tem o diretório `install_dir/master/config`. Se especificado então `--unprivileged-user` também deve ser especificado.

Padrão: valor "`rmtmasterconfig`" ou `--default-group`

\--rmt-logs-group=<value>

**Versão:** adicionado na versão 2023.1.0

Opcional.

Nome do grupo que tem o diretório `install_dir/master/logs`. Se especificado então `--unprivileged-user` também deve ser especificado.

Padrão: valor "`rmtmasterlogs`" ou `--default-group`

\--rmt-openssl-group=<value>

**Versão:** adicionado na versão 2023.1.0

Opcional.

Nome do grupo que tem o diretório `install_dir/prerequisites/openssl`.

Padrão: valor "`rmtopenssl`" ou `--default-group`

\--rmt-postgres-app-group=<value>

**Versão:** adicionado na versão 2023.1.0

Opcional.

Nome do grupo que tem o diretório `install_dir/prerequisites/postgresql13`.

Padrão: valor "`rmtpostgresapp`" ou `--default-group`

\--rmt-postgres-data-group=<value>

**Versão:** adicionado na versão 2023.1.0

Opcional.

Nome do grupo que tem o diretório install\_dir/master/logs. Se especificado então `--unprivileged-user` também deve ser especificado.

Padrão: valor "`rmtmasterlogs`" ou `--default-group`

\--rmt-rabbitmq-app-group=<value>

**Versão:** adicionado na versão 2023.1.0

Opcional.

Nome do grupo que tem o diretório `install_dir/prerequisites/rabbitmq`.

Padrão: valor "`rmtrabbitmqapp`" ou `--default-group`

\--rmt-rabbitmq-data-group=<value>

**Versão:** adicionado na versão 2023.1.0

Opcional.

Nome do grupo que tem o diretório `install_dir/data/rabbitmq`.

Padrão: valor "`rmtrabbitmqdata`" ou `--default-group`

\--unprivileged-user=<value>

**Versão:** adicionado na versão 2023.1.0

Opcional.

Nome da conta de usuário sem privilégios para executar o Tableau RMT Master. Você não pode alterar a conta após inicializar o RMT.

Padrão: "`tabrmt-master`"