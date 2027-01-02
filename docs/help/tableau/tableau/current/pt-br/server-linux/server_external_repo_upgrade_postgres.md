---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 082d6a9c328d79125ec7841fce5527d9b114c62e59da618ac6e98647a19f183c
title: Fazer upgrade do Tableau Server com repositório externo para uma nova versão principal do PostgreSQL
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_external_repo_upgrade_postgres.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_external_repo_upgrade_postgres.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7dc65dab5c3c877422458a1f1784d7d8fb1643b41760ea25028f573f7465b3bf
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Fazer upgrade do Tableau Server com repositório externo para uma nova versão principal do PostgreSQL

**Importante:** a partir da versão 2026.3, o Tableau Server instala serviços que exigem a extensão pgvector no banco de dados PostgreSQL (repositório).Isso já está instalado a partir da versão 2026.2 do Tableau Server, mas se estiver usando um repositório externo, talvez seja necessário instalar e configurar a extensão pgvector separadamente.Para obter detalhes, consulte [Sobre o Tableau Server e a extensão pgvector no PostgreSQL](https://help.tableau.com/current/server-linux/pt-br/server_repository_pgvector.htm).

Quando há uma alteração no requisito de versão principal do PostgreSQL para o Tableau Server, existem algumas instruções específicas que você deve seguir para garantir que a atualização do Tableau Server seja bem sucedida. Por exemplo, o Tableau Server 2020.4 exige que o repositório use PostgreSQL versão 12. Esta é uma mudança de versão principal da versão 9.x do PostgreSQL usada nas versões do Tableau Server anteriores à 2020.4. Portanto, se você estiver atualizando de uma versão anterior do Tableau Server para a versão 2020.4 ou posterior, precisará seguir as etapas descritas nas seções a seguir para concluir a atualização.

Este tópico também inclui a compatibilidade do produto entre PostgreSQL e Tableau Server.

## Antes de atualizar

Você não pode fazer uma atualização no local para atualizar a versão do PostgreSQL na sua instância de Banco de dados PostgreSQL existente no Amazon RDS ou no Banco de dados do Azure para Banco de dados PostgreSQL. Em vez disso, você deve criar uma nova instância e apontar o Tableau Server para a nova instância durante a atualização. Use as seguintes informações para criar uma nova instância e prepare-se para a atualização:

1. Crie uma nova instância da instância do Banco de dados PostgeSQL:
    1. [Criar uma instância de banco de dados PostgreSQL no Serviço de banco de dados relacional (RDS) da AWS](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_RDS.htm)
    2. [Criar uma instância PostgreSQL do banco de dados do Azure no Azure](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_Azure.htm).
    3. [Criar uma instância PostgreSQL no Google Cloud](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_gcp.htm)
    4. [Criar um banco de dados PostgreSQL como uma instalação autônoma](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_standalone.htm)
2. As conexões SSL **não** são necessárias, mas recomendadas. Se você deseja configurar conexões SSL para comunicações entre o Tableau Server e o Repositório Externo, faça o seguinte:
    - **Amazon RDS:** consulte [Uso de SSL para criptografar a conexão a uma instância de banco de dados](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL).
    - Banco de dados do Azure: consulte [Configurar a conectividade TLS no banco de dados do Azure para PostgreSQL](https://docs.microsoft.com/pt-br/azure/postgresql/concepts-ssl-connection-security).
    - **Instância do Google Cloud:** consulte [Como configurar certificados SSL/TLS](https://www.google.com/url?q=https://cloud.google.com/sql/docs/postgres/configure-ssl-instance&sa=D&source=docs&ust=1635271250769000&usg=AOvVaw3YRZJ0JQdXSkhNjdOxhuww)
    - **Instância PostgreSQL autônoma:** consulte [Configurar o SMTP](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_configure_standalone.htm#configure-ssl) .
3. Crie um arquivo de configuração para a nova instância criada na etapa 1.
    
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
        
        - **Amazon RDS:** use "trilhas" para o nome de usuário. Esse é o usuário que você especificou ao criar a instância de RDS.
            
            > [!IMPORTANT]
            > 
            > Você deve usar “trilhas” como o masterUsername. Isso é necessário para que o repositório externo funcione corretamente com o Tableau Server.
        - **Instância de banco de dados do Azure, Google Cloud ou PostgreSQL autônoma:** escolha um nome de usuário que atenda aos seus requisitos. Recomendamos usar **postgres** como nome de usuário do Administrador. Se você optar por usar um nome de usuário diferente, certifique-se de que ele não comece com **pg**, ou **azure**. O nome de usuário também não pode ser **rails**, **tblwgadmin,** **tableau**, **readonly** ou **tbladminviews**.
    - **masterPassword:** esta é a mesma senha que você especificou ao criar a instância do banco de dados PostgreSQL.
    - **host:** este é o endpoint da instância de banco de dados PostgreSQL.
    - **port:** a porta do banco de dados que você especificou ao criar a instância de banco de dados PostgreSQL. A porta padrão para PostgreSQL é 5432.

## Upgrades do Tableau Server

**Observação:** se você estiver usando o Repositório externo do Tableau Server, deve atualizar o Tableau Server usando a opção de linha de comando.

A seguir, estão as etapas de alto nível de como especificar os parâmetros do repositório externo ao executar o script de atualização.

Para obter um passo a passo completo do processo de atualização do Tableau Server, consulte [Atualização das versões anteriores](https://help.tableau.com/current/server-linux/pt-br/sug_plan.htm).

1. No Tableau Server, abra um prompt de comando como administrador.
    
    **Observação:** você deve abrir uma nova janela de comando porque o programa Configuração atualiza o caminho para a nova instalação.
2. Navegue até a pasta de scripts da nova instalação.
    
    Como padrão:
    
    `/opt/tableau/tableau_server/packages/scripts.<version_code>/`
3. Execute o script de atualização e especifique o arquivo de configuração e o certificado SSL:
    
    `upgrade-tsm --external-repository-config-file=<json config file> --external-repository-cert-file=<SSL certificate file>`

## Compatibilidade entre produtos

A tabela abaixo lista a versão do PostgreSQL compatível com o Tableau Server. Use esta tabela para determinar a versão do PostgreSQL para instalar o Repositório Externo.

  
**Suporte ao Amazon RDS:** o Repositório externo que usa o Amazon RDS é compatível com as versões 2019.3 e posteriores do Tableau Server.  
**Suporte ao banco de dados do Azure:** o Repositório externo usando a instância do Banco de dados do Azure é compatível com as versões 2020.4 e posteriores do Tableau Server.

**Suporte ao Google Cloud:** o Repositório externo que usa o Google Cloud SQL é compatível com as versões 2021.4 e posteriores do Tableau Server.  
**Suporte à instância autônoma do PostgreSQL:** o repositório externo usando uma instalação autônoma do banco de dados PostgreSQL é compatível com as versões 2021.2 e posteriores do Tableau Server.

Suporte do Google Cloud Platform: o repositório externo usando uma instância PostgreSQL no Google Cloud Platform é compatível com as versões 2021.4 e posteriores do Tableau Server.

**Observação:** a versão de compatibilidade máxima para qualquer versão do Tableau Server é a versão principal mínima ou qualquer atualização secundária dela.Por exemplo, se a versão mínima compatível do PostgreSQL for 17.7, a versão máxima compatível será 17.x, onde <x> é igual ou superior a 7.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Versões do Tableau Server</th><th>Versões mínimas compatíveis com PostgreSQL</th></tr><tr><td><p>2022.3.0 - 2022.3.7</p><p>2023.1.0 - 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 - 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 - 2024.2.13<p>2025.1.0 - 2025.1.6</p></td><td>15,10</td></tr><tr><td>2024.2.14 - 2024.2.16<p>2025.1.7 - 2025.1.9</p></td><td>15,13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15,14</td></tr><tr><td>2025.3.6</td><td>15,16</td></tr><tr><td><p>2026.2.x - 2026.3.x</p></td><td>17,7</td></tr></tbody></table>

Compatibilidade herdada

A tabela abaixo inclui duas colunas:

1. Versão do PostgreSQL enviada com o Tableau Server, que é a versão instalada com Tableau Server para Repositórios locais.
2. Todas as versões de PostgreSQL compatíveis com o Repositório externo.

**Observações:**  
\- Para versões do PostgreSQL, antes da versão 10, os dois primeiros dígitos indicam a versão principal, e a versão secundária é representada pelo último dígito. Por exemplo, na versão 9.4.1, o 9.4 indica a versão principal e o .1 indica a versão secundária.  
\- Para as versões PostgreSQL 10 ou posterior, o primeiro dígito indica a versão principal, e a versão secundária é representada pelo último dígito. Por exemplo, na versão 11.1, 11 é a versão principal e .1 é a versão secundária.  
\- Uma versão do PostgreSQL com uma versão principal igual a, e uma versão menor maior do que, a versão Postgres enviada com o servidor Tableau é sempre aceitável para uso com o repositório externo, juntamente com quaisquer versões mais antigas explicitamente permitidas.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr style="height: 35px;"><td>Versão do Tableau Server</td><td>Versão do PostgreSQL (enviada com o Tableau Server)</td><td>Versões alternativas de PostgreSQL compatíveis com o repositório externo</td></tr><tr><td>2019.3 - 2019.3.3</td><td>9.6.11</td><td><p>9.6.x, em que x é maior que 11</p></td></tr><tr><td>2019.3.4 - 2019.3.10</td><td>9.6.15</td><td>9.6.x, em que x é maior que 15</td></tr><tr><td>2019.3.11 - 2019.3.14</td><td>9.6.17</td><td>9.6.15, ou 9.6.x, em que x maior que 17</td></tr><tr><td>2019.4 - 2019.4.1</td><td>9.6.14</td><td>9.6.x, em que x é maior que 14</td></tr><tr><td>2019.4.2 - 2019.4.6</td><td>9.6.15</td><td>9.6.x, em que x é maior que 15</td></tr><tr><td>2019.4.7 - 2019.4.13</td><td>9.6.17</td><td>9.6.15, ou 9.6.x, em que x é maior que 17</td></tr><tr><td>2020.1 - 2020.1.6</td><td>9.6.15</td><td>9.6.x, em que x é maior que 15</td></tr><tr><td>2020.1.7 - 2020.3.2</td><td>9.6.17</td><td>9.6.15, ou 9.6.x, em que x é maior que 17</td></tr><tr><td>2020.4 - 2021.4</td><td>12.8</td><td><p>12.8 ou 12.x, em que x é maior que 8</p></td></tr><tr><td>2022.1 e posteriores</td><td>13.3</td><td>13.3 ou 13.x, em que x é maior que 3</td></tr></tbody></table>

## Quem pode fazer isso

Os administradores do Tableau Server podem fazer upgrade e configurar o Tableau Server.