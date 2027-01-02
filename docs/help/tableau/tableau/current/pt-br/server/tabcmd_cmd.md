---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d3ce988db1698425ac479170b0bd30bdd024af23bf7b5e130dc48c23eef6e36
title: Comandos tabcmd
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/tabcmd_cmd.md
canonical_url: https://help.tableau.com/current/server/pt-br/tabcmd_cmd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4295d258e92379a08c07f16bb9ee3e299990eed760fce43db0eaa423d8a1c881
description: Reference for tabcmd commands and their options.
---
[Pular para o conteúdo principal](#main-content)

# Comandos tabcmd

**Observação:** O utilitário de linha de comando tabcmd versão 2.0 está disponível em [Tabcmd do Tableau](https://tableau.github.io/tabcmd). Essa nova versão permite executar comandos tabcmd no MacOS e Linux e autenticar usando tokens de acesso pessoal (PATs). A versão 2.0 é baseada em endpoints públicos disponíveis no Tableau Server Client (TSC) baseado em Python. Essa versão mais recente tem suporte limitado ao Tableau Server.

Procurando o Tableau Server no Linux? Consulte [Comandos tabcmd](https://help.tableau.com/current/server-linux/pt-br/tabcmd_cmd.htm "Abre o tópico em uma nova guia do navegador").

Você pode usar os seguintes comandos com a ferramenta de linha de comando tabcmd:

[addusers](#id1999d76f-638e-47d4-86ac-fe8e206ed364) (para um grupo)  
[createextracts](#id5a3316ed-45bb-4da4-b557-1111112d4ac8)  
[creategroup](#idbfa546df-2be7-444f-8bb8-07978b127783)  
[createproject](#id5a3316ed-45bb-4da4-b557-58492b2d4ac8)  
[createsite](#id6f434e96-89d1-4aa2-a935-4c22fa1e2506)  
[createsiteusers](#idd1b7729f-dd20-475a-96f6-17fcd2577894)  
[createusers](#ide42a948a-cd9c-4b73-9ef2-3a58eda2d095)  
[decryptextracts](#decryptextracts_tabcmd)  
[delete _workbook-name_ ou _datasource-name_](#idfdf59712-84ed-4590-9471-541d316917a6)  
[deleteextracts](#id5a3316ed-45bb-4da4-b557-2222222d4ac8)  
[deletegroup](#id0d009916-bee3-4ef0-a6ac-22188c0e7f30)  
[deleteproject](#idfdf59712-84ed-4590-9471-541d316917a6)  
[deletesite](#id54a7f404-5d1b-452e-8273-0ab8396da641)  
[deletesiteusers](#deletesiteusers)  
[deleteusers](#id6a8ef3d6-d17b-4c31-be47-7b09437eeec0)  
[editdomain](#editdomain)  
[editsite](#id06d8e2e0-d7a1-4733-b0df-d1e02f66919b)  
[encryptextracts](#encryptextracts_tabcmd)  
[export](#id7cb8d032-a4ff-43da-9990-15bdfe64bcd0)  
[get _url_](#id7e0a0627-ad89-4135-a1c2-85b1d8472568)  
[initialuser](#initialuser)  
[listdomains](#listdomains)  
[listsites](#idc7467cb6-6cef-49bf-9358-a3e4addd5fa0)  
[logon](#id5fba51c9-5608-4520-8ceb-2caf4846a2be)  
[logout](#id8f512aec-57a4-4ed4-94c4-86e91ea9cc9c)  
[publish](#iddf805b62-18ff-4497-9245-adc6905b2084)  
[publishsamples](#publishsamples)  
[reencryptextracts](#reencryptextracts_tabcmd)  
[refreshextracts](#id4cdb3410-1c41-4dad-b1d2-306542ac9b32)  
[removeusers](#id5cc30cba-44b8-48b0-93d6-5707938d157a)  
[reset\_openid\_sub](#reset_sub)  
[runschedule](#idd9d99c44-c9be-4191-9191-402341775a3d)  
[set](#idfe12acaf-ed64-4f0c-8eb8-b83c9de12382)  
[syncgroup](#ide6a39f29-77ff-44f6-b946-c2b56b31a2f9)  
[upgradethumbnails](#upgradethumbnails)  
[validateidpmetadata](#validateidp)  
[version](#id825f5d18-529c-408a-b876-57693195bbdd)

## addusers _group-name_

Adiciona usuários ao grupo especificado.

**Exemplo**

`tabcmd addusers "Development" --users "users.csv"`

### Opções

`--users`

Adiciona os usuários do arquivo `.csv` conhecido ao grupo especificado. O arquivo deve ser uma lista simples com um nome de usuário por linha. Os nomes de usuário não diferenciam letras maiúsculas de minúsculas. Os usuários já devem ter sido criados no Tableau Server.

Se usar esse comando em arquivos`.csv` grandes no Tableau Server, um administrador de servidor pode habilitar configurações que ajudem a melhorar o desempenho.

Para obter mais informações, consulte [Diretrizes do arquivo de importação CSV](https://help.tableau.com/current/server/pt-br/csvguidelines.htm).

`--[no-]complete`

Quando definida como `complete`, essa opção exige que todas as linhas sejam válidas para que qualquer alteração seja bem-sucedida. Se não especificada, `--complete` será usada.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## createextracts

Cria extrações para uma pasta de trabalho ou fonte de dados publicada.

### Opções

`-d`, `--datasource`

O nome da fonte de dados de destino para a criação de extração.

`--embedded-datasources`

Uma lista de nomes das fontes de dados inseridas separadas por espaço na pasta de trabalho destino. Coloque nomes de fontes de dados entre aspas duplas se contiverem espaços. Disponível somente ao criar extrações para uma pasta de trabalho.

`--encrypt`

Criar extração criptografada.

`--include-all`

Inclua todas as fontes de dados inseridas na pasta de trabalho de destino. Disponível somente ao criar extrações para a pasta de trabalho.

`--parent-project-path`

Caminho do projeto principal que contém o recurso de destino. Deve especificar o nome do projeto com --projeto.

`--project`

O nome do projeto que contém o recurso de destino. Necessário somente se a - pasta de trabalho ou - fonte de dados for especificada. Se não especificado, o projeto padrão 'Default' será usado.

`-u`, `-url`

O nome canônico do recurso conforme ele aparece na URL.

`-w`, `-workbook`

O nome da pasta de trabalho de destino para a criação de extração.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## creategroup _group-name_

Cria um grupo. Use `addusers` (para grupos locais) para adicionar usuários após a criação do grupo. Usar`syncgroup` (para grupos do Active Directory) para criar e sincronizar um grupo do Tableau Server com um grupo do Active Directory.

**Exemplo**

`tabcmd creategroup "Development"`

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## createproject _project-name_

Cria um projeto.

**Exemplo**

`tabcmd createproject -n "Quarterly_Reports" -d "Workbooks showing quarterly sales reports."`

### Opções

`-n`, `--name`

Especifica o nome do projeto que você deseja criar.

`--parent-project-path`

Especifica o nome do projeto principal para o projeto aninhado, como indicado na opção `-n`. Por exemplo, para especificar um projeto denominado "aninhado" que existe em um projeto "Principal", use a seguinte sintaxe: `--parent-project-path "Main" -n "Nested"`.

`-d`, `--description`

Especifica uma descrição para o projeto.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## createsite _site-name_

Cria um site.

**Exemplos**

Crie um site denominado West Coast Sales. Uma ID de site `WestCoastSales` será automaticamente criada, o site não terá limite de cota de armazenamento e os administradores de site poderão adicionar e remover usuários:

`tabcmd createsite "West Coast Sales"`

Crie um site denominado `West Coast Sales` com a ID de site `wsales`:

`tabcmd createsite "West Coast Sales" -r "wsales"`

Impeça que os administradores de site adicionem usuários ao site:

`tabcmd createsite "West Coast Sales" --no-site-mode`

Defina uma cota de armazenamento, em MB:

`tabcmd createsite "West Coast Sales" --storage-quota 100`

### Opções

`-r`, `--url`

Usada em URLs para especificar o site. Diferente do nome do site.

`--user-quota`

Número máximo de usuários que podem ser adicionados ao site.

`--[no-]site-mode`

Permite ou nega a administradores de site a capacidade de adicionar ou remover usuários do site.

`--storage-quota`

Em MB, a quantidade de pastas de trabalho, extrações e fontes de dados que podem ser armazenadas no site.

`--extract-encryption-mode`

O modo de criptografia de extração do site pode ser **imposto**, **habilitado** ou **desabilitado**. Para obter mais informações, consulte [Criptografia de extrações em repouso](https://help.tableau.com/current/server/pt-br/security_ear.htm).

`--run-now-enabled`

Permita ou negue aos usuários a execução manual de atualizações, fluxos ou agendamentos de extração. **true** para permitir que os usuários executem tarefas manualmente ou **false** para impedir que os usuários executem tarefas manualmente. Para obter mais informações, consulte [Configurações do servidor (geral e personalização)](https://help.tableau.com/current/server/pt-br/maintenance_set.htm).

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## createsiteusers _filename.csv_

Adiciona usuários a um site, com base nas informações fornecidas em um arquivo de valores separados por vírgula (CSV). Se o usuário ainda não tiver sido criado no servidor, o comando cria o usuário antes de adicioná-lo ao site.

O arquivo CSV deve conter um ou mais nomes de usuário e também pode incluir (para cada usuário) senha, nome completo, tipo de licença, nível de administrador, publicador (sim/não) e endereço de e-mail. Pra obter informações sobre o formato do arquivo CSV, consulte [Diretrizes do arquivo de importação CSV](https://help.tableau.com/current/server/pt-br/csvguidelines.htm).

Como uma alternativa à inclusão de permissões a nível do administrador ou publicador no arquivo CSV, é possível transmitir informações a nível de acesso ao incluir a opção `--role` e especificar a função no site que deseja atribuir aos usuários listados no arquivo CSV.

Por padrão, os usuários são adicionados ao site no qual você está logado. Para adicionar usuários a um site diferente, inclua a opção global `--site` e especifique esse site. (Você deve ter permissões para criar os usuários no site especificado.)

Se o servidor contiver vários sites, você não pode adicionar administradores do servidor (sistema) por meio do comando `createsiteusers`. Em vez disso, use `createusers`. Se você especificar a função no site `ServerAdministrator` para a opção `--role`, o comando retornará um erro. Se o arquivo CSV incluir `System` como valor para o administrador, o valor é ignorado e o usuário recebe o tipo de licença `Unlicensed`.

Se o servidor contiver somente um site (o site padrão), você pode especificar `system` para o valor do administrador de um usuário, ou até mesmo atribuir a função no site `ServerAdministrator` usando a opção `--role`, se deseja que todos os usuários no arquivo CSV sejam administradores do sistema.

Por padrão, este comando cria usuários usando uma operação síncrona (ele aguarda que todas as operações sejam concluídas antes de continuar). Você pode usar a opção `--no-wait` para especificar uma operação assíncrona.

### Melhorar o desempenho para arquivos CSV grandes

Um administrador de servidor pode usar o comando `tabadmin set` para habilitar configurações que ajudam a melhorar o desempenho de arquivos CSV grandes. Para obter mais informações, consulte [Melhorar o desempenho de grandes arquivos CSV passados pelo tabcmd](https://help.tableau.com/current/server/pt-br/csvguidelines.htm#improve-performance-large-csv) no tópico Diretrizes do arquivo de importação CSV.

### Autenticação local

Se o servidor estiver configurado para usar autenticação local, as informações no arquivo CSV serão usadas para criar usuários.

### Autenticação do Active Directory

Se o servidor estiver configurado para usar a autenticação do Active Directory, as informações do usuário serão importadas do Active Directory e as informações de senha e nome amigável do arquivo CV serão ignoradas. Além disso, se um usuário for especificado no arquivo CSV, mas existir um usuário correspondente no Active Directory, esse usuário não será adicionado ao Tableau Server. Para os usuários do Active Directory, como não é garantido que o nome de usuário seja exclusivo entre os domínios, você deverá incluir o domínio como parte do nome de usuário. É possível especificar como `domain\username` ou `username@domain.com`; contudo, recomendamos usar o formato `domain\username`. Para obter mais informações, consulte [Gerenciamento de usuários em implantações com armazenamentos de identidades externos](https://help.tableau.com/current/server/pt-br/users_manage_ad.htm).

**Exemplo**

`tabcmd createsiteusers "users.csv" --role "Explorer"`

### Opções

`--admin-type`

Obsoleto. Em vez disso, use a opção `--role`.

`--auth-type`

Define o tipo de autenticação (`Local` ou `SAML`) para todos os usuários no arquivo `.csv`. Se não for especificada, o padrão é `Local`.

**Observação:** para usar a autenticação SAML, o site deve ser configurado para SAML específico do site em definições do Tableau Server. Para obter informações, consulte [Configurar SAML para um site específico](https://help.tableau.com/current/server/pt-br/saml_site_specific.htm).

`--[no-]complete`

Obsoleto. Comportamento de erro padrão: se houver mais de 3 erros em um espaço de dez linhas, então o comando falhará.

`--no-publisher`

Obsoleto. Em vez disso, use a opção `--role`.

`--nowait`

Não espere que os trabalhos assíncronos sejam concluídos.

`--publisher`

Obsoleto. Em vez disso, use a opção `--role`.

`--role`

Especifica uma função no site para todos os usuários no arquivo `.csv`. Quando você deseja atribuir funções no site usando a opção --role, crie um arquivo CSV separado para cada função no site.

Os valores válidos são: `ServerAdministrator`, `SiteAdministratorCreator`, `SiteAdministratorExplorer`, `SiteAdministrator`, `Creator`, `ExplorerCanPublish`, `Publisher`, `Explorer`, `Interactor`, `Viewer` e `Unlicensed`.

O padrão é `Unlicensed` para novos usuários e inalterado para usuários existentes. Os usuários são adicionados como não licenciados também no caso de uma instalação de servidor com base em usuário e se o comando `createsiteusers` criar um novo usuário, mas você já tiver atingido o limite de número de licenças para usuários.

**Observação:** em um Tableau Server de vários sites, se você deseja atribuir a função no site `ServerAdministrator` usando a opção `--role`, use o comando [`createusers`](#createusers) em vez do `createsiteusers`.

`--silent-progress`

Não exibe mensagens de progresso para o comando.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## createusers _filename.csv_

Cria usuários no Tableau Server com base em informações fornecidas em um arquivo de valores separados por vírgula (CSV).

O arquivo CSV deve conter um ou mais nomes de usuário e também pode incluir (para cada usuário) senha, nome completo, tipo de licença, nível de administrador, publicador (sim/não) e endereço de e-mail. Pra obter informações sobre o formato do arquivo CSV, consulte [Diretrizes do arquivo de importação CSV](https://help.tableau.com/current/server/pt-br/csvguidelines.htm).

Como uma alternativa à inclusão de permissões a nível do administrador ou publicador no arquivo CSV, é possível transmitir informações a nível de acesso ao incluir a opção `--role` e especificar a função no site que deseja atribuir aos usuários listados no arquivo CSV.

Se o servidor tiver apenas um site (o site padrão), o usuário é criado e adicionado ao site. Se o servidor tiver vários sites, o usuário é criado, mas não será adicionado a nenhum site. Para adicionar usuários a um site, use [`createsiteusers`](#createsiteusers).

No caso de uma instalação de servidor com base em usuário, se o comando criar um novo usuário, mas você já tiver atingido o limite de número de licenças para usuários, esse usuário será adicionado como não licenciado.

### Autenticação local

Se o servidor estiver configurado para usar autenticação local, as informações no arquivo CSV serão usadas para criar usuários.

### Autenticação do Active Directory

Se o servidor estiver configurado para usar a autenticação do Active Directory, as informações do usuário serão importadas do Active Directory e as informações de senha e nome amigável do arquivo CV serão ignoradas. Além disso, se um usuário for especificado no arquivo CSV, mas existir um usuário correspondente no Active Directory, esse usuário não será adicionado ao Tableau Server. Para os usuários do Active Directory, como não é garantido que o nome de usuário seja exclusivo entre os domínios, você deverá incluir o domínio como parte do nome de usuário. É possível especificar como `domain\username` ou `username@domain.com`; contudo, recomendamos usar o formato `domain\username`. Para obter mais informações, consulte [Gerenciamento de usuários em implantações com armazenamentos de identidades externos](https://help.tableau.com/current/server/pt-br/users_manage_ad.htm).

**Exemplo**

`tabcmd createusers "users.csv" --role "ServerAdministrator"`

`tabcmd createusers "users.csv"`

### Opções

`--admin-type`

Obsoleto. Em vez disso, use a opção `--role`.

`--[no-]complete`

Obsoleto. Comportamento de erro padrão: se houver mais de 3 erros em um espaço de dez linhas, então o comando falhará.

`--no-publisher`

Obsoleto. Em vez disso, use a opção `--role`.

`--nowait`

Não espere que os trabalhos assíncronos sejam concluídos.

`--publisher`

Obsoleto. Em vez disso, use a opção `--role`.

`-r`, `--role`

Especifica uma função no site para todos os usuários no arquivo `.csv`. Quando você deseja atribuir funções no site usando a opção --role, crie um arquivo CSV separado para cada função no site.

Os valores válidos são: `ServerAdministrator`, `SiteAdministratorCreator`, `SiteAdministratorExplorer`, `SiteAdministrator`, `Creator`, `ExplorerCanPublish`, `Publisher`, `Explorer`, `Interactor`, `Viewer` e `Unlicensed`.

Em um servidor com vários sites, o comando não atribui o usuário a um site. Portanto, as únicas funções no site que o comando atribuirá com sucesso são `ServerAdministrator` e `Unlicensed`. Ao especificar qualquer outra função no site, o comando atribui a função de `Unlicensed`.

Em um servidor de site único, o usuário é criado e adicionado ao site padrão usando a função que você especificar.

No caso de uma instalação de servidor com base em usuário, se o comando criar um novo usuário, mas você já tiver atingido o limite de número de licenças para usuários, esse usuário será adicionado como não licenciado.

`--silent-progress`

Não exibe mensagens de progresso para o comando.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## decryptextracts

Descriptografa todas as extrações em um site. Se nenhum site for especificado, as extrações no site padrão serão descriptografadas. Para obter mais informações, consulte [Criptografia de extrações em repouso](https://help.tableau.com/current/server/pt-br/security_ear.htm).

Dependendo do número e do tamanho das extrações, essa operação pode consumir recursos significativos do servidor. Considere executar este comando fora do horário comercial normal.

**Exemplo**

`tabcmd decryptextracts "West Coast Sales"`

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## delete _workbook-name_ ou _datasource-name_

Exclui do servidor a pasta de trabalho ou fonte de dados especificada.

Esse comando captura o nome da pasta de trabalho ou fonte de dados como está no servidor, e não o nome do arquivo de quando ele foi publicado.

**Exemplo**

`tabcmd delete "Sales_Analysis"`

### Opções

`-r`, `--project`

O nome do projeto que contém a pasta de trabalho ou a fonte de dados a ser excluída. Caso não esteja especificado, o projeto “Padrão” será adotado.

`--parent-project-path`

Especifica o nome do projeto principal para o projeto aninhado, como indicado na opção `-r`. Por exemplo, para especificar um projeto denominado "aninhado" que existe em um projeto "Principal", use a seguinte sintaxe: `--parent-project-path "Main" -r "Nested"`. Para projetos aninhados em vários níveis: `--parent-project-path "Main\Nested\Nested2 -r "Nested3`.

`--workbook`

O nome da pasta de trabalho que você deseja excluir.

`--datasource`

O nome da fonte de dados que você deseja excluir.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deleteextracts

Exclui extrações para uma pasta de trabalho ou fonte de dados publicada.

### Opções

`-d`, `--datasource`

O nome da fonte de dados de destino para a exclusão de extração.

`--embedded-datasources`

Uma lista de nomes das fontes de dados inseridas separadas por espaço na pasta de trabalho destino. Coloque nomes de fontes de dados entre aspas duplas se contiverem espaços. Disponível somente ao excluir extrações para uma pasta de trabalho.

`--encrypt`

Criar extração criptografada.

`--include-all`

Inclua todas as fontes de dados inseridas na pasta de trabalho de destino.

`--parent-project-path`

Caminho do projeto principal que contém o recurso de destino. Deve especificar o nome do projeto com --projeto.

`--project`

O nome do projeto que contém o recurso de destino. Necessário somente se a - pasta de trabalho ou - fonte de dados for especificada. Se não especificado, o projeto padrão 'Default' será usado.

`-u`, `-url`

O nome canônico do recurso conforme ele aparece na URL.

`-w`, `-workbook`

O nome da pasta de trabalho de destino para a exclusão de extração.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deletegroup _group-name_

Exclui do servidor um grupo especificado.

**Exemplo**

`tabcmd deletegroup "Development"`

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deleteproject _project-name_

Exclui do servidor um projeto especificado.

Ao usar `tabcmd`, só é possível especificar projetos de nível superior na hierarquia de um projeto. Para automatizar tarefas que deseja realizar em um projeto incluso em um projeto principal, use a chamada a [API REST](https://help.tableau.com/current/api/rest_api/en-us/help.htm#REST/rest_api_ref.htm%23API_Reference "Abre a referência da API REST em uma nova guia do navegador") equivalente do Tableau.

**Exemplo**

`tabcmd deleteproject "Designs"`

### Opção

`--parent-project-path`

Especifica o nome do projeto principal para o projeto aninhado, como indicado no comando. Por exemplo, para especificar um projeto denominado "Designs" que existe em um projeto "Principal", use a seguinte sintaxe: `--parent-project-path "Main" "Designs"`.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deletesite _site-name_

Exclui do servidor um site especificado.

**Exemplo**

`tabcmd deletesite "Development"`

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deletesiteusers _filename.csv_

Exclui os usuários do site no qual você estiver conectado. Os usuários que serão removidos são especificados em um arquivo que contém uma lista simples de um nome de usuário por linha. (Nenhuma informação adicional é necessária além do nome do usuário.)

Por padrão, se o servidor tiver apenas um site ou se o usuário pertencer a apenas um site, o usuário também é removido do servidor. Em uma instalação do Tableau Server Enterprise, se o servidor contiver vários sites, os usuários que recebem a função de site de **Administrador de servidor** são removidos do site, mas não do servidor.

Se o usuário possui conteúdo, a função de usuário é alterada para **Não licenciado**, mas ele não será removido do servidor ou site. O conteúdo ainda é propriedade desse usuário. Para remover o usuário completamente, você deve alterar o proprietário do conteúdo e, em seguida, tentar removê-lo novamente.

Se o usuário foi importado do Active Directory, ele é removido do site e, possivelmente, do servidor. No entanto, o usuário não será excluído do Active Directory.

**Exemplo**

`tabcmd deletesiteusers "users.csv"`

### Melhorar o desempenho para arquivos CSV grandes

Um administrador de servidor pode usar o comando `tabadmin set` para habilitar configurações que ajudam a melhorar o desempenho de arquivos CSV grandes. Para obter mais informações, consulte [Melhorar o desempenho de grandes arquivos CSV passados pelo tabcmd](https://help.tableau.com/current/server/pt-br/csvguidelines.htm#improve-performance-large-csv) no tópico Diretrizes do arquivo de importação CSV.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deleteusers _filename.csv_

Exclui os usuários listados no arquivo de valores separados por vírgula (`.csv`) especificado.

O arquivo`.csv` deve conter uma lista simples de um nome de usuário por linha.

**Exemplo**

`tabcmd deleteusers "users.csv"`

### Opções

`--[no-]complete`

Quando definida como `--complete`, essa opção exige que todas as linhas sejam válidas para que qualquer alteração seja bem-sucedida. Se não especificada, `--complete` será usada.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## editdomain

**Observação:** como prática recomendada, você deve fazer backup do Tableau Server antes de editar o domínio. O domínio é salvo no Repositório do Tableau e, se for alterado incorretamente, os administradores podem conseguir fazer logon.

Altera o apelido ou nome de domínio completo de um domínio do Active Directory no servidor. Um “apelido” de domínio é o nome de domínio NetBIOS do Windows.

É possível modificar o apelido para qualquer domínio que o servidor esteja usando. Em geral, você pode modificar o nome de domínio completo de qualquer domínio, exceto daquele que você usou para entrar. No entanto, caso o nome de usuário atualmente usado por você para entrar esteja no domínio atual e no novo domínio, você pode modificar o nome completo do domínio atual.

Para garantir que o Tableau Server possa se conectar a outros domínios do Active Directory, você também deve especificar domínios secundários aos quais o Tableau Server se conecta definindo a opção `wgserver.domain.whitelist` com o TSM. Para obter mais informações sobre domínios secundários e configuração da conexão, consulte [wgserver.domain.whitelist](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm#wgserver-domain).

Consulte [Gerenciamento de usuários em implantações com armazenamentos de identidades externos](https://help.tableau.com/current/server/pt-br/users_manage_ad.htm) para entender como vários domínios, mapeamento de nome de domínio e nomes de usuário interagem com o Tableau Server.

Para visualizar uma lista de domínios, use [listdomains](#listdomains).

**Exemplos**

`tabcmd editdomain --id 2 --nickname "new-nickname"`

`tabcmd editdomain --id 3 --name "new-name"`

### Opções

`--id`

A ID de domínio para alterar. Para obter uma lista de IDs de domínio, use [listdomains](#listdomains).

`--name`

O novo nome para o domínio.

`--nickname`

O novo apelido para o domínio.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## editsite _site-name_

Altera o nome de um site ou o nome de sua pasta Web. Você também pode usar esse comando para permitir ou negar aos administradores de site a capacidade de adicionar e remover usuários ou impedir que os usuários executem determinadas tarefas manualmente. Se os administradores de site tiverem direitos de gerenciamento de usuário, você poderá especificar quantos usuários eles podem adicionar a um site.

**Exemplos**

`tabcmd editsite wc_sales --site-name "West Coast Sales"`

`tabcmd editsite wc_sales --site-id "wsales"`

`tabcmd editsite wsales --status ACTIVE`

`tabcmd editsite wsales --user-quota 50`

### Opções

`--site-name`

O nome do site que é exibido.

`--site-id`

Usada na URL para identificar o site de forma exclusiva.

`--user-quota`

Número máximo de usuários que podem ser membros do site.

`--[no-]site-mode`

Permitir ou impedir que os administradores de site adicionem usuários ao site.

`--status`

Defina como `ACTIVE` para ativar um site ou `SUSPENDED` para suspender um site.

`--storage-quota`

Em MB, a quantidade de pastas de trabalho, extrações e fontes de dados que podem ser armazenadas no site.

`--extract-encryption-mode`

O modo de criptografia de extração do site pode ser **imposto**, **habilitado** ou **desabilitado**. Para obter mais informações, consulte [Criptografia de extrações em repouso](https://help.tableau.com/current/server/pt-br/security_ear.htm). Dependendo do número e do tamanho das extrações, essa operação pode consumir recursos significativos do servidor.

`--run-now-enabled`

Permita ou negue aos usuários a execução manual de atualizações, fluxos ou agendamentos de extração. **true** para permitir que os usuários executem tarefas manualmente ou **false** para impedir que os usuários executem tarefas manualmente. Para obter mais informações, consulte [Configurações do servidor (geral e personalização)](https://help.tableau.com/current/server/pt-br/maintenance_set.htm).

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## encryptextracts

Criptografa todas as extrações em um site. Se nenhum site for especificado, as extrações no site padrão serão criptografadas. Para obter mais informações, consulte [Criptografia de extrações em repouso](https://help.tableau.com/current/server/pt-br/security_ear.htm).

Dependendo do número e do tamanho das extrações, essa operação pode consumir recursos significativos do servidor. Considere executar este comando fora do horário comercial normal.

**Exemplo**

`tabcmd encryptextracts "West Coast Sales"`

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## export

Exporta uma exibição ou pasta de trabalho do Tableau Server e a salva em um arquivo. Esse comando também pode exportar apenas os dados usados para uma exibição. Os dados de visualização são exportados no nível de resumo. Para exportar dados detalhados, você deve usar a interface de usuário do Tableau Server. Para obter detalhes, consulte [Baixar exibições e pastas de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/export.htm).

Observe o seguinte quando for usar esse comando:

- **Permissões**: Para exportar, você deve ter a permissão Exportar imagem. Por padrão, essa permissão é autorizada ou herdada para todas as funções, embora as permissões possam ser definidas por pasta de trabalho ou exibição.
- **Exportando dados**: Para exportar apenas os dados para uma exibição, use a opção `--csv`. Ela exporta os dados de resumo usados em uma exibição para um arquivo .csv.
- **Como especificar a exibição, a pasta de trabalho ou os dados a serem exportados**:
    
    - Use parte da URL para identificar o que será exportado, especialmente a cadeia de caracteres `"workbook/view"` já que ela aparece na URL da pasta de trabalho ou da exibição. Não use o “nome amigável” e exclua a ID de sessão `:iid=_<n>_` do final da URL.
        
        Por exemplo, a exibição de amostra do Tableau _Detalhes do pedido_ na pasta de trabalho _Superstore_ tem uma URL parecida com essa: `<server_name>/#/views/Superstore/OrderDetails?:iid=2`
        
        Para exportar a exibição _Detalhes do pedido_, use a cadeia de caracteres `Superstore/OrderDetails`.
        
        _Não_ use `Superstore/Order Details` ou `Superstore/OrderDetails?:iid=2`.
    - Se o servidor executa vários sites e a exibição ou a pasta de trabalho está em um site que não seja o Padrão, use `-t <site_id>`.
    - Para exportar uma pasta de trabalho, obtenha a cadeia de caracteres da URL ao abrir uma exibição da pasta e a inclua na cadeia que for usar.
        
        No exemplo acima, para exportar a pasta de trabalho _Superstore_, use a cadeia de caracteres `Superstore/OrderDetails`.
    - Para exportar uma pasta de trabalho, ela deve ter sido publicada com a opção Mostrar planilhas como guias selecionada na caixa de diálogo Publicar do Tableau Desktop.
        
        **Observação:** não é possível exportar a pasta de trabalho do Tableau que contém as [exibições administrativas](https://help.tableau.com/current/server/pt-br/adminview.htm).
    - Para filtrar os dados que você baixa, adicione um filtro de parâmetro usando este formato:
        
        ?<filter\_name>=value
        
        ou, se filtrar em um parâmetro e esse parâmetro tiver um nome de exibição que corresponda ao nome de uma medida ou dimensão:
        
        `?Parameters.<filter_name>=value`
- O formato do arquivo salvo: Suas opções de formato dependem do que está sendo exportado. Uma pasta de trabalho somente pode ser exportada como um PDF, usando o argumento `--fullpdf`. É possível exportar uma exibição como um PDF (`--pdf`) ou um PNG (`--png`).
- **O nome e o local do arquivo salvo** (opcional): Se você não informar um nome, ele será derivado do nome de exibição ou pasta de trabalho. Se você não informar um local, o arquivo será salvo em seu diretório de trabalho atual. Caso contrário, você poderá especificar um caminho completo ou um que seja relativo ao seu diretório de trabalho atual.
    
    **Observação**: você deve incluir uma extensão de nome de arquivo, por exemplo, `.csv` ou `.pdf`. O comando não adiciona automaticamente uma extensão ao nome de arquivo que você fornece.
- **Objetos de página da Web do painel não incluídos em exportações para PDF**: Um painel pode conter opcionalmente um objeto de página da Web. Se você estiver executando uma exportação para PDF de um painel que contém um objeto de página da Web, esse objeto não será incluído no PDF.
- **Caracteres não ASCII e não padrão e exportações de PDF**: se você estiver exportando uma exibição ou pasta de trabalho com um nome que inclua um caractere fora do conjunto de caracteres ASCII ou não padrão, será necessário codificar o caractere com URL (ou codificar com percentual).
    
    Por exemplo, se o seu comando inclui a cidade `Zürich`, é necessário codificá-lo com URL como `Z%C3%BCrich`:
    
    `tabcmd export "/Cities/Sheet1?locationCity=Z%C3%BCrich" -fullpdf`

**Limpeza do cache para usar dados em tempo real**

Opcionalmente, você pode adicionar o parâmetro de URL `?:refresh=yes` para forçar uma consulta de dados atualizados em vez de extrair os resultados do cache. Se você estiver usando o tabcmd com seu próprio script e o parâmetro de URL `refresh` estiver sendo muito usado, isso poderá prejudicar o desempenho. É recomendável usar `refresh` somente quando dados em tempo real são necessários, por exemplo, em um painel único em vez de uma pasta de trabalho inteira.

**Exemplos**

_Exibições_

`tabcmd export "Q1Sales/Sales_Report" --csv -f "Weekly-Report.csv"`

`tabcmd export -t Sales "Sales/Sales_Analysis" --pdf -f "C:\Tableau_Workbooks\Weekly-Reports.pdf"`

`tabcmd export "Finance/InvestmentGrowth" --png`

`tabcmd export "Finance/InvestmentGrowth?:refresh=yes" --png`

_Pastas de trabalho_

`tabcmd export "Q1Sales/Sales_Report" --fullpdf`

`tabcmd export "Sales/Sales_Analysis" --fullpdf --pagesize tabloid -f "C:\Tableau_Workbooks\Weekly-Reports.pdf"`

### Opções

`-f`, `--filename`

Salva o arquivo com o nome de arquivo e extensão fornecidos.

`--csv`

Somente exibição. Exporte os dados da exibição (dados de resumo) no formato`.csv`.

`--pdf`

Somente exibição. Exportar como PDF.

`--png`

Somente exibição. Exportar como imagem em formato`.png`.

`--fullpdf`

Somente pasta de trabalho. Exportar como PDF. É preciso que a pasta de trabalho tenha sido publicada com a opção Mostrar planilhas como guias habilitada.

`--pagelayout`

Define a orientação da página (`landscape` ou `portrait`) do PDF exportado. Se não especificada, sua configuração do Tableau Desktop será usada.

`--pagesize`

Define o tamanho da página do PDF exportado como o seguinte: `unspecified`, `letter`, `legal`, `note folio`, `tabloid`, `ledger`, `statement`, `executive`, `a3`, `a4`, `a5`, `b4`, `b5` ou `quarto`. O padrão é `letter`.

`--width`

Define a largura em pixels. O padrão é 800 px.

`--height`

Define a altura em pixels. O padrão é 600 px.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## get _url_

Obtém o recurso de Tableau Server que é representado pela URL (parcial) especificada. O resultado é retornado como um arquivo.

Observe o seguinte quando for usar esse comando:

- **Permissões**: para obter um arquivo, você deve ter a permissão Baixar/salvar na Web como. Por padrão, essa permissão é autorizada ou herdada para todas as funções, embora as permissões possam ser definidas por pasta de trabalho ou exibição.
- **Especificando uma exibição ou pasta de trabalho para obter**: você pode especificar uma exibição para obter usando a cadeia de caracteres `"/views/<workbookname>/<viewname>.<extension>"`e especificar uma pasta de trabalho para obter usando a cadeia de caracteres `"/workbooks/<workbookname>.<extension>"`. Substitua `<workbookname>` e `<viewname>` com os nomes da pasta de trabalho e exibição, à medida que aparecem na URL, quando você abre a exibição em um navegador e substitui <extension> pelo tipo de arquivo que deseja salvar. Não use a ID da sessão no final da URL (`?:iid=<n>`) ou o nome "amigável"da pasta de trabalho ou exibição.
    
    Por exemplo, ao abrir _Totais regionais_ de uma exibição em uma pasta de trabalho chamada _Resumo de métricas_, a URL ficará parecida com:
    
    `/views/MetricsSummary_1/RegionalTotals?:iid=1`
    
    Use a cadeia de caracteres `/views/MetricsSummary_1/RegionalTotals.<extension>` para obter a exibição.
    
    Use a cadeia de caracteres `/workbooks/MetricsSummary_1.<extension>` para obter a pasta de trabalho.
    
    Ao baixar pastas de trabalho e exibições de Tableau Server, o conteúdo do arquivo .twb ou .twbx é armazenado em texto simples. Todos os dados, incluindo valores de filtro que podem fornecer pistas semânticas para os dados, poderão ser lidos por qualquer pessoa que abrir o arquivo.
- **Extensão do arquivo**: a URL deve incluir uma extensão de arquivo. A extensão determina o que é retornado. Uma exibição pode ser retornada no formato PDF, PNG ou CSV (somente dados de resumo). Uma pasta de trabalho do Tableau retorna como TWB se ele se conectar a uma fonte de dados publicada ou usar uma conexão ativa, ou um TWBX caso se conecte a uma extração de dados.
    
    **Observação**: se você estiver baixando uma exibição para um arquivo PDF ou PNG e incluir um parâmetro `--filename` com a extensão .pdf ou .png, não será necessário incluir uma extensão .pdf ou .png na URL.
- **O nome e o local do arquivo salvo** (opcional): o nome que você usa para `--filename` deve incluir a extensão do arquivo. Se você não informar um nome e extensão de arquivo, ambos serão derivados da cadeia de caracteres de URL. Se você não informar um local, o arquivo será salvo em seu diretório de trabalho atual. Caso contrário, você poderá especificar um caminho completo ou um que seja relativo ao seu diretório de trabalho atual.
- **Tamanho do PNG** (opcional): se o arquivo salvo estiver em PNG, você poderá especificar o tamanho, em pixels, na URL.

**Limpeza do cache para usar dados em tempo real**

Opcionalmente, você pode adicionar o parâmetro de URL `?:refresh=yes` para forçar uma consulta de dados atualizados em vez de extrair os resultados do cache. Se você estiver usando o tabcmd com seu próprio script, usar demais o parâmetro `refresh` poderá ter um impacto negativo sobre o desempenho. É recomendável usar `refresh` somente quando dados em tempo real são necessários, por exemplo, em um painel único em vez de uma pasta de trabalho inteira.

**Exemplos**

_Exibições_

`tabcmd get "/views/Sales_Analysis/Sales_Report.png" --filename "Weekly-Report.png"`

`tabcmd get "/views/Finance/InvestmentGrowth.pdf" -f "Q1Growth.pdf"`

`tabcmd get "/views/Finance/InvestmentGrowth" -f "Q1Growth.pdf"`

`tabcmd get "/views/Finance/InvestmentGrowth.csv"`

`tabcmd get "/views/Finance/InvestmentGrowth.png?:size=640,480" -f growth.png`

`tabcmd get "/views/Finance/InvestmentGrowth.png?:refresh=yes" -f growth.png`

_Pastas de trabalho_

`tabcmd get "/workbooks/Sales_Analysis.twb" -f "C:\Tableau_Workbooks\Weekly-Reports.twb"`

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## initialuser

Crie o usuário administrativo do Server inicial em um servidor que não tenha um usuário administrativo inicial definido. Isso cria um administrador do Server. Isso não cria um administrador do TSM.

**Observação**: o comando **tabcmd initialuser** não requer autenticação no Tableau Server, mas deve sr executado no nó inicial do servidor.

**Observações**:

- O comando **tabcmd initialuser** não requer autenticação no Tableau Server, mas deve sr executado no nó inicial do servidor.
- O valor de `username` não pode incluir uma arroba (@), a menos que o sufixo do nome de usuário corresponda ao domínio primário do Tableau Server. Por exemplo, se o Tableau Server se conectar ao domínio "myco.com", o nome de usuário "user@example.com@myco.com" não pode ser usado.

**Exemplos**

`tabcmd initialuser --username "admin" --password "password" --server http://localhost`

`tabcmd initialuser --username "admin" --password "password" --friendly "Tableau Admin" --server http://localhost`

Para solicitar a senha no shell, não inclua o parâmetro `--password` no comando. Por exemplo:

`tabcmd initialuser --username "admin" --server http://localhost`

### Opções

`-f`, `--friendly`

Cria o usuário administrativo inicial do Server com o nome de exibição.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## listdomains

Exibe uma lista de domínios do Active Directory que estão em uso no servidor, juntamente com os seus apelidos e IDs. Se o servidor estiver configurado para usar a autenticação local, o comando retorna apenas o nome de domínio `local`.

**Exemplo**

`tabcmd listdomains`

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## listsites

Retorna uma lista de sites aos quais o usuário conectado pertence.

**Exemplo**

`tabcmd listsites --username adam --password mypassword`

### Opções

`--get-extract-encryption-mode`

O modo de criptografia de extração do site pode ser **imposto**, **habilitado** ou **desabilitado**. Para obter mais informações, consulte [Criptografia de extrações em repouso](https://help.tableau.com/current/server/pt-br/security_ear.htm).

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## logon

Um usuário do Tableau Server faz logon.

Use as opções globais `--server`, `--site`, `--username`, `--password` para criar uma sessão.

**Observação**: quando você usa o comando **tabcmd login**, não é possível usar o logon único (SSO, single-sign-on) do SAML, mesmo se o servidor estiver configurado para usar o SAML. Para entrar, você deve inserir o nome de usuário e senha de um usuário criado no servidor. Você terá as permissões do usuário do Tableau Server pelo qual está logado. Para obter mais informações, consulte [Definir funções dos usuários no site](https://help.tableau.com/current/server/pt-br/users_site_roles.htm) e [Permissões](https://help.tableau.com/current/server/pt-br/permissions.htm).

Se quiser fazer logon usando as mesmas informações que já foram usadas para criar uma sessão, basta especificar a opção `--password`. Serão usados o nome de usuário e servidor armazenados no cookie.

Se o servidor estiver usando uma porta diferente de 80 (o padrão), você deverá especificá-la.

Você só precisa da opção `--site` (`-t`) quando o servidor está executando vários sites e você está se conectando a um site que não seja o padrão. Se você não fornecer uma senha, uma será solicitada. Se a opção `--no-prompt` for especificada e nenhuma senha for fornecida, o comando falhará.

Após o logon, a sessão continuará até expirar no servidor ou até que o comando `logout` seja executado.

**Exemplo**

Conecta o usuário jsmith ao Tableau Server que executa no computador local:

`tabcmd login -s http://localhost -u jsmith -p password`

Conecta o administrador ao site Sales no sales-server:

`tabcmd login -s http://sales-server -t Sales -u administrator -p password`

`tabcmd login -s http://sales-server:8000 -t Sales -u administrator -p password`

Conecta o administrador ao site Sales no sales-server com o uso do SSL, mas não valida o certificado SSL do servidor:

`tabcmd login --no-certcheck -s https://sales-server -t Sales -u administrator -p password`

Estabelece um proxy avançado e uma porta para localhost:

`tabcmd login --proxy myfwdproxyserver:8888 -s http://localhost -u jsmith -p password`

Conecta o usuário jsmith ao proxy reverso com o uso do SSL:

`tabcmd login -s https://myreverseproxy -u jsmith -p password`

### Opções

`-s`, `--server`

Se você estiver for executado de um computador com o Tableau Server que faça parte da rede, será possível usar `http://localhost`. Caso contrário, especifique a URL do computador, por exemplo, `http://bigbox.myco.com` ou `http://bigbox`.

Se o servidor estiver usando SSL, você precisará especificar `https://` na URL do computador.

No Tableau Cloud, especifique a URL completa, incluindo o pod no qual seu site está implantado. Por exemplo: `https://prod-useast-b.online.tableau.com`.

`-t`, `--site`

Inclua essa opção caso o servidor tenha vários sites e você estiver fazendo logon em um site que não seja o padrão.

A ID do site é usada na URL para identificá-lo com exclusividade. Por exemplo, um site chamado West Coast Sales pode ter uma ID west-coast-sales.

`-u`, `--username`

O nome de usuário do usuário que faz o logon. Para o Tableau Cloud, o nome de usuário é o endereço de e-mail do usuário.

`-p`, `--password`

Senha do usuário especificada para `--username`. Se você não fornecer uma senha, uma será solicitada.

`--password-file`

Permite que a senha seja armazenada no arquivo fornecido `filename.txt` em vez de na linha de comando para aumento da segurança.

`-x`, `--proxy`

Use para especificar o servidor proxy HTTP e a porta (Host:Porta) para a solicitação de tabcmd.

`--no-prompt`

Não solicita uma senha. Se nenhuma senha for especificada, o comando `login` falhará.

`--no-proxy`

Não usa um servidor proxy HTTP.

`--cookie`

Salva a ID de sessão no logon. Os comandos subsequentes não exigirão logon. Este valor é o padrão para o comando.

`--no-cookie`

Não salva as informações de ID da sessão após um logon bem-sucedido. Os comandos subsequentes exigirão logon.

`--timeout SECONDS`

O número de segundos que o servidor deve esperar antes de processar o comando `login`. Padrão: 30 segundos.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## logout

Faz logout no servidor.

**Exemplo**

`tabcmd logout`

## publish _filename.twb(x)_, _filename.tds(x)_, or _filename.hyper_

Publica a pasta de trabalho (.twb(x)), fonte de dados (.tds(x)) ou extração (.hyper) especificadas no Tableau Server.

Por padrão, se você estiver publicando uma pasta de trabalho, todas as planilhas da pasta de trabalho serão publicadas sem nomes de usuário ou senhas de banco de dados.

As permissões inicialmente atribuídas à pasta de trabalho ou fonte de dados são copiadas do projeto onde o arquivo é publicado. As permissões para o recurso publicado podem ser alteradas depois que o arquivo for publicado. 

Se a pasta de trabalho contiver filtros de usuário, será preciso especificar uma das opções de miniatura.

**Observação:** a publicação de fontes de dados estendidas ou compostas usando tabcmd não é compatível no momento. Se você publicar uma pasta de trabalho composta ou um arquivo de fonte de dados com tabcmd, ele não será vinculado corretamente aos seus arquivos pai no servidor.

**Exemplo**

`tabcmd publish "analysis.twbx" -n "Sales_Analysis" --db-username "jsmith" --db-password "secret-password"`

`tabcmd publish "analysis_sfdc.hyper" -n "Sales Analysis"   --oauth-username "user-name" --save-oauth`

Se o arquivo não estiver no mesmo diretório de tabcmd, inclua o caminho completo do arquivo.

**Exemplo**

`tabcmd publish "\\computer\volume\Tableau Workbooks\analysis.twbx" -n "Sales_Analysis" --db-username "jsmith" --db-password "secret-password"`

`tabcmd publish "\\computer\volume\Tableau Workbooks\analysis_sfdc.hyper" -n "Sales Analysis" --oauth-username "username" --save-oauth`

### Opções

`-n`, `--name`

Nome da pasta de trabalho ou fonte de dados no servidor. Se omitida, a pasta de trabalho, fonte de dados ou extração de dados terá o nome do arquivo.

`-o`, `--overwrite`

Substitui a pasta de trabalho, fonte de dados ou extração de dados se ela já existir no servidor.

`-r`, `--project`

Publica a pasta de trabalho, fonte de dados ou extração de dados no projeto especificado. Publica no projeto “padrão” se não for especificado.

`--parent-project-path`

Especifica o nome do projeto principal para o projeto aninhado, como indicado na opção `-r`. Por exemplo, para especificar um projeto denominado "aninhado" que existe em um projeto "Principal", use a seguinte sintaxe: `--parent-project-path "Main" -r "Nested"`.

`--db-username`

Use essa opção para publicar um nome de usuário de banco de dados com a pasta de trabalho, fonte de dados ou extração de dados.

`--db-password`

Use essa opção para publicar uma senha de banco de dados com a pasta de trabalho, fonte de dados ou extração.

`--save-db-password`

Armazena a senha de banco de dados fornecida no servidor.

`--oauth-username`

Endereço de e-mail da conta do usuário. Conecta o usuário por meio de uma conexão OAuth pré-configurada, caso o usuário já tenha um token de acesso salvo para a fonte de dados na nuvem especificada em `--name`. Os tokens de acesso são gerenciados nas preferências do usuário.

Para conexões OAuth existentes com a fonte de dados, use essa opção em vez de `--db-username` e `--db-password`.

`--save-oauth`

Salva a credencial especificada por `--oauth-username` como credencial inserida na pasta de trabalho ou fonte de dados publicada.

Subsequentemente, quando o publicador ou administrador do servidor faz logon no servidor e edita a conexão dessa pasta de trabalho ou fonte de dados, as configurações da conexão mostrarão essa credencial OAuth como inserida no conteúdo.

Se quiser agendar atualizações de extração após publicar, você precisará incluir essa opção em `--oauth-username`. Isso é análogo a usar `--save-db-password` com uma conexão de banco de dados tradicional.

`--thumbnail-username`

Se a pasta de trabalho contiver filtros de usuário, as miniaturas serão geradas com base no que o usuário especificado pode ver. Não pode ser especificada quando a opção `--thumbnail-group` estiver definida.

`--thumbnail-group`

Se a pasta de trabalho contiver filtros de usuário, as miniaturas serão geradas com base no que o grupo especificado pode ver. Não pode ser especificada quando a opção `--thumbnail-username` estiver definida.

`--tabbed`

Quando uma pasta de trabalho com exibições com guias é publicada, cada planilha torna-se uma guia que os visualizadores podem usar para navegar pela pasta de trabalho. Observe que essa configuração substituirá qualquer segurança no nível de planilha.

`--append`

Anexa o arquivo de extração à fonte de dados existente.

`--replace`

Usa o arquivo de extração para substituir a fonte de dados existente.

`--disable-uploader`

Desabilita o carregador de arquivos incremental.

`--restart`

Reinicia o upload do arquivo.

`--encrypt-extracts`

Criptografa extrações ao publicar uma pasta de trabalho, fonte de dados ou extração no servidor. Para obter mais informações, consulte [Criptografia de extrações em repouso](https://help.tableau.com/current/server/pt-br/security_ear.htm).

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## publishsamples

### Descrição

Publica pastas de trabalho de amostra do Tableau ao projeto especificado. Qualquer amostra existente será substituída.

### Sintaxe

`tabcmd publishsamples -n [project name] [Global options]`

**Exemplo**

Publique amostras no prijeto Vendas internas no site Padrão, como o usuário jsmith.

`tabcmd publishsamples -n "Inside Sales" -t "" -s localhost --username "jsmith" --password "secret-password"`

### Opções

`-n`, `--name`

Obrigatório. Publica amostras do Tableau ao projeto especificado. Se o nome do projeto incluir espaços, insira-o entre aspas.

`--parent-project-path`

Especifica o nome do projeto principal para o projeto aninhado, como indicado na opção `-n`. Por exemplo, para especificar um projeto denominado "aninhado" que existe em um projeto "Principal", use a seguinte sintaxe: `--parent-project-path "Main" -n "Nested"`.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## reencryptextracts

Criptografa novamente todas as extrações em um site com novas chaves de criptografia. Esse comando vai regenerar a chave de criptografia e a chave de criptografia de dados. Você deve especificar um site. Para obter mais informações, consulte [Criptografia de extrações em repouso](https://help.tableau.com/current/server/pt-br/security_ear.htm).

Dependendo do número e do tamanho das extrações, essa operação pode consumir recursos significativos do servidor. Considere executar este comando fora do horário comercial normal.

**Exemplos**

`tabcmd reencryptextracts "Default"`

`tabcmd reencryptextracts "West Coast Sales"`

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## refreshextracts _workbook-name_ or _datasource-name_

Faz uma atualização completa ou incremental de extrações que pertencem à pasta de trabalho ou fonte de dados especificada.

Esse comando captura o nome da pasta de trabalho ou fonte de dados como ele aparece no servidor, e não o nome do arquivo quando ele foi publicado. Apenas um administrador ou o proprietário da pasta de trabalho ou fonte de dados tem permissão para executar essa operação.

**Observação:** este método falhará e resultará em um erro se o Administrador do servidor tiver desativado a configuração **Executar agora** para o site. Para obter mais informações, consulte [Configurações do Tableau Server](https://help.tableau.com/current/server/pt-br/maintenance_set.htm).

**Exemplos**

tabcmd refreshextracts --datasource sales\_ds

tabcmd refreshextracts --project "Sales External" --datasource sales\_ds

tabcmd refreshextracts --project "Sales External" --parent-project-path "Main" --project "Sales External" --datasource sales\_ds

tabcmd refreshextracts --workbook "My Workbook"

tabcmd refreshextracts --url SalesAnalysis

tabcmd refreshextracts --workbook "My Workbook" --addcalculations

tabcmd refreshextracts --datasource sales\_ds --removecalculations

### Opções

`--incremental`

Executa a operação de atualização incremental.

`--synchronous`

Adiciona a operação de atualização completa à fila usada pelo processador em segundo plano para ser executada assim que o processador em segundo plano estiver disponível. Se um processador em segundo plano estiver disponível, a operação é executada imediamente. A operação de atualização aparece no relatório de Tarefas em segundo plano.

Durante uma atualização síncrona, o `tabcmd` mantém uma conexão em tempo real com o servidor, enquanto a operação de atualização está em andamento, sondando a cada segundo até que o trabalho em segundo plano esteja concluído.

**Observação:** a opção `--synchronous` não está disponível para fontes de dados atualizadas com o Tableau Bridge.

`--workbook`

O nome da pasta de trabalho que contém extrações para atualização. Se a pasta de trabalho tiver espaços no nome, coloque-o entre aspas.

`--datasource`

O nome da fonte de dados que contém extrações para atualização.

`--project`

Use com `--workbook` ou `--datasource` para identificar uma pasta de trabalho ou fonte de dados em um projeto que não seja o _padrão_. Caso não esteja especificado, o projeto Padrão será adotado.

`--parent-project-path`

Especifica o nome do projeto principal para o projeto aninhado, como indicado na opção `--project`.

Por exemplo:

- Para especificar um projeto denominado "aninhado" que existe em um projeto "Principal", use a seguinte sintaxe:
- \--parent-project-path "Main" --project "Nested"
- Para especificar um projeto chamado "Aninhado2" que está aninhado dentro do projeto "Aninhado":
- \--parent-project-path "Main/Nested" --project "Nested2"

`--url`

O nome da pasta de trabalho conforme ele aparece no URL. Uma pasta de trabalho publicada como “Análise de vendas” tem um nome de URL “SalesAnalysis”.

`--addcalculations`

Use com `--workbook` para materializar os cálculos na extração inserida da pasta de trabalho ou `--datasource` para materializar os cálculos na fonte de dados de extração. Adiciona a operação à consulta usada pelo processo do processador em segundo plano. Se um processador em segundo plano estiver disponível, a operação é executada imediatamente. Essa operação aparece na exibição administrativa [Tarefas em segundo plano para extrações](https://help.tableau.com/current/online/pt-br/adminview_backgrnd.htm) .

`--removecalculations`

Use com `--workbook` ou `--datasource` para remover cálculos que foram materializados previamente. Adiciona a operação à consulta usada pelo processo do processador em segundo plano. Se um processador em segundo plano estiver disponível, a operação é executada imediatamente. Essa operação aparece na exibição administrativa [Tarefas em segundo plano para extrações](https://help.tableau.com/current/online/pt-br/adminview_backgrnd.htm) .

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## reset\_openid\_sub

Limpa os identificadores do OpenID Connect (valores secundários) que já foram associados às identidades do Tableau Server. Consulte [Alteração de IdPs no Tableau Server para o OpenID Connect](https://help.tableau.com/current/server/pt-br/openid_auth_changing_idp.htm).

**Exemplo**

`tabcmd reset_openid_sub --target-username jsmith`

### Opções

`--target-username`

Limpa o valor secundário do usuário individual especificado.

`--all`

Limpa os valores secundários de todos os usuários.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## removeusers _group-name_

Remove usuários do grupo especificado.

**Exemplo**

`tabcmd removeusers "Development" --users "users.csv"`

### Opções

`--users`

Remove os usuários no arquivo`.csv` fornecido do grupo especificado. O arquivo deve ser uma lista simples com um nome de usuário por linha.

Se usar esse comando em arquivos`.csv` grandes no Tableau Server, um administrador de servidor pode habilitar configurações que ajudem a melhorar o desempenho. Para mais informações, consulte [Melhorar o desempenho de grandes arquivos CSV passados pelo tabcmd](https://help.tableau.com/current/server/pt-br/csvguidelines.htm#improve-performance-large-csv)

`--[no-]complete`

Exige que todas as linhas sejam válidas para que qualquer alteração seja bem-sucedida. Se não especificada, `--complete` será usada.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## runschedule _schedule-name_

Executa as tarefas no agendamento especificado para o site no qual você está conectado no momento. Você não pode executar isso para todos os sites usando tabcmd. Para executar as tarefas na agenda para todos os sites, faça login na interface da Web, na página **Agendas**, selecione **Todos os sites** e **execute agora** na agenda.

Esse comando captura o nome da agenda como está especificado no servidor.

Esse comando não estará disponível para o Tableau Cloud.

**Observação:** este método falhará e resultará em um erro se o Administrador do servidor tiver desativado a configuração **Executar agora** para o site. Para obter mais informações, consulte [Configurações do Tableau Server](https://help.tableau.com/current/server/pt-br/maintenance_set.htm).

**Exemplo**

`tabcmd runschedule "5AM Sales Refresh"`

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## set _setting_

Habilita a configuração especificada no servidor. Os detalhes sobre cada configuração podem ser vistos na página Manutenção do servidor.

Use um ponto de exclamação em frente ao nome da configuração para desabilitá-la. É possível habilitar ou desabilitar as seguintes configurações:

- `allow_scheduling`
- `embedded_credentials`
- `remember_passwords_forever`

**Exemplo**

`tabcmd set embedded_credentials`

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## syncgroup _group-name_

Sincroniza um grupo do Tableau Server com um do Active Directory. Caso o grupo do Tableau Server ainda não exista, ele é criado e sincronizado com o grupo do Active Directory especificado.

Se o nome do grupo em si inclui um caractere "@" (a não ser como separador de domínio) será necessário fazer referência ao símbolo usando o formato hex "\\0x40".

**Exemplo**

`tabcmd syncgroup "Development"`

`tabcmd syncgroup "Dev\0x40West"`

**Observação**: caso sincronize um grupo no qual você é membro, estiver alterações feitas usando este comando não serão aplicadas ao seu usuário. Por exemplo, caso use este comando para remover o direito de administrador de usuários em um grupo no qual é membro, você ainda será um administrador ao finalizar o comando.

### Opções

`--grant-license-mode <grant-license-mode>`

Especifica se uma função deve ser concedida no logon. O padrão é `on-sync`. Os valores válidos são: `on-login`, `on-sync`. Se nenhum valor for especificado, pressupõe-se que seja `on-sync`, e a função padrão será concedida quando o grupo estiver sincronizado. Para obter mais informações, consulte [Modificação das funções de usuário com a Atribuição de função no logon](https://help.tableau.com/current/server/pt-br/grant_role.htm#GrantRoleOnSignin).

`--no-publisher`

Obsoleto. Em vez disso, use a opção `--role`.

`--overwritesiterole`

Use `--role` para permitir que a função de site de um usuário seja sobrescrita por uma função com menos privilégios. Por padrão, a função de site de um usuário pode ser promovida ao usar `--role`, mas não pode ser rebaixada. A opção `--overwritesiterole` rebaixa as funções de site de usuários, portanto use-a com cuidado.

`--publisher`

Obsoleto. Em vez disso, use a opção `--role`.

`-r`, `--role`

Especifica uma função no site para os usuários no grupo. O padrão é `Unlicensed`.

Os valores válidos são: `SiteAdministratorCreator`, `SiteAdministratorExplorer`, `SiteAdministrator`, `Creator`, `ExplorerCanPublish`, `Publisher`, `Explorer`, `Interactor`, `Viewer`, `Unlicensed`.

`--silent-progress`

Não exibe mensagens de progresso para o comando.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## upgradethumbnails

Começa e interrompe o trabalho de Atualizar miniaturas. Para saber mais, consulte [Tarefa Atualizar miniaturas](https://help.tableau.com/current/server/pt-br/adminview_backgrounder_upgrade_thumbnails.htm).

**Exemplos**

Para iniciar o trabalho de Atualizar miniaturas:

`tabcmd upgradethumbnails --server <serverURL>`

Para parar o trabalho de Atualizar miniaturas em andamento:

`tabcmd upgradethumbnails --server <serverURL> --stop`

### Opções

`--stop`

Quando especificado, interrompe o trabalho de Atualizar miniaturas em andamento. Se essa opção não estiver especificada, o trabalho de Atualizar miniatura será iniciado.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## validateidpmetadata

Identifica sites do Tableau Server configurados com IdPs usando o algoritmo de resumo inseguro, SHA-1. Este comando também identifica IdPs que estão usando certificados com um tamanho de chave RSA insuficiente ou tamanho de curva elíptica.

**Observação:** este comando está disponível apenas para SAML específico do site. Para obter mais informações, consulte [Configurar SAML para um site específico](https://help.tableau.com/current/server/pt-br/saml_site_specific.htm).

### Opções

`--digest-algorithms <ALGORITHMS>`

Uma lista de algoritmos de resumo separados por espaço. Os valores legais são `sha1` e`sha256` . Se não for especificado, o servidor usará os valores da definição de configuração do servidor, [wgserver.saml.blocklisted\_digest\_algorithms](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm#wgserver5).

`--min-allowed-elliptic-curve-size <SIZE>`

Se não for especificado, o servidor usará os valores da definição de configuração do servidor, [wgserver.saml.min\_allowed.elliptic\_curve\_size](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm#wgserver2).

`--min-allowed-rsa-key-size <SIZE>`

Se não for especificado, o servidor usará os valores da definição de configuração do servidor, [wgserver.saml.min\_allowed.rsa\_key\_size](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm#wgserver4).

`--site-names <SITENAMES>`

Uma lista separada por espaços de nomes de sites nos quais a validação do certificado deve ser realizada. Se não for especificado, todos os sites serão inspecionados.

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## version

Exibe as informações de versão da instalação atual do utilitário tabcmd.

**Exemplo**

`tabcmd version`

Opções globais

As opções abaixo são usadas por todos os comandos `tabcmd`. As opções `--server`, `--user` e `--password` são exigidas pelo menos uma vez para iniciar a sessão. Um token de autenticação é armazenado, de modo que comandos subsequentes possam ser executados sem que essas opções sejam incluídas. Esse token permanece válido por cinco minutos após ter sido usado pelo último comando.

`-h`, `--help`

Exibe a ajuda do comando.

`-c`, `--use-certificate`

Use o certificado de cliente para entrar. Exigido quando o SSL mútuo está habilitado.

Para obter informações sobre como configurar o certificado de acordo com o sistema operacional do seu Tableau Server, comece com o seguinte tópico:

- **Windows:** [Configurar o SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")
- **Linux:** [Configurar o SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm "Abrir o tópico em uma nova guia do navegador")

`-s`, `--server`

A URL Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-u`, `--user`

O nome de usuário do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`-p`, `--password`

A senha do Tableau Server, que é exigida pelo menos uma vez para iniciar a sessão.

`--password-file`

Permite que a senha seja armazenada no arquivo `.txt` fornecido, em vez de na linha de comando para aumento da segurança.

`-t`, `--site`

Indica que o comando se aplica ao site especificado pela Tableau Server ID do site, entre aspas simples e duplas. Para especificar o site Padrão, use uma sequência vazia com aspas simples ou duplas ('' ou "") ou use o padrão em aspas duplas ("Padrão"). A ID de site diferencia maiúsculas e minúsculas ao usar um token de autenticação em cache. Se as letras não corresponderem, você pode ser solicitado a fornecer uma senha, mesmo que o token ainda seja válido.

`-x`, `--proxy`

Host:Port

Use o proxy HTTP especificado.

`--no-prompt`

Quando especificada, o comando não solicitará uma senha. Se nenhuma senha válida for fornecida, o comando falhará.

`--no-proxy`

Quando especificado, um proxy HTTP não será usado.

`--no-certcheck`

Quando especificado, tabcmd (o cliente) não valida o certificado SSL do servidor.

`--[no-]cookie`

Quando especificada, a ID da sessão é salva no logon para que os comandos subsequentes não precisem fazer logon. Use o prefixo `no-` para não salvar a ID da sessão. A sessão é salva por padrão.

`--timeout`

Aguarda o número especificado de segundos para que o servidor conclua o processamento do comando. Por padrão, o processo aguardará até que o servidor responda.

`--`

Especifica o final das opções na linha de comando. Use `--` para indicar ao `tabcmd` que tudo que estiver após `--` não deve ser interpretado como uma definição de opção e, em vez disso, pode ser interpretado como um valor para o comando. Isso é útil caso precise especificar um valor no comando que inclui um hífen. O exemplo a seguir mostra como é possível usar `--` em um comando `tabcmd`, onde `-430105/Sheet1` é um valor obrigatório para o comando `export`.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

**Dica**: para comandos Tabcmd 1.0 disponíveis para o Tableau Cloud, consulte [comandos tabcmd](https://help.tableau.com/current/online/pt-br/tabcmd_cmd.htm) .