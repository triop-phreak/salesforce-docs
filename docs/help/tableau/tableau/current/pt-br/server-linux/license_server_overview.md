---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 729d5967fe677a857b997ef79ef673f909c6e7c522b485bccc0ee9d46297b651
title: Visão geral do licenciamento
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/license_server_overview.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/license_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d5fd3220b944c331bceadf192a90540a998cc228c1419dcc2f64c3317750eb4
description: Overview of Tableau Server licensing, activation, and deactivation.
---
[Pular para o conteúdo principal](#main-content)

# Visão geral do licenciamento

Uma importante função administrativa em uma implantação do Tableau Server é o administrador do portal do Tableau. O administrador do portal gerencia o licenciamento e as chaves associadas para a implantação do Tableau. Como administrador do portal, o primeiro passo é comprar licenças no [Portal do cliente do Tableau](http://customer.tableausoftware.com/). Quando comprar as licenças, o portal retornará as chaves do produto correspondentes. Para renovar a licença, visite a página na Web [Renovação do Tableau.](https://www.tableau.com/pt-br/support/renew)

O Tableau tem uma série de produtos (Desktop, Server, Prep Builder, e muito mais). Cada um dos produtos do Tableau exige a ativação das licenças ao atualizar o software do Tableau com as chaves do produto que são compradas e armazenadas no Portal do cliente do Tableau. Como o administrador que tem a tarefa de ativar licenças do Tableau, é importante entender a relação entre licenças e chaves. Consulte [Conhecer os modelos de licença e as chaves do produto](https://help.tableau.com/current/server-linux/pt-br/license_product_keys.htm).

## Ativação

Ativação é o processo de fazer upload e salvar as chaves do produto do Tableau no Tableau Server. Esta operação é feita com o Tableau Services Manager (TSM). O TSM é uma ferramenta que faz alterações no sistema operacional local e no sistema de arquivos e, portanto, requer acesso administrativo ao computador local. Um administrador do TSM requer permissões e acesso diferentes do administrador do Tableau Server, que é a função administrativa para a operação diária de tarefas do Tableau Server, como adicionar usuários, sites, gerenciar projetos e permissões etc. Consulte[Funções administrativas](https://help.tableau.com/current/server-linux/pt-br/admin.htm#Admin) para obter mais informações sobre as várias funções administrativas do Tableau Server.

Os tópicos a seguir descrevem como se conectar ao TSM:

- [Fazer logon na interface do usuário na Web do Tableau Services Manager](https://help.tableau.com/current/server-linux/pt-br/sign_in_tsm.htm)
- [Referência da linha de comando tsm](https://help.tableau.com/current/server-linux/pt-br/tsm.htm)

### Ativação on-line

Se a instalação do Tableau Server for capaz de se comunicar com a internet, recomendamos usar o método de ativação on-line padrão.

- Para saber como ativar durante o processo de instalação, consulte [Ativar e registrar o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/activate.htm).
- Para saber como ativar as chaves do produto depois de atualizar a assinatura, consulte [Atualizar data de expiração e atributos da chave do produto](https://help.tableau.com/current/server-linux/pt-br/license_refresh.htm).
- Para saber como ativar as chaves do produto depois de adicionar novos recursos ou licenças de usuário comprados, consulte [Adicionar capacidade ao Tableau Server](https://help.tableau.com/current/server-linux/pt-br/capacity_add.htm).

### Ativação off-line

Se o Tableau Server estiver em execução em um ambiente off-line, onde não é possível acessar os servidores de licença do Tableau na Internet, ative as licenças de acordo com o processo de ativação off-line do Tableau:

- Para entender como ativar off-line, consulte [Ativar o Tableau Server off-line](https://help.tableau.com/current/server-linux/pt-br/activate_off.htm).
- Para entender como desativar uma chave do produto que você ativou usando a ativação offline, consulte [Desativar o Tableau Server offline](https://help.tableau.com/current/server-linux/pt-br/deactivate_off.htm) .

### Ativação perdida

Em alguns casos, as ativações de licença podem falhar após a ativação da licença. Essas falhas podem ocorrer devido a falhas de conexão com processos locais ou quando ocorre uma alteração na configuração de VM ou hardware. Por exemplo, alterações de proxy, bloqueio de porta, alterações de rede ou alteração do hardware de uma máquina podem fazer com que a ativação do licenciamento falhe. Se o Tableau Server não puder verificar a licença, a operação poderá ser interrompida e o servidor estará em um estado "não licenciado".

Para visualizar as chaves do produto e o estado de licença do Tableau Server, execute `tsm licenses list` e `tsm status -v`.

Dependendo da chave do produto não verificada, o Tableau Server pode operar em um estado degradado até que a chave do produto esteja em um estado válido. Consulte [Solucionar problemas de licenciamento](https://help.tableau.com/current/server-linux/pt-br/unlicensed.htm).

### Desativar

Você pode ativar a mesma chave do produto do Tableau Server em até três ambientes. Isso permite testar o Tableau Server (por exemplo, em ambientes de área restrita ou de controle de qualidade), além de usar o Tableau na produção. Para maximizar as ativações, desative a chave do produto ao remover o Tableau Server de um computador ou feche uma VM, a menos que esteja reinstalando o Tableau no mesmo computador. Isso faz com que você possa usar a ativação em um computador diferente. Por exemplo, se você mover o Tableau Server de um computador para outro, desative a chave do produto e remova o Tableau do computador original. Ao instalar o Tableau no novo computador, você pode ativar a chave nele sem conflitos. Se você estiver removendo o Tableau Server para reinstalá-lo no mesmo computador, não precisará desativar a chave. O Tableau usará a chave quando reinstalado, a menos que um comando obliterate tenha sido executado com a opção "-l"

Consulte [Desativar a chave do produto](https://help.tableau.com/current/server-linux/pt-br/license_deactivate.htm).

### Licenciamento e máquinas virtuais (VMs) do Tableau Server

Se você executar o Tableau Server em VMs, localmente ou na nuvem, esteja ciente do potencial de complicações relacionadas ao licenciamento. Se você estiver simplesmente atualizando o Tableau Server na VM, não precisará fazer nenhuma ação extra relacionada ao licenciamento. Se você planeja clonar a VM para criar um novo ambiente de produção ou teste para atualizar, precisa desativar todas as licenças do Tableau Server antes da clonagem. Se não fizer isso, o novo ambiente de VM acabará tendo licenças não confiáveis e qualquer tentativa de atualização ou inicialização do Tableau Server falhará. Além disso, você pode acabar atingindo a quantidade máxima de ativações das licenças ao tentar ativar as chaves do produto na nova VM.

Para evitar problemas com o licenciamento em VMs, desative todas as licenças do Tableau antes de clonar uma VM ou permitir que ela seja permanentemente fechada.

## Gerenciamento de licenças baseadas em logon

O gerenciamento de licenças baseadas em logon ajuda a gerenciar o licenciamento de usuários com funções Creator (Criador) no Tableau Server e no Tableau Cloud. Usuários com funções Explorer ou Viewer não podem usar este recurso. Se estiver usando assinaturas baseadas em função com o Tableau Server ou o Tableau Cloud, poderá simplificar o gerenciamento de licenças usando o gerenciamento de licenças baseadas em logon para eliminar as chaves do produto do Tableau Desktop e do Tableau Prep Builder. Basta gerenciar uma ou mais chaves do produto do Tableau Server local ou, no caso do Tableau Cloud, não precisa gerenciar nenhuma chave do produto.

Consulte [Gerenciamento de licenças baseadas em logon](https://help.tableau.com/current/server-linux/pt-br/license_lblm.htm).

## Adicionar usuários

Cada usuário que acessa o recursos do Tableau Server deve estar licenciado.

- Para conhecer as funções e o licenciamento do usuário, consulte [Conhecer os modelos de licença e as chaves do produto](https://help.tableau.com/current/server-linux/pt-br/license_product_keys.htm).
- Para saber como adicionar usuários, consulte [Adicionar usuários ao Tableau Server](https://help.tableau.com/current/server-linux/pt-br/users_add.htm).
- Para saber como ativar as chaves do produto depois de adicionar novas licenças de usuário compradas, consulte [Adicionar capacidade ao Tableau Server](https://help.tableau.com/current/server-linux/pt-br/capacity_add.htm).