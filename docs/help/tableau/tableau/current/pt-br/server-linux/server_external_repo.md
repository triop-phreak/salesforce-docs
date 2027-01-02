---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8eea8e3d51f87591330855935a11c037bf6ec2996db6e3f391c4ffc4393b1d1e
title: Repositório externo do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_external_repo.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_external_repo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a522a72d833cd598949b2cf796e8331fc00a72b156914f80657e5d9f6bfc3b48
description: Overview of the Tableau Server External Repository on a PostgreSQL database.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Repositório externo do Tableau Server

O repositório do Tableau Server é um banco de dados do PostgreSQL que armazena os dados sobre todas as interações do usuário, atualizações de extração e muito mais.

O repositório pode ser instalado localmente nos mesmos nós do Tableau Server ou instalado externamente:

- **Repositório local:** o Banco de dados PostgreSQL é instalado e implantado localmente, o que significa que é instalado juntamente com o Tableau Server.
- **Repositório externo:** o Banco de dados PostgreSQL é implantado externamente. O repositório externo pode ser instalado no Amazon RDS, Banco de dados do Azure, Google Cloud ou como uma instalação autônoma.

Para obter mais informações sobre o Repositório do Tableau Server em geral, consulte:

- [Sobre o dicionário de dados do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/data_dictionary.htm)
- [Coletar dados com o repositório do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/perf_collect_server_repo.htm)

Os hosts aceitos para o repositório externo são:

- Amazon RDS - A partir da versão 2019.3
- Banco de dados do Azure - A partir da versão 2020.4
- Instância PostgreSQL autônoma - A partir da versão 2021.2
- Instância do Google Cloud SQL para PostgreSQL - A partir da versão 2021.4

Este tópico é uma visão geral do repositório externo do Tableau Server.

## Considerações sobre repositório externo

O Amazon RDS e o Banco de dados do Azure oferecem melhor escalabilidade, confiabilidade, alta disponibilidade e segurança integrada para PostgreSQL. Ao se integrar mais com essas ofertas em nuvem, você poderá aproveitar esses benefícios adicionais.

Se você estiver configurando uma instância autônoma do PostgreSQL, deverá configurar e gerenciar a alta disponibilidade e escalonamento conforme necessário.

**Importante:** não modifique diretamente o repositório. Isso pode interromper o Tableau Server. Qualquer modificação do repositório feita pelo cliente tornará sua instalação incompatível com o Tableau.

### Cloud Platform

Ao usar uma plataforma de nuvem para hospedar seu repositório externo, você tem a opção de executar instâncias do PostgreSQL na infraestrutura hospedada e gerenciá-las ou escolher a opção de serviço totalmente gerenciado.

- **Autogerenciado:** configuração e gerenciamento de instâncias do PostgreSQL na infraestrutura hospedada por conta própria. Por exemplo, se você estiver usando AWS como sua plataforma de nuvem, poderá usar instâncias EC2 para executar, gerenciar e manter instâncias PostgreSQL.
- **Totalmente gerenciado:** selecione um serviço totalmente gerenciado. Por exemplo, se você estiver usando AWS como sua plataforma de nuvem, poderá usar a opção RDS para hospedar seu repositório externo.

Uma das principais considerações ao fazer uma escolha entre autogerenciado e totalmente gerenciado é que em uma opção autogerenciada você tem mais controle, mas com isso vem a responsabilidade de manter as VMs e muitas tarefas administrativas de banco de dados. Uma opção totalmente gerenciada oferece facilidade de instalação, gerenciamento de configuração e manutenção.

Aqui está uma lista mais abrangente de itens a serem considerados ao escolher entre os dois:

- Requisitos de configuração e manutenção.
- Alta disponibilidade e opções de recuperação de desastres
- Recursos de desempenho, escalabilidade e monitoramento
- Manutenção de segurança
- Custos operacionais, custos de serviço, custos de pessoal.

