---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3afcdbe505b6abb4834e34578fd898a6dc8ce8474241a41151221d597707854
title: Usar extensões de painel
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/dashboard_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/dashboard_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1905a5cc39382a2cc4a243cf48bce9c3a392ffb0271ce571bb30d62e00b21a49
description: Add and configure dashboard extensions to expand dashboards with third-party web applications.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Usar extensões de painel

As extensões permitem adicionar recursos exclusivos a painéis ou integrá-los diretamente a aplicativos fora do Tableau.É fácil adicionar extensões; você as incorpora aos layouts de painel como qualquer outro objeto de painel.

As extensões expandem a funcionalidade do painel com a ajuda de aplicativos Web criados por desenvolvedores de terceiros.Se você for um desenvolvedor e quiser criar suas próprias extensões, consulte a [Documentação de API de extensões do Tableau](https://tableau.github.io/extensions-api/) no GitHub.

**Observação**: os administradores do Tableau podem desativar as extensões de painel para o [Tableau Desktop](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_setting_changes.htm#dashboard_extensions), o [Tableau Server](https://help.tableau.com/current/server/pt-br/dashboard_extensions_server.htm) e o [Tableau Cloud](https://help.tableau.com/current/online/pt-br/dashboard_extensions_server.htm).

## Adicionar uma extensão a um painel

1. Em uma pasta de trabalho do Tableau, abra uma planilha de painel.
2. Na seção Objetos, arraste Extensão para o painel.
    
    ![Seta que mostra como adicionar uma extensão a um painel.](/tableau/current/pt-br/public/desktop/pt-br/Img/dashboard_extension_add.png)
3. Na caixa de diálogo "Adicionar uma extensão", realize uma destas ações:
    
    - Procure e selecione uma extensão.
    - Clique em Acesse extensões locais e navegue até um arquivo .trex baixado anteriormente.
4. Se solicitado, permita ou negue o acesso da extensão de painel aos dados da pasta de trabalho.Para obter mais informações, consulte [Extensões de segurança de dados, confiáveis do Tableau e habilitadas para rede](#Data).
    
    Se você permitir o acesso, siga todas as instruções na tela para configurar a extensão.
    
    **Observação:** se você estiver usando o Tableau Server ou Tableau Cloud, os objetos de extensão aparecerão em branco em impressões, PDFs e imagens de painéis (incluindo imagens em e-mails de assinatura).

### Configurar uma extensão de painel

Algumas extensões de painel oferecem opções de configuração que permitem personalizar recursos.

1. Selecione a extensão no painel e, no menu suspenso no canto superior direito, escolha Configurar.
2. Siga as instruções na tela para configurar a extensão.
    
    ![Menu de contexto para configurar uma extensão em um painel.](/tableau/current/pt-br/public/desktop/pt-br/Img/dashboard_extension_configure.png)

### Recarregar uma extensão de painel

Se uma extensão de painel deixar de responder, talvez seja necessário recarregá-la, o que é semelhante a atualizar uma página da Web em um navegador.

1. Selecione a extensão no painel e, no menu suspenso no canto superior direito, escolha Recarregar.
    
    A extensão de painel é atualizada e definida para seu estado original.
2. Se o recarregamento da extensão não recolocá-la em um estado utilizável, tente removê-la do painel e adicioná-la novamente.

## Extensões de segurança de dados, confiáveis do Tableau e habilitadas para rede

As extensões são aplicativos Web fornecidos em dois padrões:

- _Extensões confiáveis do Tableau_ foram especificamente analisadas e implantadas em hosts gerenciados pelo Tableau.Incluem extensões desenvolvidas e gerenciadas pelo Tableau, extensões criadas por parceiros do Tableau Exchange e implantadas com o serviço de extensão de revisão e host do Tableau, além de extensões em nosso host herdado de extensão de área restrita.
- _Extensões habilitadas para rede_ são hospedadas por um host de terceiros.Essas extensões permitem que os desenvolvedores gerenciem a entrega de suas extensões sem a mediação do Tableau.Incluem extensões gerenciadas diretamente pelos parceiros para fornecer melhor suporte à produção, extensões hospedadas e implantadas na rede local e extensões que exigem comunicação com serviços de terceiros fora do Tableau.

Antes de permitir uma extensão habilitada para rede, certifique-se de que você confia no desenvolvedor e no site que a hospeda.

Por padrão, as extensões usam o protocolo HTTPS, o que garante um canal criptografado para enviar e receber dados, além de garantir alguma privacidade e segurança.Para obter mais informações sobre segurança de dados ao usar extensões de painel, consulte [Segurança de extensão - Práticas recomendadas para implantação](https://help.tableau.com/current/server/pt-br/security_extensions.htm).

### Permitir ou negar uma extensão habilitada para rede

Por padrão, as extensões habilitadas para rede devem solicitar permissão para serem executadas.Essa caixa de diálogo de permissão fornecerá informações sobre o servidor de terceiros no qual ela está hospedada e o nível de acesso aos dados exigido pela extensão.Recomendamos que você revise essas informações antes de permitir a execução de uma extensão.

As extensões normalmente acessam dados visíveis em uma exibição.Uma extensão pode solicitar um acesso mais profundo a dados na pasta de trabalho quando solicita “Acesso total a dados”.Isso pode incluir acesso a dados subjacentes completos, nomes de tabelas e de campos de fontes de dados e informações sobre conexões de fontes de dados.Antes de permitir que a extensão seja executada na pasta de trabalho, examine as informações declaradas na caixa de diálogo de permissão de extensão e decida se deseja permitir ou negar a execução da extensão e o acesso a esses dados.

Se estiver exibindo um painel com uma extensão que exija acesso aos dados completos, e esse acesso tiver sido negado, uma mensagem será exibida no lugar da extensão.Se confiar na extensão e quiser usá-la, você poderá redefinir as permissões e permitir que a extensão seja executada.

![Menu de contexto para redefinir permissões de uma extensão em um painel.](/tableau/current/pt-br/public/desktop/pt-br/Img/dashboard_extension_reset_perms.png)

1. Selecione a extensão no painel e, no menu suspenso no canto superior direito, escolha Redefinir permissões.
2. Clique em Permitir para permitir que a extensão seja executada e acesse os dados ou em Negar para impedir que a extensão seja executada.

### Verifique se o JavaScript está ativado no Tableau Desktop

As extensões de painel interagem com os dados usando a biblioteca de API de extensões do Tableau, que é uma biblioteca JavaScript.Se você quiser usar extensões, verifique se o JavaScript está ativado nas configurações de segurança do painel:

Selecione Ajuda > Configurações e desempenho > Definir segurança de exibição do painel na Web > Habilitar JavaScript.

## Verificar se as extensões são executadas no Tableau Cloud ou no Tableau Server

Você pode adicionar extensões às pastas de trabalho publicadas no Tableau Desktop ou diretamente no modo de criação na Web do Tableau Cloud e do Tableau Server.Um administrador do Tableau deve permitir que as extensões sejam executadas em um site e adicionar extensões habilitadas para Rede a uma lista autorizada.Os administradores só devem permitir extensões testadas e confiáveis.

Se você quiser usar uma extensão de painel no Tableau Cloud ou no Tableau Server, direcione seu administrador para [Gerenciar extensões de painel no Tableau Cloud](https://help.tableau.com/current/online/pt-br/dashboard_extensions_server.htm) ou [Gerenciar extensões de painel no Tableau Server](https://help.tableau.com/current/server/pt-br/dashboard_extensions_server.htm).

### Verifique se a extensão tem permissões para acessar a pasta de trabalho ou exibição

Se você publicar uma pasta de trabalho que contenha uma extensão, certifique-se de que a extensão tenha acesso aos dados visíveis na exibição.Os dados visíveis também são conhecidos como dados de resumo.Para conceder esse acesso no Tableau Server ou no Tableau Cloud, certifique-se de que a pasta de trabalho ou exibição tenha permissão para Baixar dados de resumo.A extensão não baixa seus dados.A extensão requer apenas permissão para que possa interagir com os dados na exibição.

Dependendo da opção de mostrar planilhas como guias ao publicar a pasta de trabalho, defina a permissão para Baixar dados de resumo no nível da pasta de trabalho ou da exibição.Se as planilhas não aparecerem como guias, você vai configurar a permissão no nível da exibição.

Se você publicar a pasta de trabalho ou exibição no Tableau Public, a extensão também exigirá acesso aos dados visíveis.Para conceder permissão, abra Configurações e selecione Permitir acesso.

### Navegadores da Web compatíveis com extensões de área restrita

Extensões de área restrita executadas em todos os navegadores compatíveis com o [Tableau Server](https://www.tableau.com/pt-br/products/techspecs#server) e com o [Tableau Cloud](https://www.tableau.com/pt-br/products/techspecs), exceto o Internet Explorer 11.

### Versões do Tableau Server compatíveis com extensões de área restrita

É possível usar extensões de área restrita no Tableau Server 2019.4 e posteriores.

## Obter suporte para extensões de painel criadas por parceiros do Tableau e terceiros

As extensões criadas por parceiros do Tableau e terceiros não são compatíveis diretamente com o Tableau.No entanto, se precisar de ajuda, existem alguns lugares onde você pode procurar mais informações.

- Algumas páginas de parceiros no Tableau Exchange fornecem um link de **Suporte** direto para ajuda.
- Entre em contato com os criadores da extensão por meio do **link Site do desenvolvedor** no Tableau Exchange.

Em caso de dúvidas sobre a API de extensões, incentivamos os desenvolvedores a compartilhar perguntas e procurar ajuda por meio do [DataDev Slack Channel](https://tableau-datadev.slack.com/archives/CHJ9BHKG9) ou [enviar um problema no GitHub](https://github.com/tableau/extensions-api/issues) para a API de extensão.