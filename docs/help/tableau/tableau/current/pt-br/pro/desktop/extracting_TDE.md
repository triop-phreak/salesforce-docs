---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc4b4d7d359c46b6850acb2f0da59784a8d60527141f2f613f797777adffd6ae
title: Utilitário de linha de comando da Extração de dados do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/extracting_TDE.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/extracting_TDE.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a22c42f0a1c956b04d651e8f235b7d59bbec177936e770de5f15bb5bb16fbc9d
description: Automate extract refresh tasks using the Tableau Data Extract Command-Line Utility.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Utilitário de linha de comando da Extração de dados do Tableau

É possível automatizar tarefas de atualização de extração ao usar o Utilitário de linha de comando da extração de dados do Tableau. Este é um utilitário de linha de comando fornecido com o Tableau Desktop. Ele permite atualizar fontes de dados de extração publicadas ou anexar dados a elas a partir de um arquivo.

Estes são os requisitos para usar o utilitário da linha de comando da Extração de dados do Tableau:

- Está disponível com o Tableau Desktop no Windows e pode ser executado somente em um sistema Windows.
- Ele não está disponível com a versão de avaliação do Tableau Desktop.
- É possível usá-lo para fontes de dados de extração que não usam o OAuth.
- Use o utilitário para atualizar somente as fontes de dados de conexão única. Não funciona em fontes de dados de várias conexões.

