---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a05e2e3ba82b15e556fad4104f5365d5bbb769729e3fc09e42d738ca6b1cd0bf
title: "Etapa 1 (instalação existente): habilitar o Tableau Prep Conductor"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/prep_conductor_add_to_existing_install.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/prep_conductor_add_to_existing_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26de8e4d99b1d65cc1e8285a0f999f87fe2f6d8ddc1784c046589268cbd052f5
description: Enable Tableau Prep Conductor on an existing Tableau Server installation.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Etapa 1 (instalação existente): habilitar o Tableau Prep Conductor

Este tópico descreve como habilitar o Tableau Prep Conductor na instalação existente do Tableau Server.

O Tableau Prep Conductor é compatível somente com o Tableau Server versão 2019.1 ou posteriores. Se estiver usando o Tableau Server 2018.3 ou anteriores, primeiro atualize-o para a versão 2019.1 antes de habilitar o Tableau Prep Conductor na instalação do Tableau Server.

O Tableau Prep Conductor está licenciado por meio do Data Management de cada implantação, que está baseada em usuário ou núcleo. Uma implantação inclui uma instalação de produção licenciada do Tableau Server e instalações licenciadas de não produção do Tableau Server, que oferecem suporte à instalação de produção. Para obter mais informações sobre a implantação, consulte o [Guia de implantação do Tableau](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_welcome.htm).

Este tópico descreve como habilitar o Tableau Prep Conductor na instalação existente do Tableau Server.

## Antes de atualizar

### Preparar para a atualização:

