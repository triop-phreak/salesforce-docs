---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3fc1c56011d35813cb8cacb7f941ae36b0783abf9615e7e4260db9db89e9d571
title: Instalar o TSM
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/setup.md
canonical_url: https://help.tableau.com/current/server/pt-br/setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5cd6742e94a42ce365b2e319489ce04d91f6c97e06ee404e5ed478d19ae41710
description: Install Tableau Services Manager (TSM) and Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Instalar o TSM

Esse tópico é um guia pelo processo de instalação do Tableau Server do Tableau Services Manager (TSM).

**Importante:** não instale uma versão beta do Tableau Server no seu ambiente de produção. Nunca se deve restaurar uma instalação de produção do Tableau Server por meio de um backup de uma versão beta.

## Pré-requisitos

Antes de prosseguir, analise o tópico, [Antes da instalação...](https://help.tableau.com/current/server/pt-br/requ.htm).

## Executar a configuração

Após baixar o arquivo de instalação do Tableau Server, siga as instruções abaixo para instalar o servidor.

**Importante:** não instale uma versão beta do Tableau Server no seu ambiente de produção. Nunca se deve restaurar uma instalação de produção do Tableau Server por meio de um backup de uma versão beta.

1. Faça logon como um usuário com acesso administrativo no computador em que deseja instalar o Tableau Server.
2. Siga as instruções na tela para concluir a instalação e instale o aplicativo.
    
    ![Imagem da configuração que permite alterar o caminho do arquivo](/tableau/current/pt-br/server/pt-br/Img/tsm-install-path.png)
    
    O caminho de instalação padrão é `C:\Program Files\Tableau\Tableau Server\<version>`. O programa de Configuração exibe o caminho de instalação sem a versão, assim: `C:\Program Files\Tableau\Tableau Server`. Escolha um local diferente, incluindo uma unidade diferente, por meio de navegação ou digitação de um novo caminho. Saiba que se navegar até um local, o programa de configuração anexa `\Tableau Server` ao final do caminho. Você pode remover isso se não for o local que quiser.
    
    Se estiver atualizando da versão 2018.1 ou anterior do Tableau Server e o Tableau tiver sido instalado em um local não padrão, é necessário especificar o local da versão existente. As etapas de atualização variam dependendo da versão de destino e local da instalação. Consulte [Visão geral da atualização do Tableau Server](https://help.tableau.com/current/server/pt-br/upgrade.htm) para obter informações sobre como escolher as etapas de atualização.
    
    **Observação:** Se o prompt do Windows Defender Firewall for exibido, clique em Permitir acesso. Pode ser necessário fazer isso várias vezes para que a instalação seja concluída.
3. Clique em Próximo.
    
    ![Imagem da configuração que permite alterar o tipo de instalação](/tableau/current/pt-br/server/pt-br/Img/tsm-install-type.png)
    
    Na página Tipo de instalação do Server, também é onde você especifica se instalará o primeiro nó de uma instalação do Server ou nós adicionais em uma instalação de vários nós. Não é necessário alterar isso do padrão (Criar nova instalação do Tableau Server.) a menos que você esteja instalando um Tableau Server de vários nós. Se estiver instalando um Tableau Server de vários nós, consulte [Instalar e configurar nós adicionais](https://help.tableau.com/current/server/pt-br/install_additional_nodes.htm).
4. Clique em Próximo.
    
    **Importante:** a partir da versão 2025.1.0, esta tela não será mais exibida. O serviço ATR é usado por padrão. Se você quiser usar o serviço de licenciamento legado, deverá instalar o Tableau Server a partir da linha de comando usando o `ACTIVATIONSERVICE` alterne para especificar a opção não padrão. Para obter mais informações, consulte [Instalar switches e propriedades do Tableau Server](https://help.tableau.com/current/server/pt-br/silent_installer_flags.htm)
    
    ![Imagem da configuração que permite alterar o tipo de instalação](/tableau/current/pt-br/server/pt-br/Img/tsm-install-activation-type.png)
    
    Na página Tipo de ativação do produto, selecione se deseja usar o serviço ATR (Autorizado para execução) do Tableau para ativar o Tableau Server (o padrão) e, em seguida, clique em Instalar. Para obter mais informações sobre o serviço de ATR (autorização para execução) do Tableau, consulte [Ativar o Tableau Server usando o serviço ATR (Autorização para execução)](https://help.tableau.com/current/server/pt-br/atr_service.htm).
5. Após a conclusão da instalação, clique em Concluir. O processo de instalação abrirá a página da Web de configuração do TSM no computador no qual ocorreu a instalação do Tableau Server.
    
    Se você precisar oferecer suporte a caracteres que não sejam do conjunto Latin-1, instale os Pacotes de Idiomas do Windows por meio do Painel de controle > Opções regionais e de idioma. Os pacotes de idiomas precisarão ser instalados no servidor inicial, bem como em qualquer nó inicial.

### Instalar o Tableau Server

1. Abra um prompt de comando como um usuário com acesso de administrador no computador em que deseja instalar o Tableau Server.
2. Baixe o programa de instalação na página [Downloads do Tableau Server](https://www.tableau.com/pt-br/support/releases/server/).
3. Navegue até o diretório onde você copiou o programa de instalação.
4. Execute o programa de instalação na linha de comando usando as propriedades `/silent flag` (executar autônomo e silenciosamente sem prompts de interface do usuário), `ACCEPTEULA` (aceitar o Contrato de Licença de Usuário Final) e as pro`ACTIVATIONSERVICE` (use Server ATR para ativar Tableau Server):
    
    TableauServer-64bit-<version>.exe /silent ACCEPTEULA=1 ACTIVATIONSERVICE="1"
    
    **Observação:** há várias opções de instalação diferentes que você pode especificar durante a instalação da CLI, por exemplo, para alterar os caminhos de instalação e logs ou especificar a porta do controlador do TSM. Para obter uma lista completa dos switches que você pode especificar durante a instalação da CLI, consulte [Instalar switches e propriedades do Tableau Server](https://help.tableau.com/current/server/pt-br/silent_installer_flags.htm).
5. Feche a janela de comando e abra uma nova, em seguida confirme se o TSM está instalado e em execução:
    
    tsm status -v
    
    O status será `STOPPED` mas os processos do tsm-specific estarão em execução:
    
    node1: localhost
    Status: STOPPED
    'Tableau Server Coordination Service 0' is running.
    'Tableau Server Administration Agent 0' is running.
    'Tableau Server Administration Controller 0' is running.
    'Tableau Server License Manager 0' is running.
    'Tableau Server Client File Service 0' is running.

### Configurar o Tableau Server para um proxy de encaminhamento

Se a sua organização usar uma solução de proxy de encaminhamento para acessar a Internet, configure o Tableau Server para usar o servidor proxy. O Tableau Server deve acessar a Internet para obter dados de mapa e o recurso de licenciamento padrão.

Nesse momento do processo de instalação, recomenda-se a configuração do Tableau Server para uma solução de proxy de encaminhamento. Consulte [Configuração do Tableau Server no Windows para trabalhar com um proxy de encaminhamento](https://help.tableau.com/current/server/pt-br/proxy.htm#Configure4-win-forward-proxy).

## Próxima etapa

- [Ativar e registrar o Tableau Server](https://help.tableau.com/current/server/pt-br/activate.htm)