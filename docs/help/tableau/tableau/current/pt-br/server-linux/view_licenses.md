---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb8be64136b9e31613918443872afbda56685c69706663caaec7785a0e6697f1
title: Visualizar licenças do servidor
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/view_licenses.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/view_licenses.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85f0c2b79a6127f43a288660b7feec80af7c37ff5ba81ef4cd43166381f4727a
description: View Tableau Server licenses and product key information.
---
[Pular para o conteúdo principal](#main-content)

# Visualizar licenças do servidor

Administradores de servidor podem exibir informações de licença e chave de produto para o Tableau Server.

## Como visualizar as licenças a partir da interface do usuário na Web do Tableau Server

Como navegar até a página de Licenças no Tableau Server depende do número de sites existentes, se um único ou vários.

- Em um servidor com um único site, clique em Configurações e Licenças:
- Em um servidor de vários sites, clique em Gerenciar todos os sites no menu do site, Configurações e Licenças:
    
    **Observação:** a opção Gerenciar todos os sites é exibida apenas quando você estiver conectado como administrador de servidor.

Esta página exibe informações de todas as licenças ativadas em seu servidor, incluindo licenças com base em usuário (term) ou com base no núcleo.

1. Abra o TSM em um navegador:
    
    http://<tsm-computer-name>:8850
2. Clique em **Configuração** e, em seguida, OK.
    
    A tabela exibe a chave do produto, data de expiração e expiração da manutenção.
    
    **Observação**: a interface na Web do TSM fornece uma quantidade limitada de informações sobre o licenciamento. Use o TSM CLI ou a interface na Web do Tableau Server para ver informações adicionais sobre o licenciamento, incluindo o número de cada tipo de licença baseadas em usuário (Creator (Criador), Explorer (Explorador) e Visualizador).

1. Abra um prompt de comando como administrador no nó inicial (o nó onde o TSM está instalado).
2. Execute o seguinte comando:
    
    `tsm licenses list`

O comando lista licenças ativadas na implantação do Tableau Server.

Por exemplo, um servidor com cinco licenças Creator (Criador), cinco licenças Explorer (Explorador), 100 licenças Viewer (Visualizador) e Data Management forneceria uma saída de comando semelhante a seguinte:

![Lista de quatro licenças do Tableau e detalhes sobre suas datas de expiração.](/tableau/current/pt-br/server-linux/pt-br/Img/license_list.png)

Os seguintes campos retornam:

- **CHAVE:** uma cadeia de 16 caracteres globalmente exclusiva que identifica a licença.
- **TIPO:** descreve o tipo de licença
    - Prazo: as licenças com prazo mapeiam para um cronograma de assinatura e devem ser renovadas. A data de validade está listada no campo LIC EXP.
    - Perpétua: as licenças perpétuas são compradas uma vez e não precisam ser renovadas, mas devem ser atualizadas para atualizar o MAINT EXP ou a data de expiração da manutenção.
    - Principais: as licenças principais são licenças que mapeiam a quantidade de núcleos nos computadores que executam serviços específicos do Tableau Server. O licenciamento principal permite o acesso de um usuário convidado a exibições no servidor ou inseridas a outros servidores da Web. As licenças principais também permitem usuários ilimitados Explorer (Explorador) e Viewer (Visualizador).
- **CREATOR:** a quantidade de licenças Creator (Criador) emitidas para a implantação do Tableau Server.
- **EXPLORER:** a quantidade de licenças Explorer (Explorador) emitidas para a implantação do Tableau Server.
- **VIEWER:** a quantidade de licenças Viewer (Visualizador) emitidas para a implantação do Tableau Server.
- **GERENCIAMENTO DE DADOS**: o Tableau Server é licenciado com Data Management (`True` /`False`). Consulte [Sobre Data Management](https://help.tableau.com/current/server-linux/pt-br/dm_overview.htm).
- **ACESSO DE CONVIDADO**: o Tableau Server é licenciado para um usuário convidado. Consulte [Usuário Convidado](https://help.tableau.com/current/server-linux/pt-br/users_guest.htm). A capacidade de aproveitar um usuário convidado requer licenciamento principal. Veja o campo TYPE.
- **LIC EXP**: a data de expiração da licença e que o Tableau Server deixará de funcionar. As licenças com prazo expiram. Veja o campo TYPE. Visite o [Portal do Cliente](https://customer.tableausoftware.com/) do Tableau para atualizar as licenças.
- **MAINT EXP**: aplica-se apenas a licenças perpétuas antigas (TYPE = Perpétua). Para licenças com prazo, este campo exibirá `N/A`. MAINT EXP exibe a data em que expira o contrato de manutenção da implantação Tableau Server. Para atualizar a chave de manutenção da licença, consulte [Atualizar data de expiração e atributos da chave do produto](https://help.tableau.com/current/server-linux/pt-br/license_refresh.htm). Visite o [Portal do Cliente](https://customer.tableausoftware.com/) do Tableau para ver o histórico de compras de manutenção e comprar uma manutenção adicional.
- **UPDATABLE**: especifica se a licença é uma licença de assinatura updatable (`True`/`False`.
- **LBLM**: especifica se o gerenciamento de licenças baseado em login (LBLM) está ativado para a implantação do Tableau Server (`True`/ /`False`). Quando habilitado, o LBLM permite que os usuários façam logon no Tableau Server para licenciar sua instância do Tableau Desktop ou Prep, em vez de inserir uma chave de produto. Para obter mais informações sobre LBLM, consulte [Gerenciamento de licenças baseadas em logon](https://help.tableau.com/current/server-linux/pt-br/license_lblm.htm).
- **SERVER MANAGEMENT**: o Tableau Server é licenciado para Advanced Management (Server Management Add-on) (`True`/`False`). Para obter mais informações sobre o Advanced Management, consulte [Sobre o Tableau Advanced Management no Tableau Server](https://help.tableau.com/current/server-linux/pt-br/itm_intro.htm).

**Observação**: os termos de licença de usuários Creator (Criador), Explorer (Explorador) e Visualizador são definidos de acordo com os termos da licença com baseadas em usuário (term license), se presente. Sendo assim, um servidor com apenas uma licença com base em núcleo terá usuários e acesso de convidado Explorer (Explorador) e Visualizador ilimitados, mas não usuários Creator (Criador). Para saber mais, consulte [Usar licenças baseadas em função em um servidor com licenciamento baseado em núcleo](https://help.tableau.com/current/server-linux/pt-br/licensing_migrate_from_core.htm#user-based-with-core).