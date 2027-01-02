---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94688361bfc1bf53e5c859cf9ec9e1db0f56d3a74bafa3c52027bf79ff50a636
title: Controle de acesso a Explique os dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/explain_data_control_access.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/explain_data_control_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 114ee8b9d5cc2002bfbab062772ca15280d37d0e6455c040e3252e8de50b5c1d
description: Control who can access Explain Data and which explanation types and fields appear.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Controle de acesso a Explique os dados

Seu acesso ao Explique os dados irá variar dependendo da função do seu site e das permissões de conteúdo. Explique os dados está sempre disponível para os autores no Tableau Desktop. Os autores com permissões de edição podem executar Explique os dados ao editar uma pasta de trabalho no Tableau Cloud ou Tableau Server.

Os autores também podem controlar se Explique os dados está disponível no modo de exibição em pastas de trabalho publicadas e quais tipos de explicação são exibidos.

Esteja ciente de que Explique os dados pode exibir valores de dimensões e medidas na fonte de dados que não estão representados na exibição. Como autor, você deve executar Explique os dados e testar as explicações resultantes, para garantir que dados confidenciais não sejam expostos em suas pastas de trabalho publicadas.

## Quem pode acessar Explique os dados

Explique os dados é habilitado por padrão no nível do site. Os administradores de servidor (Tableau Server) e os administradores de site (Tableau Cloud) podem controlar se Explique os dados está disponível para um site. Para obter mais informações, consulte [Desabilitar ou habilitar Explique os dados para um site](https://help.tableau.com/current/public/desktop/pt-br/explain_data_enable.htm).

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">Modo</th><th class="table--plain" style="text-align: left;">Quem pode acessar</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Modo de visualização</b></p></td><td class="table--plain"><p><b>Viewers</b>, <b>Explorers</b>, e <b>Creators</b> do Tableau, que têm o recurso de permissão de Executar Explique os dados, podem executar e explorar as explicações de Explique os dados no modo de exibição.</p></td></tr><tr><td class="table--plain"><p><b>Modo de edição</b></p><p style="font-weight: bold;">&nbsp;</p></td><td class="table--plain"><p>Os <b>Creators</b> do Tableau podem executar Explique os dados ao editar uma exibição no <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Cloud ou Tableau Server. Os <b>Explorers</b> com recursos de permissões de Executar Explique os dados e editar permissões podem executar Explique os dados ao editar uma pasta de trabalho no Tableau Cloud ou Tableau Server.</p><p>Creators e Explorers com permissão de edição podem abrir novas planilhas para análise posterior.</p><p>Eles também podem usar as configurações de Explique os dados para controlar quem pode usá-lo e o que eles podem ver.</p></td></tr></tbody></table>

## Controlar quem pode usar Explique os dados e o que eles podem ver

Uma combinação de configurações deve ser habilitada para disponibilizar o Explique os dados no modo de edição e no modo de exibição no Tableau Cloud e no Tableau Server.

### Modo de edição

Requisitos para que os autores executem Explique os dados ou editem as configurações de Explique os dados no modo de edição:

- Configuração do site: Disponibilidade de Explique os dados definida como Habilitar. Habilitado por padrão.
- Função de site: Creator ou Explorer (pode publicar) é necessária.
- Permissões: execute o recurso Explique os dados definido como Permitido. Não especificado por padrão. Se você abrir uma pasta de trabalho (Tableau versão 2022.1 ou anterior) que usou essa permissão no Tableau versão 2022.2 ou posterior, será necessário redefinir o recurso Executar dados explicativos para Permitido.

**Observação:** o recurso Baixar dados completos para um Creator ou Explorer (pode publicar) controla se eles veem a opção Exibir dados completos nas explicações de Valores extremos. Os Viewers sempre têm negado o recurso Baixar dados completos. No entanto, todos os usuários podem ver detalhes de nível de registro quando o tipo de explicação Valores extremos é habilitado nas configurações de Explique os dados.

Creators e Explorers com permissões de edição e o recurso de permissão Executar Explique os dados podem acessar as **Configurações de Explique os dados**, que fornecem opções para controlar:

- Os [tipos de explicação que são exibidos](#ControlExpTypes) no painel Guia de dados.
- Os [campos incluídos ou excluídos](#ControlFields) da análise estatística.

Essas opções são definidas para toda a pasta de trabalho e só podem ser definidas na caixa de diálogo Configurações de Explique os dados.

### Modo de visualização

Requisitos para que todos os usuários executem o Explique os dados no modo de visualização:

- Configuração do site: Disponibilidade de Explique os dados definida como Habilitar. Habilitado por padrão.
- Função de site: Creator, Explorer ou Viewer
- Permissões: execute o recurso Explique os dados definido como Permitido. Não especificado por padrão. Se você abrir uma pasta de trabalho (Tableau versão 2022.1 ou anterior) que usou essa permissão no Tableau versão 2022.2 ou posterior, será necessário redefinir o recurso Executar dados explicativos para Permitido.

**Observação**: para ver explicações sobre valores discrepantes detectados no Guia de dados, os usuários de uma visualização devem ter a permissão Explique os dados permitida para a pasta de trabalho ou exibição. O proprietário da pasta de trabalho precisará abrir as configurações de permissões para esta pasta de trabalho no Tableau Server ou Tableau Cloud e conceder a permissão Explique os dados para esse usuário.

### Abrir a caixa de diálogo Configurações de Explique os dados

1. No menu Análise, escolha Configurações de Explique os dados. Ou, no painel Guia de dados, clique no ícone de configurações (canto inferior direito).  
      
    ![Ícone de configurações do Explique os dados, representado por uma engrenagem.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_settingsbutton.png)

### Incluir ou excluir tipos de explicação exibidos por Explique os dados

Creatores e Exploreres com permissões de edição podem optar por excluir (ou incluir) tipos de explicação exibidos para todos os usuários da pasta de trabalho.

1. Na caixa de diálogo **[Configurações de Explique os dados](#OpenEXDsettings)**, clique na guia Tipos de explicação.  
      
    ![Uma lista de tipos de explicação do Explique os dados com caixas de seleção para marcar ou desmarcar cada tipo.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_explanationtypes.png)
2. Na lista de tipos de explicação, selecione ou desmarque um tipo de explicação.
3. Clique em OK.

Teste a configuração ao salvar e fechar a pasta de trabalho publicada e, em seguida, abrir uma exibição da pasta de trabalho no modo de visualização. Selecione uma marca que geralmente tem explicações de Valor extremo e, em seguida, execute Explique os dados para verificar os resultados da explicação.

### Incluir ou excluir campos usados para análise estatística

Creators ou Explorers com permissões de edição podem optar por excluir (ou incluir) campos que são elegíveis para análise.

1. No painel Explique os dados (canto inferior direito), clique no ícone de configurações. Ou escolha o botão Editar na [exibição Campos analisados](https://help.tableau.com/current/public/desktop/pt-br/explain_data_lm_status.htm#ViewAnalyzed).  
      
    ![Botão Editar no painel Campos analisados.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_editfields.png)
2. Na caixa de diálogo **[Configurações de Explique os dados](#OpenEXDsettings)**, clique na guia Campos.
3. Na lista de campos em Incluir, clique na seta suspensa e selecione Automático para incluir um campo elegível sempre que o Explique os dados for executado para essa pasta de trabalho.  
      
    Observe que os campos devem ter menos de 500 valores exclusivos para serem incluídos na análise.  
      
    ![Janela de configurações do Explique os dados com uma medida selecionada e o menu suspenso expandido para revelar opções de inclusão ou exclusão do campo.](/tableau/current/pt-br/public/desktop/pt-br/Img/explaindata_excludefield.png)  
      
    Selecione Nunca incluir para excluir explicitamente o campo.  
    Selecione Incluir Nenhum para executar uma análise estatística dos dados sem considerar os campos.  
    Selecione Redefinir para retornar às configurações padrão.
4. Clique em OK.

Teste a configuração salvando a pasta de trabalho publicada. Selecione uma marca, e, em seguida, execute Explique os dados para verificar resultados da explicação.

## Configure o Tableau para permitir que os usuários compartilhem explicações por e-mail e Slack

Os administradores do Tableau podem controlar se as explicações podem ser compartilhadas no modo de exibição por e-mail ou Slack para outros usuários do Tableau.

Siga estas etapas para permitir notificações e compartilhamento por e-mail e Slack no Tableau Cloud ou no Tableau Server:

1. Clique em Configurações.
2. Na guia Geral, role a página para baixo até Gerenciar notificações.
3. Para Colaboração, selecione Compartilhar no Tableau, E-mail e Slack .

Para compartilhar explicações pelo Slack, o aplicativo Tableau deve ser configurado para a área de trabalho Slack. Compartilhar explicações com o Slack está habilitado por padrão no Tableau Cloud.

No Tableau Server, um administrador precisará configurar o aplicativo Tableau para Slack. Para obter mais informações, consulte [Integrar o Tableau a uma área de trabalho do Slack](https://help.tableau.com/current/server/pt-br/slack_admin.htm).