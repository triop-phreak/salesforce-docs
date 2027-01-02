---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2f97c52557a2f37d6eaa2c655c4fb12ee28af52ad6d08a63287f61636df8be6
title: Começar a instalação
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/jumpstart.md
canonical_url: https://help.tableau.com/current/server/pt-br/jumpstart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c49d10ad9bebe8b1c8adc389d7edca441a233d4109060d25c5e2752699494ad3
description: Perform a basic, quick-start installation of Tableau Server.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Começar a instalação

Este tópico fornece todas as etapas necessárias para executar uma instalação básica, de início rápido, do Tableau Server. O propósito da configuração descrita aqui é fornecer o caminho mais rápido e simples para uma instalação do Tableau Server. Use esse procedimento como prática, ou seja, para experimentar a instalação, o gerenciamento e a experiência de usuário do Tableau Server antes da verdadeira implantação do servidor.

**Importante**: não use esse procedimento como um recurso independente para a implantação do Tableau Server em um ambiente de produção. Para implantar o Tableau Server em um ambiente de produção, consulte o conteúdo em [Instalação e configuração do Tableau Server](https://help.tableau.com/current/server/pt-br/install_config_top.htm).

Os procedimentos neste tópico instalarão uma instância do Tableau Server para Windows usando o armazenamento de identidades local.

## Antes de começar

Analise o tópico, [Antes da instalação...](https://help.tableau.com/current/server/pt-br/requ.htm). Este procedimento pressupõe a instalação do Windows no hardware adaptado de acordo com os requisitos ambientais especificados no tópico.

Observe que tal computador deve atender aos requisitos mínimos de hardware especificados em [Requisitos mínimos de hardware e recomendações para o Tableau Server](https://help.tableau.com/current/server/pt-br/server_hardware_min.htm). O programa de instalação não instalará o Tableau Server em sistemas que não atendam aos requisitos mínimos de hardware.

## Etapa 1: instalar o Tableau Server e iniciar o Tableau Services Manager

1. Clique duas vezes no arquivo de instalação.
2. Siga as instruções na tela para concluir a instalação e instale o aplicativo.
    
    ![Imagem da configuração que permite alterar o caminho do arquivo](/tableau/current/pt-br/server/pt-br/Img/tsm-install-path.png)
    
    O caminho de instalação padrão é `C:\Program Files\Tableau\Tableau Server`. Escolha um local diferente, incluindo uma unidade diferente, por meio de navegação ou digitação de um novo caminho.
    
    Se o prompt do Windows Defender Firewall for exibido, clique em Permitir acesso. Pode ser necessário fazer isso várias vezes para que a instalação seja concluída.
3. Clique em Próximo.
    
    ![Imagem da configuração que permite alterar o tipo de instalação](/tableau/current/pt-br/server/pt-br/Img/tsm-install-type.png)
    
    Na página Tipo de instalação do Server, também é onde você especifica se instalará o primeiro nó de uma instalação do Server ou nós adicionais em uma instalação de vários nós. Não é necessário alterar isso do padrão (Criar nova instalação do Tableau Server.) a menos que você esteja instalando um Tableau Server de vários nós. Se estiver instalando um Tableau Server de vários nós, consulte [Instalar e configurar nós adicionais](https://help.tableau.com/current/server/pt-br/install_additional_nodes.htm).
4. Clique em Próximo.
    
    ![Imagem da configuração que permite alterar o tipo de instalação](/tableau/current/pt-br/server/pt-br/Img/tsm-install-activation-type.png)
    
    Na página Tipo de ativação do produto, selecione se deseja usar o serviço ATR (Autorizado para execução) para ativar o Tableau Server e, em seguida, clique em Instalar.
5. Após a conclusão da instalação, clique em Concluir. O processo de instalação abrirá a página da Web de configuração do TSM no computador no qual ocorreu a instalação do Tableau Server.

## Etapa 2: ativar e registrar o Tableau Server

Antes de configurar o Tableau Server, é necessário ativar uma licença e registrar o produto. Para obter mais detalhes, consulte [Ativar e registrar o Tableau Server](https://help.tableau.com/current/server/pt-br/activate.htm).

1. [Fazer logon na interface do usuário na Web do Tableau Services Manager](https://help.tableau.com/current/server/pt-br/sign_in_tsm.htm).
2. Na página **Ativar**, insira ou cole a chave do produto e clique em **Ativar chave de produto**.
    
    Depois que a chave do produto é ativada, ela aparece sob **Chaves do produto ativadas**.
    
    ![Uma tela de ativação do Tableau Server, apresentando um campo para a entrada da chave de produto de licença de 20 caracteres.](/tableau/current/pt-br/server/pt-br/Img/install_01_activate.png)
3. Para ativar outra chave do produto, digite a nova chave do produto e clique em Ativar a chave do produto. Depois que a chave do produto é ativada, ela aparece sob Chaves do produto ativadas.
4. Quando terminar de ativar as chaves do produto, clique em Próximo.
    
    **Observação:** se as chaves do produto ativadas não tiverem a capacidade necessária, como não núcleos suficientes ou apenas uma chave de produto de função Viewer, o Tableau Services Manager exibirá a caixa de diálogo Licenças aplicadas insuficientes. Clique em Ativar outra chave do produto para adicionar outra chave do produto e aumentar a capacidade na instalação do Tableau Server.
    
    ![Uma notificação de que a ativação das chaves de produto para a implantação do Tableau Server é insuficiente.](/tableau/current/pt-br/server/pt-br/Img/install_01_insufficient_product_keys.png)
5. Na página Registrar, insira suas informações nos campos e clique em Registrar.
    
    ![Etapa de registro do assistente de ativação do Tableau Server, com campos obrigatórios para preencher informações de contato, informações da empresa e detalhes regionais.](/tableau/current/pt-br/server/pt-br/Img/install_02_register.png)

## Etapa 3: configurar o armazenamento de identidades local

É necessário configurar as definições de armazenamento de identidades. Esse procedimento simplifica a instalação ao definir o armazenamento de identidades para a autenticação local. Para obter mais detalhes sobre como personalizar esses padrões, consulte [Configurar as definições do nó inicial](https://help.tableau.com/current/server/pt-br/config_general.htm).

![Um formulário de configuração com configurações de instalação personalizáveis.](/tableau/current/pt-br/server/pt-br/Img/config_setup_default_win.png)

Após configurar as opções nesta página, clique em Inicializar.

O processo de inicialização pode levar alguns instantes. Quando a inicialização for concluída, a página a seguir será exibida:

![Caixa de diálogo de inicialização concluída com sucesso.](/tableau/current/pt-br/server/pt-br/Img/config_setup_initialize_complete.png)

## Etapa 4: adicionar conta de administrador

A etapa final na ativação do Tableau Server é adicionar a conta inicial de administrador. O administrador terá acesso completo ao servidor, incluindo a capacidade de gerenciar usuários, grupos e projetos. Obtenha mais detalhes em [Adicionar uma conta de administrador](https://help.tableau.com/current/server/pt-br/startup.htm).

Ao concluir a inicialização do Tableau Server, o programa de instalação exibirá uma página para criar o administrador do Tableau Server.

Especifique um nome e senha que deseja usar para a conta administrativa.

Se estiver instalando remotamente, é necessário fazer logon no TSM no computador onde o Tableau Server estiver instalando, ou você pode se conectar remotamente ao computador e executar o comando [initialuser](https://help.tableau.com/current/server/pt-br/tabcmd_cmd.htm#initialu) do tabcmd a partir de um shell.

Use a conta de administrador criada nesta etapa para acessar as páginas de administração na Web do Tableau Server. Consulte [Fazer logon na área de administração do Tableau Server](https://help.tableau.com/current/server/pt-br/sign_in_server_admin.htm).

## Etapa 5: validar a instalação

Esta é uma etapa opcional. Contudo, uma boa maneira de validar a instalação do Tableau Server e garantir que esteja executando de forma adequada, é analisar as [Exibições administrativas](https://help.tableau.com/current/server/pt-br/adminview.htm) inseridas no Tableau Server.