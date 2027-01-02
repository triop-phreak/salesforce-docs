---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4a906d10996da9230a0735475516f2a8acf1717e9de16c5b96aba3138ad7516
title: Diretrizes do arquivo de importação CSV
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/csvguidelines.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/csvguidelines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 986111688acd6bd2750f26a0bc98feabac112c7a40cb0dc838b70fdd82bf746d
description: CSV file format guidelines for bulk importing users into Tableau Cloud and Tableau Cloud Manager, with required columns.
---
[Pular para o conteúdo principal](#main-content)

# Diretrizes do arquivo de importação CSV

Você pode adicionar usuários em massa ao criar um arquivo de valores separados por vírgula (CSV) com informações do usuário e ao importar o arquivo. Você pode incluir atributos no arquivo CSV, como o nível de licença e o acesso de publicação, para serem aplicados aos usuários ao mesmo tempo que são importados.

Este tópico aborda os detalhes do próprio arquivo CSV. Para importar usuários usando o CSV, você pode:

- Usar as páginas de administração do servidor ou do site. Para obter informações, consulte [Importar usuários](https://help.tableau.com/current/server-linux/pt-br/users_import.htm).
- Usar o utilitário `tabcmd`. Para obter mais informações, consulte [createsiteusers filename.csv](https://help.tableau.com/current/server-linux/pt-br/tabcmd_cmd.htm#idd1b7729f-dd20-475a-96f6-17fcd2577894).

É possível importar usuários no nível de site ou servidor. Se você importar usuários para o servidor (não para um site específico), eles não serão atribuídos a um site e serão importados como Unlicenseds.

**Observação:** salvo indicação em contrário, as diretrizes especificadas neste tópico se aplicam ao Tableau Server configurado com ou sem [pools de identidade](https://help.tableau.com/current/server-linux/pt-br/identity_pools.htm).

## Requisitos de formato do arquivo CSV

O arquivo CSV para importação de usuários tem os seguintes requisitos de formatação:

- Sem cabeçalhos de coluna. Tableau Server pressupõe que cada linha no arquivo representa um usuário.
- O formato UTF-8 com a marca de ordem de byte (BOM) só é compatível ao importar para sites. Se estiver importando para o Tableau Cloud Manager, use o formato UTF-8 e remova qualquer BOM de seus arquivos.
    - As codificações de caracteres, como BIG-5, devem ser convertidas em UTF-8. Isso é possível abrindo o arquivo em um editor de texto e usando o comando Salvar como.
    - Se o caractere `@` estiver presente no campo **nome de usuário** para qualquer coisa que não seja um separador de domínio, ele deverá estar no formato hexadecimal: `\0x40`. Por exemplo, `user@fremont@mycompany.com` deve ser `user\0x40fremont@mycompany.com`.

## Estrutura de coluna necessária no arquivo CSV

O arquivo não deve conter uma linha de cabeçalho. Nem todas as colunas precisam ser preenchidas, mas a estrutura de coluna necessária deve ser preservada, incluindo todos os delimitadores de vírgula esperados.

A estrutura da coluna varia por produto e por ferramenta de importação. Verifique se você está usando a estrutura apropriada para seu ambiente:

- **Tableau Cloud:** nome de usuário, senha, nome de exibição, nível de licença, nível de administrador, recurso de publicação, endereço de e-mail
- **Tableau Cloud with Tableau Cloud Manager (TCM):** URI do locatário ou do site, nome de usuário, senha, nome de exibição, nível de licença, nível de administrador, capacidade de publicação, endereço de e-mail, tipo de autenticação
- **Tableau Server:** nome de usuário, senha, nome de exibição, nível de licença, nível de administrador, recurso de publicação, endereço de e-mail
- **Tableau Server usando pools de identidades:** nome de usuário, senha, nome de exibição, nível de licença, nível de administrador, recurso de publicação, endereço de e-mail, nome do pool de identidades, identificador

Consulte a seção de detalhes da coluna abaixo para obter mais informações sobre os valores possíveis para cada coluna.

> [!WARNING]
> 
> **Importante:** a ordem da coluna é importante. A primeira coluna é tratada como o nome de usuário, a segunda como a senha, a terceira como nome de exibição etc., independentemente do conteúdo das colunas. Mesmo que você opte por omitir os valores de um campo, ainda será necessário incluir o delimitador de vírgula desse campo.

## Detalhes de coluna do Tableau Server

**Observação**: se você não estiver conectado a um site específico e estiver importando usuários no nível de servidor, poderá atribuir apenas as funções no site Administrador do servidor e Unlicensed.

Estrutura de coluna para o arquivo CSV: `username, password, display name, license level, admin level, publishing capability, email address`

### Detalhes da coluna 

**Username:** _obrigatório_. O nome do usuário.

- Se o servidor estiver configurado para usar o Active Directory, este valor deve corresponder a um usuário definido no Active Directory. Se o nome de usuário não for exclusivo nos domínios, inclua o domínio como parte do nome de usuário (por exemplo, `example\Adam` ou `adam@example`).
- Se for adicionar usuários a um [pool de identidade](https://help.tableau.com/current/server-linux/pt-br/identity_pools.htm), certifique-se do seguinte:

- Se adicionar um usuário a um pool de identidades que usa o AD como seu armazenamento de identidades, certifique-se de usar o valor AD sAMAccountName para o nome do usuário.
- Se adicionar um usuário a um pool de identidade que usa LDAP como seu armazenamento de identidade, certifique-se de usar o valor de nome de usuário do LDAP para nome de usuário.

**Password** senha para o usuário. A necessidade dessa coluna depende da configuração do servidor:

- Autenticação local: _obrigatória_. A aplicação do campo de senha obrigatório foi iniciada no Tableau Server 2024.2. Para obter mais informações, consulte o artigo de conhecimento [Ocorre “errorCode=134” inesperado ao tentar adicionar usuários por meio de tabcmd no Tableau Server 2024.2](https://help.salesforce.com/s/articleView?id=002277940&type=1).
- Active Directory: _ignorado_. Como prática recomendada, deixe esta coluna em branco.

**Display name**: o nome de exibição faz parte da informação usada para identificar um usuário no servidor. A utilização dessa coluna depende da configuração do servidor:

- Autenticação local: se o nome de exibição do usuário já estiver em uso, o Tableau Server atualizará as informações existentes do usuário com as configurações no arquivo CSV.
- Active Directory: _ignorado_. Como prática recomendada, deixe esta coluna em branco.

**License level:** pode ser **Creator (Criador)**, **Explorer (Explorador)**, **Viewer (Visualizador)** ou **Unlicensed**.

- Se o nível de licença for Creator, o recurso de publicação deverá ser Yes/True/1
- Se você tiver uma instalação de servidor baseada em usuário e a adição de usuários exceder o número de usuários permitido pela sua licença, os usuários serão adicionados como não licenciados.
- Se você usar `tabcmd` e especificar a licença, mas a importação de usuários exceder os seus limites de licença, os usuários serão importados como não licenciados.

**Administrator level**: pode ser **System**, **Site** ou **None** e determina se o usuário será importado como um administrador.

- System = administrador do servidor, Site = administrador do site e None = não é administrador.
- Se não estiver conectado a um site específico e estiver importando usuários no nível de servidor, poderá atribuir apenas o Administrador do servidor e Unlicensed.
- Se você usar a interface do usuário da Web para importar usuários, poderá definir a função no site de administrador como System apenas se importar o arquivo no nível de servidor (todos os sites). Se você estiver conectado a um site específico e a coluna de administrador para um usuário no arquivo CSV estiver definida como System, o Tableau Server importará tal usuário como administrador de site.

**Publishing capability:** pode ser **Yes/True/1** ou **No/False/0**. Se você usar a interface do usuário da Web, o recurso de publicação será usado somente se a importação for realizada enquanto você estiver conectado a um determinado site.

- Se o nível de licença for Creator, o recurso de publicação deverá ser Yes/True/1
- Se o nível de licença for Explorer, o valor do recurso de publicação será o que distingue a função no site entre Explorer (pode publicar) e Explorer
- Se o nível de licença for Viewer ou Unlicensed, o usuário não poderá publicar, independentemente do valor desta coluna

**Email address**: o endereço de e-mail faz parte da informação usada para identificar um usuário no servidor. Se o endereço de e-mail já estiver sendo usado, o Tableau Server atualiza as informações existentes do usuário com as configurações no arquivo CSV.

As colunas deixadas em branco ainda devem ser delimitadas com vírgulas para preservar a estrutura da coluna.

### Pools de identidade

Se você adicionar usuários a um pool de identidades, as seguintes colunas serão necessárias além das colunas padrão:

Estrutura de coluna para o arquivo CSV: `username, password, display name, license level, admin level, publishing capability, email address, identity pool name, identifier`

Detalhes adicionais da coluna:

**Nome do pool de identidade:** o nome do pool de identidades ao qual você deseja adicionar o usuário. Se você estiver adicionando usuários a um pool de identidades e não especificar o nome desse pool, os usuários serão adicionados ao grupo inicial (TSM configurado), que é o conjunto de usuários que foram provisionados no TSM durante a instalação do Tableau Server.

**Identificador:** o identificador do usuário que você deseja adicionar. Os identificadores são usados apenas para fins de correspondência de identidade. Para obter mais informações, veja [Nomes de usuário e identificadores no Tableau](https://help.tableau.com/current/server-linux/pt-br/identity_pools.htm#usernames_identifiers).

- Autenticação local: _opcional_
- Active Directory ou LDAP: _obrigatório_

#### Adicionar usuários em massa com pools de identidades

Você pode usar o processo de importação de CSV para:

- Adicionar usuários em massa a grupos de identidades adicionais. **Observação:** você não pode usar o processo de importação de CSV para substituir o grupo de identidades ao qual um usuário já pertence por outro grupo de identidades. Se você adicionar um usuário existente com um valor de grupo de identidades diferente, ele será adicionado a esse grupo de identidades adicional.
- Adicione identificadores em massa para usuários que ainda não os possuem. **Observação:** se você adicionar um identificador diferente para um usuário no mesmo pool, ele não substituirá o identificador existente desse usuário. Em vez disso, um novo registro identificador será criado para esse usuário.

### Exemplo de importação de CSV para o Tableau Server

> [!TIP]
> 
> **Dica**: lembre-se de que a estrutura é: `username, password, display name, license level, admin level, publishing capability, email address`.

O exemplo a seguir mostra um arquivo CSV que contém as informações de vários usuários.

henryw,henrypassword,Henry Wilson,Creator,None,yes,henryw@example.com  
freds,fredpassword,Fred Suzuki,Viewer,None,no,freds@example.com  
alanw,alanpassword,Alan Wang,Explorer,Site,yes,alanw@example.com  
michellek,michellepassword,Michelle Kim,Creator,System,yes,michellek@example.com

- Se você importar este arquivo enquanto gerencia um site, quatro usuários são adicionados a esse site. A configuração `Administrator` para o usuário Michelle é`System`. No entanto, como você está importando os usuários para um site, o Tableau Server fornece a Michelle a função no site Creator (Administrador de site). Três usuários têm permissão para publicar.
- Se você importar este arquivo enquanto gerencia o servidor, quatro usuários são adicionados ao servidor, mas não a qualquer site. Apenas um usuário é importado como administrador de servidor, os outros são definidos como Unlicensed.

#### Exemplos de pools de identidades.

> [!TIP]
> 
> **Dica**: lembre-se de que a estrutura é: `username, password, display name, license level, admin level, publishing capability, email address, identity pool name, identifier`.

O exemplo a seguir mostra um arquivo CSV que contém informações de dois usuários adicionados a um pool de identidades.

henryw,henrypassword,Henry Wilson,Viewer,None,yes,hwilson@myco.com,General Contractors,hwilson  
freds,fredpassword,Fred Suzuki,Creator,None,no,fsuzuki@myco.com,General Contractors,fsuzuki

O exemplo a seguir mostra um arquivo CSV que contém informações de dois usuários adicionados a um pool de outras identidades opcional.

henryw,henrypassword,Henry Wilson,Viewer,None,yes,hwilson@myco.com,General Contractors 2,hwilson  
freds,fredpassword,Fred Suzuki,Creator,None,no,fsuzuki@myco.com,General Contractors 2,fsuzuki

O exemplo a seguir mostra um arquivo CSV que contém informações de dois usuários sem identificadores existentes.

janes,janepassword,Jane Smith,Viewer,None,yes,jsmith@myco.com,General Contractors,jwang  
laurar,laurapassword,Laura Rodriguez,Creator,None,no,lrodriguez@myco.com,General Contractors,jrodriguez

### Melhorar o desempenho de grandes arquivos CSV passados pelo tabcmd

**Observação:** essas configurações se aplicam ao Tableau Server versão 2022.1 e anteriores. O serviço de pesquisa e indexação afetado está obsoleto desde versão 2022.3 e descontinuado (removido completamente) em 2023.3.

Um administrador do servidor pode ativar as configurações do servidor que ajudam a melhorar o desempenho para a importação de arquivos CSV grandes por meio de comandos tabcmd. Para isso, é possível usar o comando `tsm configuration set` com as seguintes opções:

- `vizportal.csv_user_mgmt.index_site_users`
- `vizportal.csv_user_mgmt.bulk_index_users`
- `searchserver.index.bulk_query_user_groups`

Em suma, essas opções constroem um índice de usuários após o processamento do arquivo CSV, em vez de um a um ao longo do processo de adição no banco de dados do servidor. Isso reduz o número de chamadas para o banco de dados e a memória necessária para processar o arquivo. Essas opções `tsm configuration set` se aplicam aos comandos `tabcmd createsiteusers`, `deletesiteusers`, `addusers` e `removeusers`.

Para obter as descrições dessas configurações, consulte [Opções do tsm configuration set](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm).

## Configurações de CSV e funções no site

As configurações de nível de licença, administrador e publicação de um usuário determinam como a função no site do usuário é definida durante o processo de importação. A seguir, é mostrado como as funções no site devem ser capturadas no CSV.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 30%;"><col style="width: 20%;"><col></colgroup><tbody><tr><td style="font-weight: bold;">Função no site</td><td style="font-weight: bold;">License level</td><td style="font-weight: bold;">Administrator level</td><td style="font-weight: bold;">Publishing capability</td></tr><tr><td><p><b>Administrador de servidor </b></p><p><i>Essa função será válida somente se você estiver importando usuários durante o gerenciamento do servidor (ou seja, sem estar conectado a um site específico). </i></p></td><td>Qualquer um, mas a função no site Administrador do servidor sempre usa uma licença Creator se houver uma disponível. Se nenhuma licença de Creator estiver disponível, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/unlicensed.htm" class="xref">Solucionar problemas de licenciamento</a> para saber sobre como o Tableau Server lida com isso.</td><td>System</td><td>True</td></tr><tr><td><p><b>Creator (Administrador de site)</b> ou <b>Explorer (Administrador de site)</b></p><p><i>Essas funções serão válidas somente se você estiver importando usuários quando estiver conectado a um site específico.</i></p></td><td>Creator ou Explorer</td><td>Site</td><td>True</td></tr><tr><td><b>Creator</b></td><td>Creator</td><td>None</td><td>True</td></tr><tr><td><b>Explorer (pode publicar)</b></td><td>Explorer</td><td>None</td><td>True</td></tr><tr><td><b>Explorer</b></td><td>Explorer</td><td>None</td><td>False</td></tr><tr><td><b>Viewer</b></td><td>Viewer</td><td>None</td><td>False</td></tr><tr><td><b>Unlicensed</b></td><td>Unlicensed</td><td>None</td><td>False</td></tr></tbody></table>