**Obsoleto em outubro de 2022:** este utilitário não está disponível em versões posteriores devido ao requisito de [autenticação multifator](https://help.tableau.com/current/online/pt-br/to_security_mfa.htm) em Tableau Cloud. Para atualizar as fontes de dados ou os dados de conexões virtuais que o Tableau Cloud não pode acessar diretamente, use o Tableau Bridge. Para obter mais informações, consulte [Configurar uma agenda de atualização do Bridge](https://help.tableau.com/current/online/pt-br/to_sync_schedule.htm).  
  
Para iniciar trabalhos de atualização usando um script, use tabcmd [refreshextracts](https://help.tableau.com/current/server/pt-br/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename) ou a API REST [Executar tarefa de atualização de extração](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#run_extract_refresh_task).

## Executar o utilitário

1. Abra o prompt de comando como um administrador e mude para o diretório bin do Tableau Desktop. Por exemplo:
    
    `cd C:\Program Files\Tableau\Tableau 2022.4\bin`
2. Use um dos comandos a seguir, adicionando os parâmetros descritos nas tabelas abaixo.
    
    - `tableau refreshextract`
    - `tableau addfiletoextract`

**Observação:** Ao executar o utilitário, sempre especifique `tableau` na linha de comando ou em scripts; nunca `tableau.exe`.

**Observação:**para solucionar problemas, verifique os registros no arquivo tableaucom.txt na pasta \\Meu repositório do Tableau\\Logs.

**Observação:** em um ambiente com vários sites, especifique o site a que o comando aplica-se.

## Sintaxe e parâmetros do comando tableau refreshextract

Use `tableau refreshextract` para atualizar uma extração no Tableau Server ou Tableau Cloud. A atualização de uma extração atualiza uma extração existente com qualquer modificação que tenha sido feita na fonte de dados desde a atualização mais recente.

Para ver a ajuda desse comando, no prompt de comando do Windows, digite o seguinte comando:

`tableau help refreshextract`

### Usando parâmetros

- Todas as opções têm uma forma completa usada por você com um hífen duplo (por exemplo, `--server`).
- Algumas opções também têm uma forma curta usada por você com um hífen simples (por exemplo, `-s`).
- Se o valor de uma opção contiver espaços, coloque-o entre aspas.
- A fonte que está sendo atualizada deve ser a fonte de dados original, não uma extração (`.hyper`).

### Opções do comando tableau refreshextract

<table><colgroup><col style="width: 25%;"><col style="width: 30%;"><col style="width: 45%;"></colgroup><tbody><tr><td><b>Forma curta</b></td><td><b>Forma completa</b></td><td><b>Descrição</b></td></tr><tr><td>&nbsp;</td><td><code>--source-username &lt;user name&gt;</code></td><td><p>Um nome de usuário válido para a conexão de fonte de dados.</p><p>Use esta opção com <code>--source-password</code> ou use</p><p><code>--original-file</code> em vez das opções de nome de usuário e senha.</p><p class="note"><b>Observação</b>: É necessário fornecer o nome do usuário e senha ao atualizar uma extração publicada, mesmo se a fonte de dados foi publicada originalmente com credenciais inseridas.</p></td></tr><tr><td>&nbsp;</td><td><code>--source-password "&lt;password&gt;"</code></td><td><p>A senha do usuário da fonte de dados.</p></td></tr><tr><td>&nbsp;</td><td><p><code>--original-file &lt;path and file name&gt;</code></p><p>ou</p><p><code>--original-file&nbsp;&lt;path and folder name&gt;</code></p></td><td><p>Nome do caminho e arquivo da fonte de dados a ser atualizada no servidor. Por exemplo: <code>--original-file c:\folder\file.csv</code></p><p>Para atualizar uma fonte de dados de vários arquivos, passe o caminho para uma pasta que contenha os arquivos de dados. Por exemplo: <code>--original-file c:\folder</code>.</p><p>Se o arquivo estiver em um compartilhamento de rede, use o formato UNC para o caminho: <code>\\server\path\filename.csv</code></p></td></tr><tr><td>&nbsp;</td><td><code>--force-full-refresh</code></td><td><p>Caso a fonte de dados esteja configurada para atualizações incrementais, use essa opção para forçar uma atualização de extração completa. Caso essa opção não esteja incluída, é realizada uma atualização incremental. Nem todas as fontes de dados oferecem suporte à atualização incremental.</p></td></tr><tr><td><code>-s &lt;server http address&gt;</code></td><td><code>--server  &lt;URL&gt;</code></td><td><p>A URL do Tableau Server em que os dados são publicados.</p><p>Para o Tableau Cloud, especifique <code>https://online.tableau.com</code>.</p></td></tr><tr><td><code>-t &lt;site id&gt;</code></td><td><code>--site &lt;siteid&gt;</code></td><td><p>Em um ambiente com vários sites, especifica o site a que o comando aplica-se. No Tableau Cloud, use esse argumento caso o seu nome de usuário esteja associado a mais de um site. No Tableau Server, se você não especificar um site, o site padrão será considerado.</p><p>A ID do site independe do nome do site e é indicada na URL quando você exibe o site em um navegador. Por exemplo, caso o URL da página vista por você após a entrada no Tableau Cloud seja</p><pre xml:space="preserve">https://online.tableau.com/t/vernazza/views</pre><p>A ID do site é <i>vernazza</i>.</p></td></tr><tr><td>&nbsp;</td><td><code>--datasource &lt;datasource&gt;</code></td><td><p>O nome da fonte de dados, conforme publicado no Tableau Server ou no Tableau Cloud.</p></td></tr><tr><td>&nbsp;</td><td><code>--project &lt;projectname&gt;</code></td><td><p>O projeto ao qual a fonte de dados pertence. Caso essa opção não esteja incluída, é considerado o projeto padrão.</p><p>Se o projeto que deseja especificar for um projeto secundário aninhado em uma hierarquia de projeto, é necessário usar este parâmetro junto com o parâmetro <code>--parent-project-path</code>.</p></td></tr><tr><td>&nbsp;</td><td><code>--parent-project-path path/to/project</code></td><td><p>Se o projeto no qual a fonte de dados é publicada não estiver no nível superior de uma hierarquia de projeto, use este parâmetro junto com <code>--project</code> para especificar o caminho para um projeto aninhado.</p><p>Use a barra&nbsp;(<code>/</code>) para delimitar os níveis de projeto na hierarquia. Use a barra invertida (<code>\</code>), para o escape de instâncias de caracteres de barra e barra invertida nos nomes de projeto.</p><p>Por exemplo, para um projeto chamado Sandbox, no social do projeto, no Marketing de nível superior:</p><p><code>--project Sandbox --parent-project-path Marketing/Social</code></p></td></tr><tr><td><code>-u &lt;user name&gt;</code></td><td><code>--username &lt;username&gt;</code></td><td><p>O usuário do Tableau Server ou do Tableau Cloud válido.</p></td></tr><tr><td><code>-p "&lt;password&gt;"</code></td><td><code>--password  "&lt;password&gt;"</code></td><td><p>A senha do usuário do Tableau Server ou do Tableau Cloud especificado.</p></td></tr><tr><td>&nbsp;</td><td><code>--proxy-username &lt;username&gt;</code></td><td><p>O nome do usuário para um servidor proxy.</p></td></tr><tr><td>&nbsp;</td><td><code>--proxy-password "&lt;password&gt;"</code></td><td><p>A senha para um servidor proxy.</p></td></tr><tr><td><code>-c "&lt;path and file name&gt;"</code></td><td><code>--config-file  "&lt;path and file name&gt;"</code></td><td><p>Informações de caminho e nome de arquivo para um arquivo que contém opções de configuração do comando. Sempre coloque o caminho entre aspas duplas. Para obter mais informações, consulte <a href="#Using" class="xref">Usando um arquivo config</a>.</p></td></tr></tbody></table>

### Comando tableau refreshextract de exemplo

O comando a seguir atualiza uma extração chamada CurrentYrOverYrStats que foi publicada no Tableau Server no local. Esse comando especifica o seguinte:

- O nome do Tableau Server.
- Nome de usuário e senha do servidor.
- Nome do projeto.
- O nome da fonte de dados a ser atualizada, além do nome de usuário e da senha da fonte de dados.

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau refreshextract --server https://our_server_name --username OurServerSignIn --password "OurServerPwd" --project "New Animations" --datasource "CurrentYrOverYrStats" --source-username OurDatabaseSignIn --source-password "OurDatabasePassword"   `

O comando a seguir atualiza uma extração chamada CurrentYrOverYrStats publicada no Tableau Cloud. Esse comando especifica o seguinte:

- Usuário e senha do Tableau Cloud.
- Nomes de site e projeto do Tableau Cloud.
- A fonte de dados que, neste caso, é hospedada por um fornecedor de fonte de dados com base em nuvem (por exemplo, Salesforce.com) e o nome de usuário e a senha para entrar na fonte de dados hospedada.

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau refreshextract --server https://online.tableau.com --username email@domain.com --password "OurServerPwd" --site vernazza --project "New Animations" --datasource "CurrentYrOverYrStats" --source-username database_user@hosted_datasource_provider.com --source-password "db_password"`

Para atualizar uma extração de fonte de dados baseada em arquivo, forneça o caminho para o arquivo original a partir do qual você criou a extração. Se o arquivo estiver em um compartilhamento de rede, use o formato UNC em vez de uma unidade mapeada.

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau refreshextract --server https://online.tableau.com --username email@domain.com --password "OurServerPwd" --site vernazza --project "New Animations" --datasource "CurrentYrOverYrStats" --original-file "\\server\path\filename.csv"`

## Sintaxe de tableau addfiletoextract

Use `tableau addfiletoextract` para acrescentar o conteúdo do arquivo a uma extração publicada no Tableau Server ou no Tableau Cloud. Esse comando integra os dois arquivos.

Caso você queira simplesmente atualizar uma extração existente com as alterações mais recentes, use o comando `refreshextract`. O uso de `addfiletoextract` para atualizar uma extração existente duplicará os dados, na verdade.

Para ver a ajuda desse comando, no prompt de comando do Windows, digite o seguinte comando:

`tableau help addfiletoextract`

Todas as opções têm uma forma completa usada por você com um hífen duplo (por exemplo, `--server`). Algumas opções também têm uma forma curta usada por você com um hífen simples (por exemplo, `-s`). Se o valor de uma opção contiver espaços, coloque-o entre aspas.

### Opções do comando tableau addfiletoextract

<table><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Forma curta</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Forma completa</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Descrição</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--file &lt;path and file name&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Informações de caminho e nome de arquivo para o arquivo de dados que contém dados a serem anexados. O arquivo pode ser do Excel, Access, uma extração de dados do Tableau ou um arquivo de texto delimitado. Ele não pode ser protegido por senha. Use o formato UNC caso o arquivo esteja em um compartilhamento de rede. Por exemplo, <code>\\server\path\filename.csv</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-s &lt;server http address&gt;</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--server  &lt;URL&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>A URL do Tableau Server em que os dados são publicados.</p><p>Para o Tableau Cloud, especifique <code>https://online.tableau.com</code>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-t &lt;site id&gt;</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--site &lt;site id&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Em um ambiente com vários sites, especifica o site a que o comando aplica-se. No Tableau Cloud, você deve incluir esse argumento caso o seu nome de usuário esteja associado a mais de um site. No Tableau Server, se você não especificar um site, o site padrão será considerado.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--datasource &lt;datasource&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>O nome da fonte de dados, conforme publicado no Tableau Server ou no Tableau Cloud.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--project &lt;projectname&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>O projeto ao qual a fonte de dados pertence. Caso essa opção não esteja incluída, é considerado o projeto padrão.</p><p>Se o projeto que deseja especificar for um projeto secundário aninhado em uma hierarquia de projeto, é necessário usar este parâmetro junto com o parâmetro <code>--parent-project-path</code>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--parent-project-path path/to/project</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Se o projeto no qual a fonte de dados é publicada não estiver no nível superior de uma hierarquia de projeto, use este parâmetro junto com <code>--project</code> para especificar o caminho para um projeto aninhado.</p><p>Use a barra&nbsp;(<code>/</code>) para delimitar os níveis de projeto na hierarquia. Use a barra invertida (<code>\</code>), para o escape de instâncias de caracteres de barra e barra invertida nos nomes de projeto.</p><p>Por exemplo, para um projeto chamado Sandbox, no social do projeto, no Marketing de nível superior:</p><p><code>--project Sandbox --parent-project-path Marketing/Social</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-u &lt;username&gt;</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--username &lt;username&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>O usuário do Tableau Server ou do Tableau Cloud válido.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-p "&lt;password&gt;"</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--password  "&lt;password&gt;"</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>A senha do usuário do Tableau Server ou do Tableau Cloud especificado.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--proxy-username &lt;username&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>O nome do usuário para um servidor proxy.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--proxy-password "&lt;password&gt;"</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>A senha para um servidor proxy.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>-c "&lt;path and filename&gt;"</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>--config-file "&lt;path and filename&gt;"</code></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Informações de caminho e nome de arquivo para um arquivo que contém opções de configuração do comando. Sempre coloque o caminho entre aspas duplas. Para obter mais informações, consulte <a href="#Using" class="xref">Usando um arquivo config</a>.</p></td></tr></tbody></table>

### Comando tableau tableauaddfiletoextract de exemplo

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau addfiletoextract --server https://our_server_name --username OurServerSignIn --password "OurServerPwd" --project "New Animations" --datasource "CurrentYrOverYrStats" --file "C:\Users\user1\Documents\DataUploadFiles\AprMay.csv"`

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau addfiletoextract --server https://online.tableau.com --username email@domain.com --password "OurServerPwd" --site vernazza --project "New Animations" --datasource "CurrentYrOverYrStats" --file "C:\Users\user2\Documents\DataUploadFiles\AprMay.csv"`

## Usando um arquivo config

É possível usar um editor de texto sem formatação como, por exemplo, Bloco de Notas ou Text Edit para criar um arquivo config (de configuração) que pode ser usado com `tableau refreshextract` ou `tableau addfiletoextract`. Um arquivo de configuração poderá ser útil se você esperar atualizar a mesma fonte de dados regularmente. Em vez de precisar digitar as mesmas opções sempre que executa um comando, você especifica o arquivo de configuração. Um arquivo de configuração também tem a vantagem de não expor nomes de usuário e senhas na linha de comando.

### Criar o arquivo config

Por exemplo, digamos que você tenha criado um arquivo chamado config.txt e salvado na pasta Documentos. E, no arquivo, você incluiu as informações de parâmetro mostradas abaixo.

Para uma extração publicada no Tableau Server:

`server=https://our_server_name   username=OurServerSignIn   password=OurServerPwd   project=New Animations   datasource=CurrentYrOverYrStats`

Para uma extração de uma fonte de dados hospedada, publicada no Tableau Cloud, em que **server** é **https://online.tableau.com**:

`server=https://online.tableau.com   site=vernazza   username=email@domain.com   password=OurPassword   project=New Animations   datasource=CurrentYrOverYrStats   source-username=database_user@hosted_datasource_provider.com   source-password=db_password`

### Referenciar o arquivo de configuração a partir da linha de comando

Depois de criar o arquivo de configuração, você executa o comando `tableau refreshextract` ou `tableau addfiletoextract`, apontando para o arquivo de configuração como a única opção usada na linha de comando e colocando o caminho do arquivo de configuração entre aspas. A sintaxe é a seguinte:

`tableau refreshextract --config-file "<path>"`

Por exemplo, para atualizar a extração especificada no exemplo da seção [Criar o arquivo config](#Create), você executaria o seguinte comando (verificando se está trabalhando no diretório bin da versão do Tableau Desktop):

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau refreshextract --config-file "C:\Users\user1\Documents\config.txt"`

### Diferenças de sintaxe para arquivos de configuração

A sintaxe para especificar opções dentro de um arquivo de configuração é diferente da sintaxe usada na linha de comando no seguinte sentido:

- Os nomes de opção não começam com traços ou hifens.
- Você usa um sinal de igualdade (sem espaços) para separar nomes de opção dos valores de opção.
- As aspas não são necessárias (ou permitidas) em torno de valores, mesmo quando incluem espaços (como acontece com a opção `project` no exemplo mostrado anteriormente).

## Usar o Agendador de Tarefas do Windows para atualizar extrações

É possível usar o Agendador de Tarefas do Windows, além do Utilitário de linha de comando Extração de Dados do Tableau, para automatizar atualizações regulares feitas em fontes de dados de Tableau Desktop dentro do seu firewall corporativo. Você pode configurar uma tarefa para ocorrer uma vez ao dia, uma vez por semana, uma vez por mês ou depois de um determinado evento do sistema. Por exemplo, execute a tarefa quando o computador for iniciado.

Para saber mais, consulte a página [Agendador de tarefas - Como...](http://technet.microsoft.com/pt-br/library/cc766428.aspx) na biblioteca Microsoft TechNet.