Aqui está um exemplo de como as duas opções podem ser comparadas para o Azure no site da Microsoft: [Escolha a opção de servidor PostgreSQL certa no Azure](https://docs.microsoft.com/en-us/azure/postgresql/overview-postgres-choose-server-options),

## Requisitos

- Seu Tableau Server deve utilizar as seguintes versões:
    
    - 2019.3 ou posterior, para usar com AWS
    - 2020.4 ou posterior, para usar com o Azure.
        
        Para obter a versão correta do PostgreSQL a ser usada, consulte [Banco de dados do Azure para servidor flexível PostgreSQL.](https://azure.microsoft.com/en-us/updates/azure-database-for-postgresql-flexible-server-now-in-preview/)
    - 2021.2 ou posterior para uso com a instância PostgreSQL autônoma. (Pode ser usado para instalações locais, VM do Azure ou AWS EC2).
    - 2021.4 ou posterior para usar com o Google Cloud para a instância PostgreSQL ou um PostgreSQL autônomo no Google Cloud VM.
- O Tableau Server deve ter as chaves Advanced Management ativadas.
- Dependendo de onde você está planejando hospedar o Repositório Externo, precisará se familiarizar com um dos seguintes:
    
    - Configuração e gerenciamento do banco de dados Amazon RDS.
    - Configuração e gerenciamento do Banco de Dados do Azure.
    - Configuração e gerenciamento do banco de dados PostgreSQL como uma instalação autônoma.
    - Configuração e gerenciamento de instância do Google Cloud PostgreSQL

## Versão

Você deve estar executando a versão correta do PostgreSQL para o Repositório do Tableau Server autônomo. A tabela a seguir mostra a compatibilidade da versão do Tableau Server.

**Observação:** a versão de compatibilidade máxima para qualquer versão do Tableau Server é a versão principal mínima ou qualquer atualização secundária dela.Por exemplo, se a versão mínima compatível do PostgreSQL for 17.7, a versão máxima compatível será 17.x, onde <x> é igual ou superior a 7.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Versões do Tableau Server</th><th>Versões mínimas compatíveis com PostgreSQL</th></tr><tr><td><p>2022.3.0 - 2022.3.7</p><p>2023.1.0 - 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 - 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 - 2024.2.13<p>2025.1.0 - 2025.1.6</p></td><td>15,10</td></tr><tr><td>2024.2.14 - 2024.2.16<p>2025.1.7 - 2025.1.9</p></td><td>15,13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15,14</td></tr><tr><td>2025.3.6</td><td>15,16</td></tr><tr><td><p>2026.2.x - 2026.3.x</p></td><td>17,7</td></tr></tbody></table>

## Topologia

**O diagrama abaixo é uma versão resumida da topologia do Tableau Server com Repositório externo.**

![Um diagrama que mostra a arquitetura de uma implantação do Tableau Server.](/tableau/current/pt-br/server-linux/pt-br/Img/tableau-server-external-repository-topology-summary.png)

**O diagrama abaixo é uma versão detalhada da topologia do Tableau Server com Repositório externo e mostra todos os processos instalados em cada nó.**

![Um diagrama que mostra a arquitetura de uma implantação do Tableau Server.](/tableau/current/pt-br/server-linux/pt-br/Img/tableau-server-external-repository-topology-detailed.png)

## Gerenciamento do repositório externo

### Gerenciamento de licenças

Para habilitar esse recurso, você deve primeiro ativar Advanced Management no Tableau Server. Para obter mais informações, consulte [Sobre o Tableau Advanced Management no Tableau Server](https://help.tableau.com/current/server-linux/pt-br/itm_intro.htm). Se você não tiver Advanced Management ativado ou se a licença expirou, você verá o seguinte comportamento:

- Se tentar configurar o Tableau Server para usar o repositório externo durante a instalação, você verá uma mensagem de erro, mas poderá continuar a instalação e o repositório do Tableau Server será instalado localmente. Para instalações de servidor único, o repositório é instalado na mesma máquina do Tableau Server. Para instalações de vários nós, o repositório é instalado em um dos nós do cluster do Tableau Server.
- Se você já estiver usando um Repositório do Tableau Server externo na instalação do Tableau Server e a licença do Advanced Management expirar, o servidor falhará ao reiniciar. Se você não tiver mais recursos do Advanced Management, mas tiver uma licença válida do Tableau Server, ainda poderá criar um backup. Você também pode migrar o repositório externo para repositório local, o que não requer Advanced Management para que o servidor funcione novamente. Para obter mais informações sobre como migrar do repositório externo para o repositório local, consulte [Reconfigurar o repositório do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_reconfigure.htm).

### Cenários de migração compatíveis

- Transferência do repositório do local para externo.
- Transferência do repositório de externo para o local

### Backup e restauração

Se você tiver apenas o Repositório externo configurado:

O processo de backup e restauração continua o mesmo para repositório local e externo e conforme descrito no tópico de dados [Fazer backup dos dados do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/db_backup.htm).

- Os comandos de backup e restauração funcionam da mesma maneira para repositório local e externo. O backup no caso em que o Tableau Server usa o repositório externo exige mais espaço em disco para backup, portanto, você deve se lembrar disso ao configurar o espaço em disco.
- O padrão e outros locais compatíveis para armazenar o arquivo de backup são os mesmos, se o repositório for local ou externo.

As exceções a seguir se aplicam aos Tableau Servers que utilizam repositório externo:

- Todas as contas de usuário personalizadas criadas no Repositório do Tableau Server externo serão incluídas na restauração, mas as senhas das contas de usuário personalizadas não. As senhas deverão ser reconfiguradas após a conclusão da restauração. As contas de usuário personalizadas são contas de usuário do banco de dados PostgreSQL, utilizadas pelo SQL ou outro software cliente do banco de dados, para conectar-se ao banco de dados PostgreSQL.
    
    **Nota:** estas contas personalizadas serão desativadas como medida de segurança, mas isso pode ser reconfigurado.
- A configuração e a topologia não devem ser incluídas no backup. Para obter mais informações sobre como exportar a configuração e as definições de topologia, consulte [Executar um backup e uma restauração completos do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/backup_restore.htm).

**Se você tiver o Repositório externo e o Armazenamento de arquivos externos configurados:**

Você tem algumas opções se tiver o Repositório externo e o Armazenamento de arquivos externos configurados para o Tableau Server. Essas opções permitem que você aproveite os recursos de backup instantâneo das plataformas de nuvem utilizadas para hospedar o Repositório externo e o Armazenamento de arquivos. Para obter mais informações e instruções em etapas detalhadas, consulte [Backup e restauração com o Armazenamento de arquivos externo](https://help.tableau.com/current/server-linux/pt-br/server_external_filestore_storage_backup_restore.htm).

### Conexões SSL

Você tem a opção de exigir ou não conexões TLS/SSL do Tableau Server para o Repositório externo.

Se você não precisar usar conexões criptografadas, deverá configurar o Repositório Externo para permitir conexões não criptografadas e usar a opção -`-no-ssl` ao configurar o Repositório Externo para o Tableau Server. Para obter mais informações, consulte [tsm topology external-services repository enable](https://help.tableau.com/current/server-linux/pt-br/cli_topology_tsm.htm#TSMExternalRepoEnable).

Se desejar ativar ou desativar o SSL posteriormente, após a instalação, use [tsm security repository-ssl enable](https://help.tableau.com/current/server-linux/pt-br/cli_security_tsm.htm#postres-ssl-enable) ou [tsm security repository-ssl disable](https://help.tableau.com/current/server-linux/pt-br/cli_security_tsm.htm#sm%20security%20repository-ssl%20disable) . Esta opção está disponível a partir de 2021.4.

#### Atualizar o Certificado SSL

Se, como parte de um vencimento planejado do certificado SSL da instância RDS, Banco de dados do Azure, a instância Google Cloud PostgreSQL ou instância autônoma do PostgeSQL, você precisa atualizar sua instância RDS com o novo arquivo de certificado, também precisa atualizar as configurações do Tableau Server para usar o novo arquivo de certificado. Você pode fazer isso ao baixar o arquivo mais recente e executar o comando _tsm topology external-services repository replace-host_ e fornecer o novo arquivo de certificado.

## Considerações de alta disponibilidade

O Tableau Server não gerencia ou configura a alta disponibilidade para o repositório externo.

- **AWS:** o Amazon RDS oferece recursos que podem ser usados para fornecer alta disponibilidade e gerenciar o failover. Para obter mais informações, consulte [Alta disponibilidade do Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html).
- **Azure:** o Azure oferece recursos que podem ser usados para fornecer alta disponibilidade gerenciar failover. Para obter mais informações, consulte [Alta disponibilidade do Banco de dados do Azure](https://docs.microsoft.com/pt-br/azure/postgresql/concepts-hyperscale-high-availability).
- **Google Cloud:** o Google Cloud oferece recursos que podem ser usados para fornecer alta disponibilidade e gerenciar o failover. Para obter mais informações, consulte [Alta disponibilidade do Google Cloud](https://cloud.google.com/sql/docs/postgres/high-availability).
- **Instância autônoma do PostgreSQL:** o PostgreSQL oferece vários recursos que podem ser usados para fornecer alta disponibilidade e gerenciar o failover. Para obter mais informações, consulte [Alta disponibilidade do PostgreSQL](https://www.postgresql.org/docs/current/high-availability.html).

## Considerações de atualização

Isso só se aplica se você estiver usando a configuração do Repositório externo com o Tableau Server.

Se você estiver usando um Repositório externo, pode ser necessário executar etapas adicionais ao atualizar:

- **Nenhuma alteração de versão** — Se não houver alteração de versão no PostgreSQL, não serão necessárias ações especiais.
- **Alteração de versão secundária** — Se houver uma alteração de versão secundária no PostgreSQL, você precisará atualizar seu repositório externo antes de atualizar o Tableau Server. Na maioria dos casos, existem métodos no local para fazer isso. O método que você usa depende da localização do seu repositório e está além do escopo desta documentação.
- **Alteração de versão principal** — Se houver uma alteração de versão principal no PostgreSQL, você precisará seguir as etapas descritas em [Fazer upgrade do Tableau Server com repositório externo para uma nova versão principal do PostgreSQL](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_upgrade_postgres.htm).
    
    As etapas incluem:
    
    1. Crie uma nova instância do banco de dados PostgreSQL. Para obter mais informações, consulte:
        - [Criar uma instância de banco de dados PostgreSQL no Serviço de banco de dados relacional (RDS) da AWS](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_RDS.htm)
        - [Criar uma instância PostgreSQL do banco de dados do Azure no Azure](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_Azure.htm)
        - [Criar uma instância Cloud SQL para PostgreSQL no Google Cloud](https://cloud.google.com/sql/docs/postgres/create-instance)
        - [Criar um banco de dados PostgreSQL como uma instalação autônoma](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_standalone.htm)
    2. Crie um arquivo de configuração e baixe o arquivo de certificado SSl para a nova instância que você criou na Etapa 1.
    
    Durante a atualização, você precisará apontar o Tableau Server para a nova instância usando o arquivo de configuração. O processo de atualização migrará o conteúdo do repositório externo atual para a nova instância. Para obter mais detalhes, consulte [Fazer upgrade do Tableau Server com repositório externo para uma nova versão principal do PostgreSQL](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_upgrade_postgres.htm).

## Monitoramento do status do repositório

A página de status do TSM mostrará o serviço externo do Tableau Server como um nó adicional para a instalação do Tableau Server.

![Processos do Tableau Server e seus status.](/tableau/current/pt-br/server-linux/pt-br/Img/server_external_repo_tsm_status.png)

A guia de topologia indica se há serviços externos do Tableau Server configurados:

![Uma página de configuração no Tableau Server com uma lista de serviços externos.](/tableau/current/pt-br/server-linux/pt-br/Img/server_external_repo_topology.png)

## Obtenção de registros

Os registros do Tableau Server não incluirão os do repositório externo. Use as seguintes maneiras para obter os registros específicos para sua instância:

- **AWS:** para obter informações sobre como configurar registros para sua instância do PostgreSQL do Amazon RDS, consulte [Arquivos de registro do banco de dados PostgreSQL](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.Concepts.PostgreSQL.html).
- **Azure:** para obter informações sobre a configuração do registro para o seu banco de dados Azure para instâncias PostgreSQL, consulte [Regisros no banco de dados do Azure para PostgreSQL.](https://docs.microsoft.com/pt-br/azure/postgresql/concepts-server-logs)
- **Google Cloud:** para obter informações sobre como visualizar e consultar os registros da sua instância PostgreSQL, consulte o [registro do Cloud SQL](https://cloud.google.com/sql/docs/postgres/logging).
- **Instância autônoma do PostgreSQL:** paraobter informações sobre como configurar o registro para sua instância autônoma do PostgreSQL, consulte [Relatório de erros e registro](https://www.postgresql.org/docs/12/runtime-config-logging.html).

## Próximas etapas

- Você pode realizar uma das seguintes ações para criar uma instância de banco de dados PostgreSQL:
    
    - [Criar uma instância de banco de dados PostgreSQL no Serviço de banco de dados relacional (RDS) da AWS](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_RDS.htm)
    - [Criar uma instância PostgreSQL do banco de dados do Azure no Azure](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_Azure.htm)
    - [Criar uma instância PostgreSQL no Google Cloud](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_gcp.htm)
    - [Criar um banco de dados PostgreSQL como uma instalação autônoma](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_standalone.htm)
- [Instalar o Tableau Server com o repositório PostgreSQL externo](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_new_install.htm)
- [Reconfigurar o repositório do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_reconfigure.htm)
    
    - Migrar de local para externo
    - Migrar de externo para local

## Outros artigos nesta seção