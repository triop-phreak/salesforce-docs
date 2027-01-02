---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f71f8b39e4653edfc414b9ef2fb1b8680c79280d40b4424005979c394083265e
title: Gerenciamento de licenças baseadas em logon
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/license_lblm.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/license_lblm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3383d24ed1e1e492a6aea1cfb70d45c942aefe8a4a93b506d81e7bdeb1207954
description: Activate Tableau Desktop using login-based license management with Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Gerenciamento de licenças baseadas em logon

O Gerenciamento de licenças baseadas em logon ajuda a gerenciar o licenciamento para usuários com funções Creator no Tableau Server e Tableau Cloud.Os usuários com funções Explorer ou Viewer não podem usar esse recurso. Se você estiver usando assinaturas baseadas em função com o Tableau Server ou o Tableau Cloud, poderá simplificar o gerenciamento de licenças usando o gerenciamento de licenças baseadas em logon para eliminar as chaves do produto separadas do Tableau Desktope do Tableau Prep Builder.Basta gerenciar uma ou mais chaves do produto do Tableau Server local ou, no caso do Tableau Cloud, não precisa gerenciar nenhuma chave do produto.

Você só precisa de um site Tableau Server ou Tableau Cloud para autorizar um indivíduo Tableau Desktop ou Tableau Prep Builder.O Gerenciamento de licenças baseadas em logon é habilitado por instância de produção da implantação do Tableau Server.Atribua funções Creator aos usuários que usam o Tableau Server, Tableau Desktop e Tableau Prep Builder para ativação de licença e gerenciamento centralizado de licenças.Além disso, o gerenciamento de licenças baseadas em logon oferece a você mais visibilidade sobre o uso da licença.

Use exibições administrativas do Tableau Server e Tableau Cloud para ver a atribuição e uso dos assentos Creator em um só local.As exibições administrativas fornecem informações sobre quem está usando as licenças Creator, e mostra o aluguel de licenças mais recente e a versão de ambos Tableau Desktop e Tableau Prep Builder, o que ajuda a monitorar suas implantações do Tableau.

O seguinte produtos do Tableau são compatíveis com gerenciamento de licenças baseadas em logon:

- Tableau Cloud
- Tableau Server
- Tableau Desktop
- Tableau Prep Builder

Se seu Tableau Server não está habilitado para gerenciamento de licenças baseadas em logon, entre em contato com o representante de vendas da Tableau para obter uma chave de produto habilitada para gerenciamento de licenças baseadas em logon.

## Como funciona o gerenciamento de licenças baseadas em logon

Quando o gerenciamento de licenças baseadas em logon está sendo usado, o Tableau Desktop ou o Tableau Prep Builder entra em contato periodicamente com o Tableau Server ou com o Tableau Cloud para verificar se o usuário é um Creator e para obter uma autorização de execução.O Tableau Server ou Tableau Cloud entra em contato com o serviço para autorizar a execução (ATR) hospedado no Tableau para verificar se o cliente do Tableau Desktop tem permissão para ativação.O serviço ATR hospedado no AWS verifica e gerencia a licença e a duração da janela de autorização.Os diagramas abaixo mostram o processo de comunicação entre o cliente, Tableau Server ou Tableau Cloud e o serviço de licenciamento.

