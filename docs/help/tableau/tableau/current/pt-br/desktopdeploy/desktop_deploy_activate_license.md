---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf25d5820a670138700d8698edc32f8e993ffc92fbd7b0fe257887137556c2ab
title: Registre-se e ative a partir da interface do usuário
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/desktopdeploy/desktop_deploy_activate_license.md
canonical_url: https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_activate_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d2bd07fa0858376f6195503cba2af66a6d16ef9f31f860dcbeae656f225b1c0
description: Register and activate Tableau Desktop from the UI, including offline activation.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Registre-se e ative a partir da interface do usuário

Depois que o processo de instalação for concluído, a próxima etapa é registrar e ativar o produto.

**Observação:** o Free Edition do Tableau Desktop não precisa de ativação, mas você será solicitado a entrar no Tableau.com para se registrar.

Você pode ativar a licença usando qualquer uma dos seguintes opções.

- **Da interface do usuário**: siga as instruções neste tópico. É necessário ter a chave do produto salva anteriormente. Se o computador em que você estiver instalando o produto tiver acesso à Internet, o processo de instalação vai guiá-lo para a ativação do produto.
- **Utilização de Gerenciamento de licenças baseadas em logon**: se você estiver usando o Tableau Server com uma chave de produto ativada para gerenciamento de licenças baseada em login, você pode ativar Tableau Desktop e Tableau Prep Builder com um clique. Para obter mais informações, consulte [Gerenciamento de licença com base em logon](https://help.tableau.com/current/server/pt-br/license_lblm.htm).
- **Instalação off-line**: se você estiver instalando o produto em um computador sem acesso à Internet, ou se o firewall ou proxy da sua empresa restringir o acesso ao site `licensing.tableau.com`, siga as instruções adicionais em [Ativar o produto off-line](#offline) para concluir o processo de ativação. Para ativar o Tableau Prep Builder off-line, você deve usar o Tableau Desktop.
- **Da linha de comando**: para instruções, consulte [Ativar o Tableau Desktop e o Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_automate.htm#license) e Registrar [Registrar o Tableau Desktop e o Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_automate.htm#register).
- **Ativar Online**: se você tiver Tableau Cloud, entre em Tableau Cloud para ativar e usar o Tableau Desktop ou o Tableau Prep Builder. Para obter mais informações, consulte [Ativar seu site do Tableau Cloud](https://www.tableau.com/pt-br/support/online-admin/license-based-management).

**Observação**: para mover ou desativar a chave do produto, consulte [Mover ou desativar chaves do produto](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_move_or_deactivate.htm)

Se você é um cliente do Tableau Cloud ou cliente do Tableau Server habilitado para LBLM (gerenciamento de licença baseado em login), ou sua licença do Creator adquirida, siga estas etapas.

1. Após concluir o processo de instalação, abra o Tableau Desktop. Isso abrirá o formulário de Registro do Tableau para que você possa registrar e ativar o produto.
2. Preencha os campos do formulário e clique em Ativar o Tableau.
    
    ![Formulário de inscrição para avaliação do Tableau Prep Builder.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/OfflineActivation_ActivateDialogRegTab.png)
3. Selecione uma das opções a seguir:
    
    - Use o Tableau gratuitamente: use o Free Edition do Tableau Desktop sempre que quiser. Ative uma licença paga a qualquer momento para acessar todas as funcionalidades, incluindo compartilhamento e publicação.
    - Ativar com uma chave de produto: use esta opção se estiver ativando e usando a interface do usuário e tiver uma chave de produto.
    - Ativar ao entrar em um servidor: use esta opção se estiver usando gerenciamento de licenças baseadas em logon para ativar seu produto.
    
    ![Tela de ativação do Tableau com opções para usar uma chave de produto ou fazer login em um servidor](/tableau/current/pt-br/desktopdeploy/pt-br/Img/desktop_deploy_offline_act.png)

- **Use o Tableau gratuitamente**: faça logon ou crie uma conta do Tableau para instalar o Free Edition do Tableau Desktop.
- **Ativando com uma chave do produto**: se você estiver ativando com uma chave de produto, exclua qualquer texto existente no campo Inserir chave de produto. Copie sua chave do produto (do local em que você a salvou durante o procedimento [Localizar a chave do produto](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_product_key.htm)) e cole-a na caixa de texto e, em seguida, clique em Ativar.
    
    ![Uma página de ativação do Tableau solicitando uma chave de produto.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/desktop_activation_product_key.png)
    
    Será aberta uma segunda tela para completar o processo de ativação. Clique em Continuar para concluir o processo.
    
    ![Uma marca de seleção verde confirmando a ativação bem-sucedida do Tableau.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/desktop_activation_success.png)
    
    Caso o Tableau não consiga se conectar ao site que autentica a chave do produto, não será possível concluir o processo, sendo necessário realizar a ativação offline do produto. Siga as instruções em [Ativar o produto off-line](#offline) para concluir o processo de ativação.

- **Ativar ao fazer login em um servidor**: se você estiver ativando usando gerenciamento de licenças baseadas em logon, digite a URL do servidor e clique em Conectar.
    
    ![A janela de login do servidor Tableau com campos para inserir o endereço do servidor e botões para conectar ou cancelar.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/desktop_deploy_activate_reg.png)
    
    Entre no seu servidor e, em seguida, preencha a página de inscrição, se necessário, e clique em Registrar.
    
    ![Uma página de login do Tableau com campos para nome de usuário, senha e um botão de login.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/desktop_activate_lblm2.png)

- **Ative entrando em um servidor para Tableau Cloud**: se você estiver ativando usando o Tableau Cloud, clique emTableau Cloud.
    
    ![A janela de login do servidor Tableau com campos para inserir o endereço do servidor e botões para conectar ou cancelar.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/desktop_deploy_activate_reg.png)
    
    Faça login na sua conta do Tableau Cloud.
    
    ![Uma tela de login do Tableau Cloud exibindo um formulário para os usuários inserirem seus endereços de e-mail e efetuarem login.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/desktop_deploy_activate_cloud.png)

1. Inicialize o Tableau Prep Builder.
2. Na página Ativação, selecione uma das opções a seguir:
    
    - Inicie uma avaliação: selecione esta opção se você não tiver uma chave do produto, mas deseja experimentar o Tableau Prep Builder.
    - Ativar com uma chave de produto: use esta opção se estiver ativando e usando a interface do usuário e tiver uma chave de produto.
    - Ativar ao entrar em um servidor: use esta opção se estiver usando gerenciamento de licenças baseadas em logon para ativar seu produto.
    - Compre uma licença: selecione esta opção para navegar até o site da Tableau para comprar uma licença.
    
    ![A janela de ativação do Tableau Prep Builder explica como ativar o software.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/prep_activate.png)

- **Activar com uma chave do produto**: se estiver ativando uma chave de produto, exclua todo o texto existente no campo Inserir chave do produto, copie a chave do produto (do local em que você salvou no procedimento [Localizar a chave do produto](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_product_key.htm)) e cole-a na caixa de texto, em seguida, clique em Ativar.

> ![Caixa de diálogo de ativação da chave de produto do Tableau Prep Builder.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/prep_productkey.png)

> Preencha o formulário de registro e clique em Registrar.
> 
> ![Formulário de inscrição para avaliação do Tableau Prep Builder.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/OfflineActivation_ActivateDialogRegPrep.png)

- **Ativar usando gerenciamento de licenças baseadas em logon**: Se você estiver ativando usando gerenciamento de licenças baseadas em logon insira a URL para o seu Tableau Server ou Tableau Cloud e clique em Conectar.

> ![Tela de ativação do Tableau Prep Builder com um prompt para a URL do servidor para ativar o produto.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/desktop_deploy_prep_activate.png)

> Faça login no seu servidor.

> ![Uma página de login do Tableau com campos para nome de usuário, senha e um botão de login.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/desktop_activate_lblm2.png)
> 
> Os clientes do Tableau Cloud serão redirecionados para entrar no servidor Cloud.
> 
> ![Uma tela de login do Tableau Cloud exibindo um formulário para os usuários inserirem seus endereços de e-mail e efetuarem login.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/desktop_deploy_activate_cloud.png)

> Preencha a página de registro, se necessário, e clique em Registrar. Quando seu registro estiver concluído, o Tableau Prep Builder será aberto e você poderá começar a preparar seus dados.

> Novo no Tableau Prep Builder? Experimente [tutorial de Introdução](https://help.tableau.com/current/prep/pt-br/help.htm#prep_get_started.htm) para saber como criar o seu primeiro fluxo.

## Ativar o produto off-line

**Observação:** os instaladores do Apple Silicon para Tableau Desktop e Tableau Prep Builder atualmente não oferecem suporte à ativação off-line. Esta funcionalidade está planejada para uma versão futura. Se precisar ativar offline, use os instaladores baseados em Intel.

Se você estiver instalando o produto em um computador sem acesso à Internet, ou se o firewall ou proxy da sua empresa restringir o acesso ao site `licensing.tableau.com`, execute as etapas abaixo para concluir a ativação do produto. Você precisará entrar em outro computador com acesso à Internet para concluir todas as etapas deste procedimento.

Caso você esteja atualizando versões e tenha pago a manutenção desde a última vez em que concluiu a ativação off-line (somente Tableau Desktop), entre em contato com o [atendimento ao cliente do Tableau](mailto:customerservice@tableau.com) por e-mail para obter uma chave do produto atualizada antes de continuar com a ativação off-line.

Para ativar o Tableau Prep Builder off-line, você precisará da chave do produto e do Tableau Desktop versão 2018.1 ou posterior instalado no mesmo computador que está off-line.

1. Na caixa de diálogo Ativar o Tableau, clique em Ativar com uma chave do produto.
    
    ![Tela de ativação do Tableau com opções para usar uma chave de produto ou fazer login em um servidor](/tableau/current/pt-br/desktopdeploy/pt-br/Img/desktop_deploy_offline_act.png)
2. Insira a chave do produto e clique em Ativar.
    
    ![Uma janela de ativação do Tableau. Digite uma chave de produto para ativar o software. É fornecido um link para o site de suporte do Tableau.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/Offline_activate_prod_key.png)
3. O Tableau solicita que você salve um arquivo que possa ser usado na ativação offline. Clique em Salvar.
    
    ![Uma mensagem de erro de ativação do Tableau.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/OfflineActivation_SaveDialog.png)
    
    **Observação:** se você estiver realizando o processo de ativação offline devido a restrições do firewall ou do proxy, talvez não receba uma solicitação para salvar o arquivo de ativação. Neste caso, desconecte manualmente o computador da rede e, em seguida, reinicie este procedimento de modo que você possa ser solicitado a salvar o arquivo de ativação.
4. Salve o arquivo em um local que você possa alcançar usando um computador com acesso à Internet. Use o nome de arquivo padrão (`offline.tlq`).
5. Clique em **Sair**.
6. De um computador com acesso à Internet, abra o navegador e vá até a página [Ativação](http://www.tableau.com/pt-br/support/activation) no site do Tableau.
7. Complete as instruções da Ativação offline para enviar o arquivo `offline.tlq` e criar um arquivo `activation.tlf`.
8. Salve o arquivo `activation.tlf` e copie-o para o computador no qual você instalou o Tableau Desktop.
9. No computador offline, clique duas vezes no arquivo `activation.tlf` para realizar a ativação offline.

1. Inicie o Tableau Desktop.
2. No menu superior, selecione Ajuda > Gerenciar chaves do produto.
3. Na caixa de diálogo Gerenciar chaves do produto, clique em Ativar.
    
    ![Caixa de diálogo Gerenciar chaves de produto com o botão Ativar destacado.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/prep_offlineactivate.png)
4. Clique em Ativar com uma chave do produto, insira a chave do produto do Tableau Prep Builder e clique em **Ativar**.
    
    ![Tela de ativação do Tableau com opções para usar uma chave de produto ou fazer login em um servidor](/tableau/current/pt-br/desktopdeploy/pt-br/Img/desktop_deploy_offline_act.png)
5. O Tableau Desktop detecta que você está off-line e mostra a mensagem a seguir. Clique em Salvar para criar um arquivo de ativação.
    
    ![Janela de ativação offline do Tableau Prep indicando que o produto não pôde ser ativado.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/prep_offline_activation2.png)
6. Salve o arquivo em um local que você possa acessar no computador off-line. Use o nome de arquivo padrão (`offline.tlq`).
7. De um computador com acesso à Internet, abra o navegador e vá até a página [Ativação](http://www.tableau.com/pt-br/support/activation) no site do Tableau.
8. Siga as instruções, selecione o arquivo (`offline.tlq`) recém-criado e carregue-o para criar um arquivo `activation.tlf`. Esse arquivo será necessário para ativar o Tableau Prep Builder.
    
    ![Etapas de solução de problemas de ativação offline do Tableau Prep.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/prep_offline_activation3.png)
9. Clique em Carregar arquivo de ativação. Você deve receber uma caixa de diálogo de confirmação de que o envio foi bem-sucedido.
    
    ![Mensagem de confirmação de ativação bem-sucedida do Tableau Prep offline.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/prep_offline_activation4.png)
10. Na caixa de diálogo de confirmação, clique no link para baixar o arquivo de ativação para concluir o processo de ativação.
11. Copie o arquivo activation.tlf para o computador em que você instalou o Tableau Prep Builder.
12. No computador off-line, clique duas vezes no arquivo activation.tlf para realizar a ativação off-line.
13. Feche o Tableau Desktop.
14. Inicie o Tableau Prep Builder. Você será solicitado a preencher o formulário do processo de registro para registrar o produto. Se você registrou um produto do Tableau anteriormente, os campos poderão ser preenchidos automaticamente.