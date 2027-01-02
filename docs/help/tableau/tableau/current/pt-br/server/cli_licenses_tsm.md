---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64c0e58f858eb5621cb5ed968c82accd19dbcfc863823fae2d49d716fb76faaa
title: tsm licenses
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/cli_licenses_tsm.md
canonical_url: https://help.tableau.com/current/server/pt-br/cli_licenses_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a15a092947255eee0a1c2b074ff3124b8b8c5eed7c25e149eaad22e7fbb69a4
description: Reference for tsm licenses commands to activate, deactivate, and manage Tableau Server product keys.
---
[Pular para o conteúdo principal](#main-content)

# tsm licenses

É possível usar os comandos `tsm licenses` para gerenciar tarefas da licença do servidor, como ativar ou desativar uma chave do produto do Tableau Server on-line ou off-line e obter arquivos relacionados para ativação ou desativação off-line.

- [tsm licenses activate](#TSMActivate)
- [tsm licenses atr-configuration get](#TSMAtr-configuration-get)
- [tsm licenses atr-configuration set](#TSMAtr-configuration-set)
- [tsm licenses deactivate](#TSMDeactivate)
- [tsm licenses get-offline-activation-file](#TSMActivateFile)
- [tsm licenses get-offline-deactivation-file](#TSMDeactivateFile)
- [tsm licenses list](#TSMLicenseList)
- [tsm licenses refresh](#TSMLicenseRefresh)

## tsm licenses activate

Ativa uma chave do produto do Tableau Server.

Se o computador onde estiver executando o Tableau Server tiver sido configurado para se conectar à Internet por meio de um proxy de encaminhamento, siga o procedimento no tópico, [Configurar operações da chave do produto com proxy de encaminhamento](https://help.tableau.com/current/server/pt-br/activate_proxy.htm), antes de command.

### Sinopse

`tsm licenses activate --license-key <product-key> [global options]`

### Opções

\-f, --license-file <file.tlf>

Obrigatório ao fazer ativação off-line.

Especifica o arquivo de licença (<file>.tlf) usado para a ativação off-line.

\-k, --license-key <product-key>

Obrigatório ao ativar uma chave do produto válida.

Especifica a chave do produto a ser usada para a ativação on-line.

\-t, --trial

**Observação**: essa opção está disponível apenas nas versões anteriores a 2023.3.0. Para licenciamento de avaliação com versões posteriores, entre em contato com o representante da sua conta.

Obrigatório ao ativar uma licença de avaliação.

Ativa uma licença de avaliação gratuita.

## tsm licenses atr-configuration get

Exibir a duração da ATR (Server) de autenticação a execução. A duração da ATR é o tempo que o Tableau Server está autorizado a executar antes que a licença seja renovada.

### Sinopse

`tsm licenses atr-configuration get --duration [global options]`

### Opções

\--duration

Exibe a ATR (autenticação para execução atual) em segundos. Por exemplo, 432000 (5 dias).

## tsm licenses atr-configuration set

Define a duração da ATR (Server) de autenticação a execução. A duração da ATR é o tempo que o Tableau Server está autorizado a executar antes que a licença seja renovada.

### Sinopse

`tsm licenses atr-configuration set --duration <duration_in_seconds> [global options]`

### Opções

\--duration <duration\_in\_seconds>

Define a duração da autorização para execução (ATR) (em segundos). Por exemplo, 432000 (5 dias).

## tsm licenses deactivate

Desativa uma chave do produto do Tableau Server, on-line ou off-line.

Se o computador onde estiver executando o Tableau Server tiver sido configurado para se conectar à Internet por meio de um proxy de encaminhamento, siga o procedimento no tópico, [Configurar operações da chave do produto com proxy de encaminhamento](https://help.tableau.com/current/server/pt-br/activate_proxy.htm), antes de command.

### Sinopse

`tsm licenses deactivate --license-key <product-key> [global options]`

### Opções

\-f, --license-file <return\_file.tlr>

Obrigatório ao fazer a desativação off-line.

Especifica o arquivo de licença (<file>.tlf) usado para a desativação off-line.

\-k, --license-key <product-key>

Obrigatório ao desativar uma chave do produto.

Especifica a chave do produto a ser usada para a desativação on-line.

## tsm licenses get-offline-activation-file

Gera um arquivo de ativação off-line para usar em uma ativação off-line do Tableau Server. Para saber mais, consulte [Ativar o Tableau Server off-line](https://help.tableau.com/current/server/pt-br/activate_off.htm).

**Observação:** você só pode ativar uma chave de produto por vez, a menos que esteja usando o Server ATR. Com o Server ATR, você pode fornecer uma lista delimitada por vírgulas de chaves de produto no arquivo de ativação offline para ativar simultaneamente várias chaves de produto.

### Sinopse

`tsm licenses get-offline-activation-file --license-key <product-key> --output-dir <path> [global options]`

### Opções

\-k, --license-key <product-key>

Obrigatório.

Especifica a chave do produto a ser usada para a ativação off-line.

\-o, --output-dir <path>

Obrigatório.

A localização em que o arquivo de ativação off-line deve ser salvo. Este local deve existir.

## tsm licenses get-offline-deactivation-file

Gera um arquivo de desativação off-line para usar em uma desativação off-line do Tableau Server. Para saber mais, consulte [Desativar o Tableau Server offline](https://help.tableau.com/current/server/pt-br/deactivate_off.htm).

### Sinopse

`tsm licenses get-offline-deactivation-file --license-key <product-key> --output-dir <path> [global options]`

### Opções

\-k, --license-key <product-key>

Obrigatório.

Especifica a chave do produto a ser usada para a desativação off-line.

\-o, --output-dir <path>

Obrigatório.

A localização existente em que o arquivo de desativação off-line deve ser salvo.

## tsm licenses list

Lista licenças ativadas na implantação do Tableau Server.

Por exemplo, um servidor com cinco licenças Creator (Criador), cinco licenças Explorer (Explorador), 100 licenças Viewer (Visualizador) e Data Management forneceria uma saída de comando semelhante a seguinte:

![Lista de quatro licenças do Tableau e detalhes sobre suas datas de expiração.](/tableau/current/pt-br/server/pt-br/Img/license_list.png)

Os seguintes campos retornam:

- **CHAVE:** uma cadeia de 16 caracteres globalmente exclusiva que identifica a licença.
- **TIPO:** descreve o tipo de licença
    - Prazo: as licenças com prazo mapeiam para um cronograma de assinatura e devem ser renovadas. A data de validade está listada no campo LIC EXP.
    - Perpétua: as licenças perpétuas são compradas uma vez e não precisam ser renovadas, mas devem ser atualizadas para atualizar o MAINT EXP ou a data de expiração da manutenção.
    - Principais: as licenças principais são licenças que mapeiam a quantidade de núcleos nos computadores que executam serviços específicos do Tableau Server. O licenciamento principal permite o acesso de um usuário convidado a exibições no servidor ou inseridas a outros servidores da Web. As licenças principais também permitem usuários ilimitados Explorer (Explorador) e Viewer (Visualizador).
- **CREATOR:** a quantidade de licenças Creator (Criador) emitidas para a implantação do Tableau Server.
- **EXPLORER:** a quantidade de licenças Explorer (Explorador) emitidas para a implantação do Tableau Server.
- **VIEWER:** a quantidade de licenças Viewer (Visualizador) emitidas para a implantação do Tableau Server.
- **GERENCIAMENTO DE DADOS**: o Tableau Server é licenciado com Data Management (`True` /`False`). Consulte [Sobre Data Management](https://help.tableau.com/current/server/pt-br/dm_overview.htm).
- **ACESSO DE CONVIDADO**: o Tableau Server é licenciado para um usuário convidado. Consulte [Usuário Convidado](https://help.tableau.com/current/server/pt-br/users_guest.htm). A capacidade de aproveitar um usuário convidado requer licenciamento principal. Veja o campo TYPE.
- **LIC EXP**: a data de expiração da licença e que o Tableau Server deixará de funcionar. As licenças com prazo expiram. Veja o campo TYPE. Visite o [Portal do Cliente](https://customer.tableausoftware.com/) do Tableau para atualizar as licenças.
- **MAINT EXP**: aplica-se apenas a licenças perpétuas antigas (TYPE = Perpétua). Para licenças com prazo, este campo exibirá `N/A`. MAINT EXP exibe a data em que expira o contrato de manutenção da implantação Tableau Server. Para atualizar a chave de manutenção da licença, consulte [Atualizar data de expiração e atributos da chave do produto](https://help.tableau.com/current/server/pt-br/license_refresh.htm). Visite o [Portal do Cliente](https://customer.tableausoftware.com/) do Tableau para ver o histórico de compras de manutenção e comprar uma manutenção adicional.
- **UPDATABLE**: especifica se a licença é uma licença de assinatura updatable (`True`/`False`.
- **LBLM**: especifica se o gerenciamento de licenças baseado em login (LBLM) está ativado para a implantação do Tableau Server (`True`/ /`False`). Quando habilitado, o LBLM permite que os usuários façam logon no Tableau Server para licenciar sua instância do Tableau Desktop ou Prep, em vez de inserir uma chave de produto. Para obter mais informações sobre LBLM, consulte [Gerenciamento de licenças baseadas em logon](https://help.tableau.com/current/server/pt-br/license_lblm.htm).
- **SERVER MANAGEMENT**: o Tableau Server é licenciado para Advanced Management (Server Management Add-on) (`True`/`False`). Para obter mais informações sobre o Advanced Management, consulte [Sobre o Tableau Advanced Management no Tableau Server](https://help.tableau.com/current/server/pt-br/itm_intro.htm).

### Sinopse

`tsm licenses list [global options]`

## tsm licenses refresh

Atualiza a data de vencimento da manutenção de todas as chaves de produto no Tableau Server.

Se o computador onde estiver executando o Tableau Server tiver sido configurado para se conectar à Internet por meio de um proxy de encaminhamento, siga o procedimento no tópico, [Configurar operações da chave do produto com proxy de encaminhamento](https://help.tableau.com/current/server/pt-br/activate_proxy.htm), antes de command.

### Sinopse

`tsm licenses refresh [global options]`

## Opções globais

\-h, --help

Opcional.

Exibir a ajuda do comando.

\-p, --password <senha>

Obrigatório, com `-u` ou `--username` se não tiver sessões ativas.

Especificar a senha do usuário especificado no `-u` ou `--username`.

Se a senha tiver espaços ou caracteres especiais, coloque-a entre aspas:

`--password "my password"`

\-s, --server https://<hostname>:8850

Opcional.

Usar o endereço definido para o Gerenciador de serviços do Tableau. A URL deve começar com `https`, incluir a porta 8850 e usar o nome do servidor, não o endereço IP. Por exemplo, `https://<tsm_hostname>:8850`. Se nenhum servidor for especificado, o `https://<localhost | dnsname>:8850` é considerado.

\--trust-admin-controller-cert

Opcional.

Use este sinalizador para confiar no certificado autoassinado do controlador TSM. Para obter mais informações sobre confiança de certificado e conexões CLI, consulte [Conexão de clientes do TSM](https://help.tableau.com/current/server/pt-br/tsm_overview.htm#Connecti).

\-u, --username <usuário>

Obrigatório se nenhuma sessão estiver ativa, com `-p` ou `--password`.

Especificar uma conta de usuário. Se não incluir essa opção, o comando é executado usando as credenciais de logon.