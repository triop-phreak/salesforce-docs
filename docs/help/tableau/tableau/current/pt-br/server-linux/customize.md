---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20793e1daadbbe10dca354eb1e42bfff38caed68fa2fef1e078c9065e242acfc
title: Personalizar seu servidor
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/customize.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aff13a4a233f238b746ca982c82ca12c51caf50dcfd8a41f6fbc64701398a5c9
description: Customize Tableau Server web pages with your company name, logos, language, and locale.
---
[Pular para o conteúdo principal](#main-content)

# Personalizar seu servidor

É possível personalizar as páginas da Web do Tableau Server para sua empresa ou grupo. As seguintes personalizações estão disponíveis:

- Altere o nome do servidor que aparece na guia, nas dicas de ferramenta e nas mensagens do navegador.
- Alterar os logotipos que aparecem no ambiente da Web.
    
    Para obter mais informações, consulte [tsm customize](https://help.tableau.com/current/server-linux/pt-br/cli_customize.htm).
- Defina o idioma usado para o ambiente da Web e a localização usada para as exibições. Consulte [Idioma e localidade do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/lang_intro.htm).
- Instalar fontes personalizadas no Tableau Server e os computadores do cliente que se conectam ao Tableau Server. Consulte [Usar fontes personalizadas no Tableau Server](https://help.tableau.com/current/server-linux/pt-br/customize_fonts.htm).
- Adicionar uma nota personalizada à página de logon do servidor. A configuração de logon permite adicionar texto. Você pode adicionar opcionalmente uma URL para tornar o texto um link. Essa nota também aparecerá se um usuário receber um sinal de erro.
    
    As notas personalizadas não são exibidas no Tableau Mobile. Se o Tableau Server estiver configurado com [grupos de identidade](https://help.tableau.com/current/server-linux/pt-br/identity_pools.htm), a observação Personalização de logon aparece na página inicial do Tableau Server abaixo de todas as opções de logon e na página em que os usuários do pool inicial (TSM configurado) inserem seu nome de usuário e senha.
    
    Para definir uma nota personalizada, entre em um site no Tableau Server. No painel de navegação à esquerda, selecione Gerenciar todos os sites na lista suspensa de sites. Selecione Configurações e adicione uma mensagem para Personalização de logon.
    
    Para obter mais informações, consulte [Configurações do servidor (geral e personalização)](https://help.tableau.com/current/server-linux/pt-br/maintenance_set.htm#SignInCustom).
- Adicione uma mensagem personalizada ao banner de boas-vindas na página inicial para que todos os usuários do servidor a vejam. A mensagem personalizada pode conter até 240 caracteres de texto e hiperlinks, além de uma pausa parágrafo. Os administradores também podem desabilitar o banner de boas-vindas padrão do Tableau para o servidor.
    
    Para definir um banner de boas-vindas personalizado, faça logon em um site no Tableau Server. No painel de navegação esquerdo, selecione Gerenciar todos os sites na lista suspensa do site. Selecione Configurações, em seguida, navegue até a página Personalização.

Os administradores e os líderes de projeto também podem adicionar imagens para os projetos na exibição em miniatura. Para obter mais informações, consulte [Adicionar uma imagem de projeto](https://help.tableau.com/current/server-linux/pt-br/custom_projectimage.htm).

## Outros artigos nesta seção