- [Saiba antes de atualizar](https://help.tableau.com/current/server/pt-br/upgrade_know_before.htm)
- [Licenciamento do Tableau Prep Conductor](https://help.tableau.com/current/prep/pt-br/prep_conductor_licensing.htm)
- [Requisitos de hardware e recomendações do Tableau Server](https://help.tableau.com/current/server/pt-br/server_hardware_min.htm)

### Configurar gateway público

Se o Tableau Server estiver configurado com uma das seguintes opções:

- Balanceador de carga para distribuir solicitações entre gateways.
- Proxy reverso para autenticar solicitações de cliente externo (Internet) e descarregar a criptografia baseada em SSL.

Você deve definir as seguintes configurações de gateway público:

`tsm configuration set -k gateway.public.host -v <name>` (Essa deve ser a URL usada pelos usuários para acessar o Tableau Server)

`tsm configuration set -k gateway.public.port -v 443`

Para obter mais informações sobre a definição de configurações de gateway, consulte [Configuração de proxies para o Tableau Server](https://help.tableau.com/current/server/pt-br/proxy.htm#configure-tableau-server-to-work-with-a-reverse-proxy-server).

## Instalações do Tableau Server que usam licenças baseadas em usuário

A topologia recomendada para uma instalação de produção do Tableau Server é um nó dedicado para a execução de fluxos. Para obter mais informações, consulte [Requisitos mínimos de hardware e recomendações para o Tableau Server](https://help.tableau.com/current/server/pt-br/server_hardware_min.htm).

### Instalações de nó único do Tableau Server

Se tiver uma instalação do Tableau Server de nó único, é recomendável adicionar um segundo nó e dedicá-lo à execução de fluxos.

1. Execute a atualização na sua instalação atual do Tableau Server usando as informações dos tópicos abaixo:
    
    - [Windows](https://help.tableau.com/current/server/pt-br/upgrade.htm)
    - [Linux](https://help.tableau.com/current/server-linux/pt-br/upgrade.htm)
        
        Quando chegar à etapa **Ativar**, use as chaves do produto do Tableau Server para ativar o Tableau Server.
        
        Todas as chaves do produto estão disponíveis no [Portal do cliente](http://customer.tableau.com/).
2. Ao concluir a instalação, adicione a chave do produto do Data Management para habilitar o Tableau Prep Conductor no seu nó. As chaves do produto Data Management, assim como as outras chaves do servidor, estão disponíveis no [Portal do cliente](http://customer.tableau.com/).
    
    - Na interface da Web do Tableau Services Manager, clique em **Licenciamento** na guia **Configuração** e em **Ativar licença**.
    - Insira ou cole a nova chave do produto e clique em **Ativar**.
    - Na página **Registrar**, insira suas informações nos campos e clique em **Registrar**.
3. Você será solicitado a reiniciar o servidor. Reinicie o servidor e verifique se o Tableau Prep Conductor está habilitado e em execução.
    
    - Na interface da Web do Tableau Services Manager, clique na guia **Status** para ver o status. Se o Tableau Prep Conductor estiver habilitado e em execução, você o verá na lista de processos como **Ativo**. Se o Tableau Prep Conductor não estiver habilitado, você o verá na lista de processos, mas sem as informações de status.
        
        **Tableau Prep Conductor não habilitado:**
        
        ![A guia Status da interface da Web do Tableau Services Manager mostra que o Tableau Prep Conductor não está habilitado.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_TPC_disabled_singlenode.png)
        
        **Tableau Prep Conductor habilitado e em execução:**
        
        ![A guia Status da interface da Web do Tableau Services Manager mostra que o Tableau Prep Conductor está habilitado e em execução.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_TPC_enabled_singlenode.png)
4. Adicione um segundo nó à instalação do Tableau Server. O instalador habilitará determinados processos necessários, como o Controlador de cluster. Ative o Processador em segundo plano, pois ele é necessário para executar tarefas de fluxo agendadas. Ao habilitar o Processador em segundo plano, o instalador habilita automaticamente uma única instância do Processador de dados e do Tableau Prep Conductor no nó. Não adicione outros processos nesse nó.
5. Execute os comandos a seguir para dedicar este nó apenas a tarefas de fluxo. Para obter mais informações sobre as funções do nó, consulte [Funções do nó no Tableau Server](https://help.tableau.com/current/server/pt-br/server_node_roles.htm).
    
    - Obtenha a nodeID do seu nó dedicado para ver a lista de serviços em cada nó:
        
        `tsm topology list-nodes -v`.
    - Defina a função do nó dedicado usando a nodeID obtida ao executar o comando descrito acima:
        
        `tsm topology set-node-role -n <nodeID> -r flows`.
    - Aplique as alterações e reinicie o servidor:
        
        `tsm pending-changes apply`.
    - Revise o status para garantir que todos os processos estejam ativos, em execução e configurados corretamente:
        
        `tsm status -v`.

Você adicionou com sucesso o Tableau Prep Conductor à sua instalação do Tableau Server.

### Instalações de vários nós do Tableau Server

1. Execute a atualização na sua instalação atual do Tableau Server usando as informações dos tópicos abaixo:
    
    - [Windows](https://help.tableau.com/current/server/pt-br/upgrade.htm)
    - [Linux](https://help.tableau.com/current/server-linux/pt-br/upgrade.htm)
        
        Quando chegar à etapa **Ativar**, use as chaves do produto do Tableau Server para ativar o Tableau Server.
        
        Todas as chaves do produto estão disponíveis no [Portal do cliente](http://customer.tableau.com/).
2. Ao concluir a instalação, adicione a chave do produto do Data Management para habilitar o Tableau Prep Conductor. O Tableau Prep Conductor é habilitado automaticamente nos nós em que o Processador em segundo plano já está habilitado. As chaves do produto Data Management, assim como as outras chaves do servidor, estão disponíveis no [Portal do cliente](http://customer.tableau.com/).
    
    - Na interface da Web do Tableau Services Manager, clique em **Licenciamento** na guia **Configuração** e em **Ativar licença**.
    - Insira ou cole a nova chave do produto e clique em **Ativar**.
    - Na página **Registrar**, insira suas informações nos campos e clique em **Registrar**.
3. Você será solicitado a reiniciar o servidor. Reinicie o servidor e verifique se o Tableau Prep Conductor está habilitado e em execução.
    
    - Na interface da Web do Tableau Services Manager, clique na guia **Status** para ver o status de todos os processos. Se o Tableau Prep Conductor estiver habilitado e em execução, você o verá na lista de processos como **Ativo**. Se o Tableau Prep Conductor não estiver habilitado, você o verá na lista de processos, mas sem as informações de status.
        
        **Tableau Prep Conductor não habilitado:**
        
        ![A guia Status da interface da Web do Tableau Services Manager mostra que o Tableau Prep Conductor não está habilitado.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_TPC_disabled_multinode.png)
        
        **Tableau Prep Conductor habilitado e em execução:**
        
        ![A guia Status da interface da Web do Tableau Services Manager mostra que o Tableau Prep Conductor está habilitado e em execução.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_TPC_enabled_multinode.png)
4. Adicione um novo nó à instalação do Tableau Server. O instalador habilitará determinados processos necessários, como o Controlador de cluster. Ative o Processador em segundo plano, pois ele é necessário para executar tarefas de fluxo agendadas. Ao habilitar o Processador em segundo plano, o instalador habilita automaticamente uma única instância do Processador de dados e do Tableau Prep Conductor no nó. Não adicione outros processos nesse nó.
    
    **Observação:** o nó dedicado é contabilizado em relação à contagem total de ensemble do Serviço de coordenação. Talvez seja necessário implantar um Serviço de coordenação no novo nó, dependendo do número total de nós no cluster, incluindo o novo nó dedicado. Para obter mais informações, consulte [Implantar um ensemble do Serviço de coordenação](https://help.tableau.com/current/server/pt-br/distrib_ha_zk.htm).
5. Execute o comando a seguir para dedicar este nó apenas às operações relacionadas ao fluxo. Para obter mais informações sobre as funções do nó, consulte [Funções do nó no Tableau Server](https://help.tableau.com/current/server/pt-br/server_node_roles.htm).
    
    - Obtenha a nodeID do seu nó dedicado para ver a lista de serviços em cada nó:
    - `tsm topology list-nodes -v`.
    - Defina a função do nó dedicado usando a nodeID obtida ao executar o comando descrito acima:
    - `tsm topology set-node-role -n <nodeID> -r flows`.
    - Aplique as alterações e reinicie o servidor:
    - `tsm pending-changes apply`.
    - Revise o status para garantir que todos os processos estejam ativos, em execução e configurados corretamente:
    - `tsm status -v`.
6. Nesta etapa, você pode ter o Tableau Prep Conductor habilitado em outros nós. Por padrão, o Processador em segundo plano em um nó executa todos os tipos de tarefas, incluindo as de fluxo. Para isolar o Tableau Prep Conductor e as tarefas de fluxo apenas para nós específicos, é possível configurar os Processadores em segundo plano para executar um dos seguintes procedimentos:

- Executar somente tarefas de fluxo: `tsm topology set-node-role -n <nodeID> -r flows`.
- Executar todas as outras tarefas, exceto os fluxos: `tsm topology set-node-role -n <nodeID> -r no-flows`.

Você adicionou com sucesso o Tableau Prep Conductor à sua instalação do Tableau Server.

## Instalações do Tableau Server que usam licenças baseadas em núcleo

A topologia recomendada para uma instalação de produção do Tableau Server é um nó dedicado para a execução de fluxos. Para obter mais informações, consulte [Requisitos mínimos de hardware e recomendações para o Tableau Server](https://help.tableau.com/current/server/pt-br/server_hardware_min.htm).

O Data Management para licenças baseadas em núcleo inclui chaves do produto que habilitam o Tableau Prep Conductor para o Tableau Server, bem omo os núcleos do Tableau Prep Conductor que vêm em unidades de quatro. Os núcleos do Tableau Prep Conductor devem ser aplicados ao nó dedicado à execução de fluxos. Essas chaves do produto, assim como as outras chaves do servidor, estão disponíveis no [Portal do cliente](http://customer.tableau.com/).

Para saber mais sobre o licenciamento do Tableau Prep Conductor, consulte [Licenciamento do Tableau Prep Conductor para o Tableau Server](https://help.tableau.com/current/prep/pt-br/prep_conductor_licensing.htm).

### Instalações de nó único do Tableau Server

Se tiver uma instalação do Tableau Server de nó único, é recomendável adicionar um segundo nó e dedicá-lo à execução de fluxos.

1. Execute a atualização na sua instalação atual do Tableau Server usando as informações dos tópicos abaixo:
    
    - [Windows](https://help.tableau.com/current/server/pt-br/upgrade.htm)
    - [Linux](https://help.tableau.com/current/server-linux/pt-br/upgrade.htm)
2. Ative as chaves do produto. Isso habilitará o Tableau Prep Conductor nos nós em que o Processador em segundo plano já está habilitado. Quando você estiver usando o licenciamento baseado no núcleo, aplique tanto a chave do produto Data Management quanto a chave do produto Resource Core para a implantação do Tableau. A primeira chave permite que os fluxos sejam executados no Tableau Server, embora o Tableau Prep Conductor e a segunda chave adicionem os núcleos adicionais para os nós do Tableau Prep Conductor. Todas as chaves do produto estão disponíveis no [Portal do cliente](http://customer.tableau.com/).
    
    - Na interface da Web do Tableau Services Manager, clique em **Licenciamento** na guia **Configuração** e em **Ativar licença**.
    - Insira ou cole a nova chave do produto e clique em **Ativar**.
    - Na página **Registrar**, insira suas informações nos campos e clique em **Registrar**.
3. Você será solicitado a reiniciar o servidor. Reinicie o servidor e verifique se o Tableau Prep Conductor está habilitado e em execução.
    
    - Na interface da Web do Tableau Services Manager, clique na guia **Status** para ver o status. Se o Tableau Prep Conductor estiver habilitado e em execução, você o verá na lista de processos como **Ativo**. Se o Tableau Prep Conductor não estiver habilitado, você o verá na lista de processos, mas sem as informações de status.
        
        **Tableau Prep Conductor não habilitado:**
        
        ![A guia Status da interface da Web do Tableau Services Manager mostra que o Tableau Prep Conductor não está habilitado.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_TPC_disabled_singlenode.png)
        
        **Tableau Prep Conductor habilitado e em execução:**
        
        ![A guia Status da interface da Web do Tableau Services Manager mostra que o Tableau Prep Conductor está habilitado e em execução.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_TPC_enabled_singlenode.png)
4. Adicione um segundo nó à instalação do Tableau Server. O instalador habilitará determinados processos necessários, como o Controlador de cluster. Ative o Processador em segundo plano, pois ele é necessário para executar tarefas de fluxo agendadas. Ao habilitar o Processador em segundo plano, o instalador habilita automaticamente uma única instância do Processador de dados e do Tableau Prep Conductor no nó. Não adicione outros processos nesse nó.
    
    > [!IMPORTANT]
    > 
    > **Importante:** o número de núcleos físicos neste computador deve ser igual ou inferior à quantidade de núcleos do Tableau Prep Conductor adquiridos. Por exemplo, se você adquiriu quatro núcleos do Tableau Prep Conductor, seu nó pode ter somente até quatro núcleos físicos. Para entender como o licenciamento do Tableau Prep Conductor funciona, consulte [Licenciamento do Tableau Prep Conductor para o Tableau Server](https://help.tableau.com/current/prep/pt-br/prep_conductor_licensing.htm).
5. Execute os comandos a seguir para dedicar este nó apenas a tarefas de fluxo. Para obter mais informações sobre as funções do nó, consulte [Funções do nó no Tableau Server](https://help.tableau.com/current/server/pt-br/server_node_roles.htm).
    
    - Obtenha a nodeID do seu nó dedicado para ver a lista de serviços em cada nó:
        
        `tsm topology list-nodes -v`.
    - Defina a função do nó dedicado usando a nodeID obtida ao executar o comando descrito acima:
        
        `tsm topology set-node-role -n <nodeID> -r flows`.
    - Aplique as alterações e reinicie o servidor: `tsm pending-changes apply`.
    - Revise o status para garantir que todos os processos estejam ativos, em execução e configurados corretamente:
        
        `tsm status -v`.

Você adicionou com sucesso o Tableau Prep Conductor à sua instalação do Tableau Server.

### Instalações de vários nós do Tableau Server

1. Execute a atualização na sua instalação atual do Tableau Server usando as informações dos tópicos abaixo:
    
    - [Windows](https://help.tableau.com/current/server/pt-br/upgrade.htm)
    - [Linux](https://help.tableau.com/current/server-linux/pt-br/upgrade.htm)
2. Ative as chaves do produto. Isso habilitará o Tableau Prep Conductor nos nós em que o Processador em segundo plano já está habilitado. Quando você estiver usando o licenciamento baseado no núcleo, aplique tanto a chave do produto Data Management quanto a chave do produto Resource Core para a implantação do Tableau. A primeira chave permite que os fluxos sejam executados no Tableau Server, embora o Tableau Prep Conductor e a segunda chave adicionem os núcleos adicionais para os nós do Tableau Prep Conductor. Todas as chaves do produto estão disponíveis no [Portal do cliente](http://customer.tableau.com/).
    
    - Na interface da Web do Tableau Services Manager, clique em **Licenciamento** na guia **Configuração** e em **Ativar licença**.
    - Insira ou cole a nova chave do produto e clique em **Ativar**.
    - Na página **Registrar**, insira suas informações nos campos e clique em **Registrar**.
3. Você será solicitado a reiniciar o servidor. Reinicie o servidor e verifique se o Tableau Prep Conductor está habilitado e em execução.
    
    - Na interface da Web do Tableau Services Manager, clique na guia **Status** para ver o status. Se o Tableau Prep Conductor estiver habilitado e em execução, você o verá na lista de processos como **Ativo**. Se o Tableau Prep Conductor não estiver habilitado, você o verá na lista de processos, mas sem as informações de status.
        
        **Tableau Prep Conductor não habilitado:**
        
        ![A guia Status da interface da Web do Tableau Services Manager mostra que o Tableau Prep Conductor não está habilitado.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_TPC_disabled_multinode.png)
        
        **Tableau Prep Conductor habilitado e em execução:**
        
        ![A guia Status da interface da Web do Tableau Services Manager mostra que o Tableau Prep Conductor está habilitado e em execução.](/tableau/current/pt-br/server-linux/pt-br/Img/prep_conductor_TPC_enabled_multinode.png)
4. Adicione um novo nó à instalação do Tableau Server. É recomendável um nó dedicado para executar operações relacionadas ao fluxo em instalações de produção do Tableau Server. O instalador habilitará determinados processos necessários, como o Controlador de cluster. Ative o Processador em segundo plano, pois ele é necessário para executar tarefas de fluxo agendadas. Ao habilitar o Processador em segundo plano, o instalador habilita automaticamente uma única instância do Processador de dados no nó. Não adicione outros processos nesse nó.
    
    **Observação:** o nó dedicado é contabilizado em relação à contagem total de ensemble do Serviço de coordenação. Talvez seja necessário implantar um Serviço de coordenação no novo nó, dependendo do número total de nós no cluster, incluindo o novo nó dedicado. Para obter mais informações, consulte [Implantar um ensemble do Serviço de coordenação](https://help.tableau.com/current/server/pt-br/distrib_ha_zk.htm).
    
    > [!IMPORTANT]
    > 
    > **Importante:**  
    > O número de núcleos físicos neste computador deve ser igual ou inferior à quantidade de núcleos do Tableau Prep Conductor adquiridos. Por exemplo, se você adquiriu quatro núcleos do Tableau Prep Conductor, seu nó pode ter somente até quatro núcleos físicos. Para entender como o licenciamento do Tableau Prep Conductor funciona, consulte [Licenciamento do Tableau Prep Conductor para o Tableau Server](https://help.tableau.com/current/prep/pt-br/prep_conductor_licensing.htm).
5. Execute os comandos a seguir para dedicar este nó apenas a tarefas de fluxo. Isso habilitará o Tableau Prep Conductor no novo nó. Para obter mais informações, consulte [Funções do nó no Tableau Server](https://help.tableau.com/current/server/pt-br/server_node_roles.htm).
    
    - Obtenha a nodeID do seu nó dedicado para ver a lista de serviços em cada nó:
        
        `tsm topology list-nodes -v`.
    - Defina a função do nó dedicado usando a nodeID obtida ao executar o comando descrito acima:
        
        `tsm topology set-node-role -n nodeID -r flows`.
    - Aplique as alterações e reinicie o servidor:
        
        `tsm pending-changes apply`.
    - Revise o status para garantir que todos os processos estejam ativos, em execução e configurados corretamente:
        
        `tsm status -v`.
6. Nesta etapa, você pode ter o Tableau Prep Conductor habilitado em outros nós que tenham o Processador em segundo plano. Por padrão, o Processador em segundo plano em um nó executa todos os tipos de tarefas, incluindo as de fluxo. Para isolar o Tableau Prep Conductor e as operações de fluxo apenas para nós específicos, é possível configurar os processadores em segundo plano para executar um dos seguintes procedimentos:
    
    - Executar somente tarefas de fluxo:
        
        `tsm topology set-node-role -n <nodeID> -r flows`.
    - Executar todas as outras tarefas, exceto os fluxos:
        
        `tsm topology set-node-role -n <nodeID> -r no-flows`.

## Próxima etapa

[Etapa 2: Configurações de fluxo para o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/prep_conductor_configure_server_site_settings.htm).

### Quem pode fazer isso

Administradores do Tableau Server podem instalar e atualizá-lo, e habilitar o Tableau Prep Conductor no Tableau Server.