O Tableau usa portas comuns (80 e 443) para fazer solicitações de Internet.Na maioria dos casos, o computador em que o Tableau Desktop ou o Tableau Prep Builder está instalado e a rede executada já estão configurados para permitir o acesso necessário.Para obter mais informações sobre as portas usadas pelo Tableau, consulte [Portas do Tableau Services Manager](https://help.tableau.com/current/server-linux/pt-br/ports.htm).

#### Gerenciamento de licenças baseadas em logon com Tableau Cloud

![Um diagrama que mostra o processo de comunicação entre os componentes de licença e licenciamento para gerenciamento de licenças baseado em logon com o Tableau Cloud.](/tableau/current/pt-br/server-linux/pt-br/Img/virtual_desktop_online_lblm.png)

#### Gerenciamento de licenças baseadas em logon com Tableau Server

![Um diagrama mostrando o processo de comunicação entre os componentes de licença e licenciamento para gerenciamento de licenças baseado em logon com o Tableau Server.](/tableau/current/pt-br/server-linux/pt-br/Img/virtual_desktop_server_lblm.png)

1. Você instala o Tableau Desktop ou o Tableau Prep Builder e seleciona **Ativar com as credenciais**.Você entra no site do Tableau Cloud ou do Tableau Server.
2. O Tableau Cloud ou o Tableau Server verifica se você é um Creator.Se não for o Creator, você receberá um erro.Se for o Creator, o Tableau Cloud ou o Tableau Server se comunica com o serviço ATR.
3. O serviço ATR retorna uma concessão ATR para o Tableau Cloud ou o Tableau Server.
4. O Tableau Cloud ou o Tableau Server fornece uma concessão ATR para o Tableau Desktop ou o Tableau Prep Builder para finalizar a ativação.

## Usar gerenciamento de licenças baseadas em logon

Para usar o gerenciamento de licenças baseado em logon, é necessário utilizar o Tableau Cloud ou instalar o Tableau Server e ativá-lo com uma chave do produto habilitada para gerenciamento de licenças baseadas em logon.O usuário final precisa ser atribuído à função Creator em qualquer um Tableau Cloud ou Tableau Server, e esse usuário precisará instalar Tableau Desktop.Embora o usuário possa ativar Tableau Desktop em até dois computadores, apenas uma licença Creator precisa ser alocada.

**Observação**: a partir do Tableau Server versão 2023.1, o LBLM é compatível com implantações offline.Para implantar o Tableau Server com LBLM habilitado, você deve configurar o Tableau Server para usar o serviço Authorization-To-Run (ATR).Para obter mais informações, consulte [Ativar o Tableau Server off-line](https://help.tableau.com/current/server-linux/pt-br/activate_off.htm).

### Etapa 1: instalar o Tableau Server

Se você já tiver o Tableau Server instalado, pule para a [(Opcional) Etapa 2: alterar as configurações de gerenciamento de licenças baseado em logon](#Step_2).Caso contrário, você precisará instalar o Tableau Server:

1. Consulte o capítulo [Implantar](https://help.tableau.com/current/server-linux/pt-br/install.htm) para instalar o Tableau Server.
2. Durante a ativação, você deve inserir uma chave do produto do Tableau Server que seja compatível com a assinatura baseada em função e ao gerenciamento de licenças baseadas em logon.
3. Adicione usuários ao Tableau Server e defina-os a uma das três funções Creator de Administrador de servidor, Creator de administrador de site ou Creator.Isso atribui uma licença Creator a esses usuários no Tableau Server.Para obter mais informações, consulte [Definir funções dos usuários no site](https://help.tableau.com/current/server-linux/pt-br/users_site_roles.htm).

> [!IMPORTANT]
> 
> **Importante:** se você usando clientes conectados e o gerenciamento de licenças baseadas em logon, não [desabilite a autenticação automática do cliente](https://help.tableau.com/current/server-linux/pt-br/devices_connected_credentials.htm).Além disso, não saia do Tableau Server usando interface do usuário de desktop conectada após a habilitação do gerenciamento de licenças baseadas em logon.Por outro lado, gerenciamento de licenças baseadas em logon não pode atualizar automaticamente a ativação da licença ou fornecer dados atuais para o relatório de uso do LBLM no Tableau Server ou Tableau Cloud.Para obter mais informações sobre o desktop conectado, consulte [Manter o Tableau Desktop conectado ao Tableau Server ou Online](https://help.tableau.com/current/pro/desktop/pt-br/sign_in_server.htm#automatically-keep-tableau-desktop-connected-to-tableau-server-or-online).

### (Opcional) Etapa 2: alterar as configurações de gerenciamento de licenças baseado em logon

O Gerenciamento de licenças baseadas em logon está habilitado por padrão para Tableau Cloud, Tableau Server e Tableau Desktop.No entanto, você pode mudar algumas definições de gerenciamento de licenças baseadas em logon.

Desabilitar o gerenciamento de licenças baseadas em logon no Tableau Server

Embora gerenciamento de licenças baseadas em logon seja o método preferido de ativação para Tableau Desktop e Tableau Prep Builder, você pode ter instalações do Tableau Server em sua organização usadas para testes que não precisam usar o gerenciamento de licenças baseadas em logon.No Tableau Server, use o utilitário de linha de comando do Tableau Services Manager (TSM) para desativar o gerenciamento de licenças baseadas em logon.

Para desativar o gerenciamento de licenças baseadas em logon, em um prompt de comando, digite:

`tsm configuration set -k licensing.login_based_license_management.enabled -v false`

`tsm pending-changes apply`

Altere as configurações do gerenciamento de licenças baseadas em logon no Tableau Desktop ou no Tableau Prep Builder durante a instalação

Para alterar as configurações do gerenciamento de licenças baseadas em logon na linha de comando, você pode executar o arquivo .exe do instalador na linha de comando do computador como administrador.Caso precise extrair os arquivos .msi, siga as instruções para [Extrair e executar o instalador (MSI) do Windows](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_automate.htm#msi).

Para usar uma duração diferente do padrão de 14 dias/1.209.600 segundos, inclua o switch `ATRREQUESTEDDURATIONSECONDS`.Por exemplo:

`tableauDesktop-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 ATRREQUESTEDDURATIONSECONDS=43200`

Você deve executar o comando do diretório em que o arquivo .exe está localizado ou especificar um caminho completo para o local do arquivo .exe no computador.Não execute o programa de instalação em um diretório compartilhado na sua rede.Em vez disso, baixe o arquivo .exe em um diretório no computador onde a instalação está em execução.

O exemplo a seguir mostra o comando do instalador do Windows que desabilita o gerenciamento de licenças baseadas em logon:

`tableauDesktop-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 LBLM=disabled`

ou

`tableauPrepBuilder-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 LBLM=disabled`

Para definir a URL padrão para o Tableau Server que você deseja que os usuários usem para ativação ao utilizar o gerenciamento de licenças baseadas em logon, adicione a opção `ACTIVATIONSERVER` ou `WorkGroupServer`.

Para atualizar o exe:

`tableauDesktop-64bit-2021-4-0.exe /quiet /norestart ACCEPTEULA=1 ACTIVATIONSERVER=http://<tableau_server_url>`

Para atualizar o registro:

`reg.exe add HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau 2024.2\Settings /f /v WorkGroupServer /d https://<tableau_server_url>`

**Observação:** a opção `ACTIVATIONSERVER` destina-se apenas à ativação pela primeira vez.Se você tiver feito login anteriormente nesta versão do Tableau, use a opção `WorkGroupServer` (Windows) ou `WorkgroupServer` (macOS).Por exemplo, se estiver usando o Tableau Desktop no Windows e já fez logon com sucesso, você não pode usar a opção `WorkGroupServer` para especificar um servidor de ativação.No Tableau Desktop para macOS, você pode usar a opção `WorkgroupServer`.No macOS, essa opção diferencia maiúsculas de minúsculas e usa um "g" minúsculo.

Altere o gerenciamento de licenças baseadas em logon no Tableau Desktop editando o registro

Se o Tableau Desktop já estiver instalado, você pode alterar as configurações do gerenciamento de licenças baseadas em logon, editando o registro do Windows.

Para desativar o gerenciamento de licenças baseadas em logon:

`reg.exe add HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\ATR /f /v LBLM /d disabled`

Para tornar o gerenciamento de licenças baseadas em logon a única opção de logon:

`reg.exe add HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\ATR /f /v LBLM /d required`

Ou você pode ativar, desativar ou tornar obrigatório o gerenciamento de licenças baseadas em logon, editando o registro:

1. Como administrador do computador que executa o Tableau Desktop, faça um backup do arquivo de registro antes de alterá-lo.
2. Edite o registro e, em `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau`, localize a colmeia chamada ATR e modifique o valor LBLM para refletir a configuração desejada:
    
    1. Nome: LBLM.
    2. Dados: ativado, desativado ou obrigatório.
3. Reinicie o Tableau para que as alterações tenham efeito.

Altere as configurações do gerenciamento de licenças baseadas em logon no Tableau Desktop no macOS

Para alterar as configurações do gerenciamento de licenças baseadas em logon no macOS, execute os comandos a seguir em uma janela de terminal para atualizar o arquivo de preferências e instale ou reinicie o Tableau Desktop.

Para desativar o gerenciamento de licenças baseadas em logon:

`sudo defaults write /Library/Preferences/com.tableau.ATR LBLM "disabled"`

Para tornar o gerenciamento de licenças baseadas em logon a única opção de logon:

`sudo defaults write /Library/Preferences/com.tableau.ATR LBLM "required"`

Para definir a URL padrão do Tableau Server que você deseja que os usuários usem para ativação ao usar o gerenciamento de licenças baseadas em logon no macOS.

Ativação pela primeira vez:

`sudo defaults write /Library/Preferences/com.tableau.ATR LBLM "required"`

Ativações subsequents:

`sudo defaults write /Library/Preferences/com.tableau.Tableau-<version> Settings.WorkgroupServer "https://<tableau_server_url>"`

**Observação:** no Tableau Desktop para macOS, você pode usar a opção `WorkgroupServer`.No macOS, essa opção diferencia maiúsculas de minúsculas e usa um "g" minúsculo.

#### Configurações do Gerenciamento de licenças baseadas em logon

Você usa as seguintes configurações para alterar o gerenciamento de licenças baseadas em logon, definir a duração do ATR e definir a URL do servidor de ativação.

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 154px;"><col style="width: 155px;"><col style="width: 587px;"></colgroup><tbody><tr><td><b>Configuração</b></td><td><b>Valor</b></td><td><b>Descrição</b></td></tr><tr><td><code>LBLM</code></td><td>ativado, desativado ou obrigatório</td><td><p>Definidas como <code>enabled</code> (o padrão), as telas de licenciamento apresentarão as duas opções para ativação (chave do produto ou credenciais).</p><p>Definido como <code>disabled</code>, o <span class="mc-variable Variables.IBA_lowercase variable">gerenciamento de licenças baseadas em logon</span> não aparecerá nas telas de licenciamento.</p><p>Definido como <code>required</code>, o <span class="mc-variable Variables.IBA_lowercase variable">gerenciamento de licenças baseadas em logon</span> é a única maneira de ativar o <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> (quando a tela de licenciamento for exibida, ele oferecerá apenas a opção de credenciais para ativação).</p><p class="note"><b>Observação:</b> quando o <code>LBLM</code> é definido como habilitado ou obrigatório, o relatório também é habilitado.</p></td></tr><tr><td><code>ATRREQUESTEDDURATIONSECONDS</code></td><td>1209600</td><td><p>Define a autorização para executar a duração (ATR) (em segundos), que é o tempo que uma instância do <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> e Tableau Prep Builder está autorizada a executar.O padrão é de 1209600 segundos (14 dias).Não use vírgulas como separadores no valor.</p></td></tr><tr><td><code>ACTIVATIONSERVER</code></td><td><p>http://&lt;tableau_server_url&gt;</p></td><td>Para a ativação pela primeira vez, define a URL padrão do <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> que você deseja que os usuários usem para ativação.</td></tr><tr><td><code>WorkGroupServer</code> (Windows)<code>WorkgroupServer</code> (Mac OS)</td><td><p>http://&lt;tableau_server_url&gt;</p></td><td><p>Para atualizações no registro do Windows ou plist do macOS, defina a URL padrão para o <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> que você deseja que os usuários usem para ativação.</p><p class="note"><b>Observação:</b> no <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> no macOS, você usaria a opção WorkgroupServer.No macOS, essa opção diferencia maiúsculas de minúsculas e usa um "g" minúsculo.</p></td></tr><tr><td><code>REPORTINGFREQUENCYSECONDS</code></td><td>3600</td><td>Define o padrão (em segundos) para a frequência com que o relatório do <span class="mc-variable Variables.IBA_lowercase variable">gerenciamento de licenças baseadas em logon</span> é enviado para o <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> ou o <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>.A configuração mínima é de 60 segundos, e o padrão é de 3600 segundos (uma hora).Altere esta configuração para reduzir a carga ou no <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> ou reduzir o tráfego da rede.Não importa qual seja a duração do contrato de locação (ATR) de autorização para execução, o <code>REPORTINGFREQUENCYSECONDS</code> define o intervalo de tempo para o qual o cliente do <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ou <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span> relata as ativações do <span class="mc-variable Variables.IBA_lowercase variable">gerenciamento de licenças baseadas em logon</span> de volta para <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> ou <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>.</td></tr></tbody></table>

Configuração adicional para implantações virtuais

O Tableau Desktop e o Tableau Prep Builder entram em contato periodicamente com o Tableau Cloud ou com o Tableau Server para verificar se a execução do Tableau está autorizada, com base na licença.Em seguida, o Tableau Cloud ou o Tableau Server entra em contato com o serviço ATR para verificar a licença e a duração da janela de autorização.

Ao configurar uma implantação virtual (não persistente) do Tableau Desktop ou do Tableau Prep Builder, a duração deve ser definida como um dos valores mais baixos, como 4 ou 8 horas, para evitar uma mensagem de erro de ativação por uso excessivo.Após o retorno da máquina virtual (VM), o serviço ATR lidará com o monitoramento de ativação.

Os seguintes sinalizadores devem ser usados em uma imagem de origem, antes da publicação do Tableau Desktop para os usuários finais.Cada usuário final ativará o software fazendo logon no Tableau Server ou no Tableau Cloud com cada nova VM entregue.Uma chave do produto não precisa ser inserida se o usuário final for um Tableau Creator no Tableau Server ou no Tableau Cloud.

Se estiver usando o gerenciamento de licenças baseadas em logon para o Tableau Desktop ou para o Tableau Prep Builder em uma VM, talvez você receba uma mensagem de erro afirmando que suas informações de licença foram alteradas, sempre que iniciar uma nova VM para o Tableau Desktop ou para o Tableau Prep Builder.Esse erro força uma reinicialização, que solicita que você ative o Tableau Desktop novamente.Esse erro ocorre porque o serviço ATR envia um novo token que não corresponde ao cache de licença.

#### Microsoft Windows

Para evitar que o erro ocorra no Microsoft Windows, você pode usar as opções `SYNCHRONOUSLICENSECHECK` e `SILENTLYREGISTERUSER` com o instalador do Windows.Por exemplo:

`tableau-setup-std-tableau-2024 SYNCHRONOUSLICENSECHECK="true" SILENTLYREGISTERUSER="true" ATRREQUESTEDDURATIONSECONDS=14400`

ou

`tableauDesktop-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 ATRREQUESTEDDURATIONSECONDS=14400 ACTIVATIONSERVER=http://<tableau_server_url> SYNCHRONOUSLICENSECHECK="true" SILENTLYREGISTERUSER="true"`

Se Tableau Prep Builder e Tableau Desktop estiverem sendo entregues em um Desktop virtual, `ATRREQUESTEDDURATIONSECONDS` só precisa ser definido durante a instalação do Tableau Desktop.No entanto, se você planeja instalar o Tableau Prep Builder como autônomo, precisará definir `ATRREQUESTEDDURATIONSECONDS` durante a instalação do Tableau Prep Builder.

Ou você pode editar as seguintes chaves do registro na imagem de origem:

`Reg key path: HKLM\SOFTWARE\Tableau\<Tableau version>\Settings\`

`Reg key (String value, need to set to true to make that feature enabled)`

`SynchronousLicenseCheck`

`SilentlyRegisterUser`

#### macOS

Para evitar que o erro ocorra no macOS, execute o seguinte comando para definir o sinalizador `LicenseCache.Desktop` para `'false'` .

`sudo defaults write ~/Library/Preferences/com.tableau.Tableau-<version>.plist LicenseCache.Desktop false`

### (Opcional) Etapa 3: alterar a duração da autorização para executar (ATR)

As configurações padrão do gerenciamento de licenças baseadas em logon para a duração de autorização para execução (ATR) são apropriadas para a maioria dos ambientes, mas você pode alterá-las, se necessário.O Gerenciamento de licenças baseadas em logon usa a duração padrão da autorização para executar (ATR) de 1.209.600 segundos (14 dias), que é o período que uma instância do Tableau Desktop e do Tableau Prep Builder está autorizada a executar.Isso significa que após a autorização inicial, você poderia usar o Tableau sem qualquer conexão de rede por 14 dias, antes de expirar a ativação.

O valor de duração padrão do gerenciamento de licenças baseadas em logon não é apropriado para fornecer uma solução de entrega de VM não persistente aos usuários finais.A duração do ATR deve ser reduzida para 4 ou 12 horas, dependendo do uso da VM.Quando uma nova VM for entregue a um usuário final, uma nova autorização para executar o token será criada.Quando a VM é retornada, esse token também é retornado e pode ser usado na autorização para executar a solicitação da nova VM.

**Observação:** o gerenciamento de licenças baseadas em logon usa a hierarquia a seguir ao determinar a duração de ATR.

1. **Serviço ATR** – Estabelece as durações de ATR mínima (4 horas/14400 segundos) e máxima (90 dias/7776000 segundos) aplicáveis a todos os usuários/instalações.Especifica a duração padrão de ATR (14 dias/1209600 segundos) se nada for especificado pelo Tableau Server ou pelo Tableau Desktop.
2. **Tableau Server** - opcionalmente, é possível especificar uma duração de ATR máxima (`licensing.login_based_license_management.max_requested_duration_seconds` or `licensing.login_based_license_management.default_requested_duration_seconds`) para todas as instalações do Tableau Desktop.Usando essas configurações de duração do ATR, você pode definir globalmente a duração padrão do ATR e a duração máxima do ATR para todos os clientes do Tableau Desktop, o que elimina a necessidade de entrar individualmente em cada cliente do Tableau Desktop para definir a duração do ATR.A configuração máxima do Serviço ATR pode estar entre o mínimo de 4 horas (14.400 segundos) e o máximo de 180 dias (15.552.000 segundos).
3. **Tableau Desktop** – opcionalmente, é possível especificar a duração de ATR (`ATRREQUESTEDDURATIONSECONDS`) para o computador em que está instalado.Se necessário, você pode alterar a duração padrão do ATR (14 dias/1209600 segundos) para uma configuração dentro do serviço de ATR mínimo (4 horas/14400 segundos) e máximo (90 dias/7776000 segundos).Essa duração de ATR local substitui todas as durações definidas pelo Serviço ATR ou pelo Tableau Server.No entanto, essa duração padrão de ATR não pode ser superior à duração máxima de ATR definida no Tableau Server.

Altere a duração ATR para Tableau Desktop ou Tableau Prep Builder usando Tableau Server

No Tableau Server, você usa a linha de comando do Tableau Services Manager (TSM) para definir a duração ATR.

Para definir a duração de ATR, em um prompt de comando, digite:

`tsm configuration set -k licensing.login_based_license_management.default_requested_duration_seconds -v <value in seconds>`

`tsm pending-changes apply`

Para definir a duração máxima de ATR, em um prompt de comando, digite:

`tsm configuration set -k licensing.login_based_license_management.max_requested_duration_seconds -v <value in seconds>`

`tsm pending-changes apply`

Altere a duração ATR no Tableau Desktop editando o registro

Para usar uma duração que não seja o padrão de 14 dias/1209600 segundos, atualize a configuração de registro `ATRRequestedDurationSeconds`.Por exemplo:

1. Como administrador do computador que executa o Tableau Desktop, faça um backup do arquivo de registro antes de alterá-lo.
2. Edite o registro e, em `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\ATR`, atualize o ATRRequestedDurationSeconds da seguinte forma (0 usa a configuração padrão):
    1. Nome: localize o valor de cadeia de caracteres chamado `ATRRequestedDurationSeconds`.
    2. Dados: atualize o tempo de duração em segundos.Por exemplo, adicione 43200 para definir uma duração de 12 horas.
3. Reinicie o Tableau para que as alterações tenham efeito.

Altere a duração ATR do Tableau Desktop no macOS

Para usar uma duração que não seja o padrão de 14 dias/1209600 segundos, inclua a configuração de preferência `ATRRequestedDurationSeconds`.Por exemplo:

`sudo defaults write /Library/Preferences/com.tableau.ATR ATRRequestedDurationSeconds -string "43200"`

### Etapa 4: ativar Tableau Desktop

1. Execute a configuração do Tableau Desktop.
2. A tela Ativar Tableau incluirá a opção Ativar ao fazer logon em um servidor.
    
    ![Janela de ativação da licença do Tableau.](/tableau/current/pt-br/server-linux/pt-br/Img/license_lblm.png)
3. Clique em Ativar ao fazer logon em um servidor e siga um destes procedimentos:
    
    - Se estiver usando o Tableau Cloud, clique no link do Tableau Cloud.
    - Se estiver usando o Tableau Server, insira a URL do Tableau Server e clique em Conectar.
    
    Quando solicitado, insira credenciais válidas para um usuário com uma assinatura de função Creator e clique em OK.

## Exibir uso de licenças baseadas em logon

Você pode visualizar o uso de licenças baseadas em logon no Tableau Cloud ou Tableau Server. O relatório mostra usuários, hosts, função do usuário, produto, versão, ativações, licenças de Creator em uso, licenças de Creator que não estão em uso e quando uma licença de Creator foi usada pela última vez. É possível exibir os dados dos últimos 30 dias até no máximo 183 dias.

Para visualizar a exibição administrativa de Uso de licença Gerenciamento de licenças baseadas em logon:

1. No Tableau Cloud ou Tableau Server, no painel de navegação, clique em Status do site.
    
    ![Página de status do site que exibe uma lista de painéis que monitoram a atividade do site.](/tableau/current/pt-br/server-linux/pt-br/Img/lblm.png)
2. Na página Status do site, clique em Uso de licenças baseadas em logon.
3. Opcional. Na tela do relatório, você pode alterar a janela de tempo para mostrar quando as licenças foram usadas pela última vez, filtrar ações, filtrar o nome do usuário e classificar por colunas.
    
    ![Exemplo de um relatório de uso de gerenciamento de licenças baseado em logon.](/tableau/current/pt-br/server-linux/pt-br/Img/lblm_usage_report.png)

## Solução de problemas

Você pode encontrar uma das seguintes mensagens de erro ao usar o gerenciamento de licenças baseadas em logon.Use as informações abaixo para resolver o problema.

### O Gerenciamento de licenças baseadas em logon não está habilitado no Tableau Server

Se o gerenciamento de licenças baseadas em logon estiver disponível como opção de ativação no Tableau Desktop, mas não estiver habilitado no Tableau Server ou se o Tableau Server não tiver uma licença apta do gerenciamento de licenças baseadas em logon, a seguinte mensagem de erro poderá ser exibida:

_O Gerenciamento de licenças baseadas em logon não está habilitado no servidor ao qual você se conectou.Selecione um servidor diferente para se conectar, use uma chave do produto para ativar a licença ou inicie uma avaliação para começar a trabalhar imediatamente._

Entre em contato com o administrador e certifique-se de que você esteja usando uma chave do produto do Tableau Server habilitada para gerenciamento de licenças baseada em login.Para verificar se você ativou a chave do produto apropriada, na interface de usuário da Web do TSM, clique em Configuração e, em seguida, clique em Licenciamento.Para obter orientação sobre como ativar licenças, consulte [tsm licenses activate](https://help.tableau.com/current/server-linux/pt-br/cli_licenses_tsm.htm#TSMActivate).O Gerenciamento de licenças baseadas em logon deve ser ativado por padrão, a menos que tenha sido anteriormente desativado pelo administrador do servidor.

### Gerenciamento de licenças baseadas em logon não está habilitado em Tableau Desktop

Se o gerenciamento de licenças baseadas em logon não estiver habilitado no Tableau Desktop, você não terá a opção de ativar o Tableau usando suas credenciais.

Se a opção do gerenciamento de licenças baseadas em logon tiver sido desativada durante a instalação ou com uma atualização, consulte [Etapa 2: Habilitar gerenciamento de licenças baseadas em logon](#Step_2).

### A data de expiração da chave do produto não muda após a compra de uma assinatura anual

Após adquirir uma renovação do Tableau Server, e o novo prazo de assinatura ser refletido no Tableau Server, pode levar até 24 horas para que a nova data de expiração apareça em Gerenciar chaves do produto no Tableau Desktop.

### Você não tem uma licença do Creator

Ao tentar ativar por meio do Tableau Desktop, a seguinte mensagem de erro pode ser exibida:

_Você não tem uma licença do Creator.Entre em contato com o administrador para obter uma._

Esse erro é exibido se você não foi designado a uma função do Creator.Se você pertence a vários sites do Tableau Cloud ou do Tableau Server, é necessário entrar no site onde tem a função Creator ao usar o gerenciamento de licenças baseadas em logon.Caso contrário, você receberá esse erro.

Para verificar se a chave do produto que você ativou no servidor inclui licenças de Creator, abra a interface de usuário da Web do TSM e clique em Configuração e, em seguida, clique em Licenciamento.

### Você ativou o número máximo de computadores

Ao tentar ativar por meio do Tableau Desktop, a seguinte mensagem de erro pode ser exibida:

_Você ativou o número máximo de vezes permitidas na sua conta do Tableau.Você deve aguardar a ativação da licença em outro computador pessoal expirar, antes de ativar o Tableau novamente._

Esse erro é exibido quando você ativou o Tableau em vários computadores com as mesmas credenciais de usuário do Creator e excedeu o número máximo de ativações.Aguarde até que o token para autorizar a execução (ATR) expire em um dos computadores atuais, antes de tentar ativar um novo computador.Se você estiver usando máquinas virtuais não persistentes (VMs), será possível diminuir a duração de ATR para evitar que esse erro ocorra novamente.

#### Encurtar a duração do token ATR para a ativação máxima

Se você encontrar esse erro de uso máximo ao usar uma implantação virtual não persistente, é possível encurtar a duração do ATR para 4 horas (14400) segundos para evitar o erro no futuro.Como alternativa, em vez de alterar a duração em uma área de trabalho individual, você pode definir a duração padrão no Tableau Serverpara afetar todos os usuários.

As etapas a seguir encurtam o aluguel em um computador previamente ativado com gerenciamento de licenças baseadas em logon que não será mais usado, a fim de liberar uma licença para ser ativada em um novo computador:

1. Abra um Prompt de comando como administrador em um computador com Tableau Desktop que não será mais usado.
2. Navegue até o diretório de binários do Tableau (\\bin), usando o seguinte comando.
    
    Windows: `cd Program Files\Tableau\Tableau <version>\bin`
    
    Mac: `cd /Applications/Tableau\ Desktop\ <version>.app/Contents/MacOS`
3. Execute o seguinte comando para definir a duração como 4 horas, em segundos (por exemplo, 14.400).
    
    Windows: `atrdiag.exe -setDuration 14400`
    
    Mac: `sudo ./atrdiag -setDuration 14400`
4. Exclua o token ATR anterior usando o seguinte comando:
    
    Windows: `atrdiag.exe -deleteAllATRs`
    
    Mac: `./atrdiag -deleteAllATRs`
5. Em seguida, substitua o token ATR existente.Abra o Tableau Desktop.O Tableau exibe a mensagem “Licença alterada”.Clique em Sair para fechar e reabrir automaticamenteTableau Desktop .
6. Na caixa de diálogo de registro, clique em Ativar e reative o Tableau Desktop através de Tableau Server usando o gerenciamento de licenças baseadas em logon, que substituirá o token existente.
7. Feche o Tableau Desktop e aguarde a duração de ATR passar (por exemplo, 4 horas) para que o token de ATR expire e libere uma licença de usuário.Não abra o Tableau Desktop antes que a duração do ATR tenha decorrido.Certifique-se de que a duração do ATR tenha decorrido.O token ATR TTL End deve mostrar uma data e hora no futuro (por exemplo, 4 horas a partir de agora).
    
    Windows: `atrdiag.exe`
    
    Mac: `./atrdiag`
8. Depois que o token ATR expirar e você conseguir fazer logon no Tableau Server em um novo computador.

#### Para retornar o computador pessoal a um estado não licenciado

1. Abra um prompt de comando como administrador.
2. Navegue até o diretório Binários do Tableau (\\bin), usando o seguinte comando:
    
    `cd Program Files\Tableau\Tableau <version>\bin`
3. Execute o seguinte comando:
    
    Windows: `atrdiag.exe –deleteAllATRs`
    
    Mac: `./atrdiag.exe –deleteAllATRs`

**Observação:** esta ação remove somente o token de ATR do computador pessoal.Isso não libera as licenças de usuário.A licença de usuário só é liberada depois que o token de ATR excluído expira.

### Suas credenciais do Tableau são inválidas

Ao tentar ativar por meio do Tableau Desktop, a seguinte mensagem de erro pode ser exibida:

_Suas credenciais do Tableau são inválidas.Entre em contato com o administrador para redefinir sua conta._

Este erro é exibido quando a licença Tableau não é reconhecida.Entre em contato com seu administrador.

### O relógio do computador não está sincronizado com a hora atual

Ao tentar ativar por meio do Tableau Desktop, a seguinte mensagem de erro pode ser exibida:

_O relógio do computador não está sincronizado com a hora atual.Sincronize o relógio do computador para a hora atual e tente ativar Tableau._

Esse erro é exibido quando o relógio do computador não está sincronizado com a hora atual.Sincronize o relógio do computador com um servidor de horário na Internet ou ative a sincronização automática de hora.

### Não é possível ativar com suas credenciais

Ao tentar ativar o Tableau, a seguinte mensagem de erro pode ser exibida:

_O Tableau Server não pode verificar suas informações de licenciamento pela Internet.Entre em contato com o administrador para verificar a conexão com a Internet._

Este erro é exibido quando a porta `atr.licensing.tableau.com:443` não está aberta em todos os nós do Servidor de aplicativos (VizPortal) ou você tem um proxy que não está configurado corretamente para encaminhar o tráfego para o servidor de licenciamento do Tableau.

Para diagnosticar a conectividade com o servidor de licenciamento do Tableau, cole a seguinte URL (`https://atr.licensing.tableau.com/_status/healthz`) em um navegador ou em um prompt de comando curl.