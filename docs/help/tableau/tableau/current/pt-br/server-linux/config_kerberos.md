---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 256542280e4eb9229acf9275b8bf28d33adf7c23b78a2817fc4b5546a484d7cd
title: Configurar o Kerberos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/config_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/config_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce35e18b80f1bcbffa10be7a65ed00e161b9b0e93cbe5498e3baa9f0973c7482
description: Configure Tableau Server for Kerberos to provide single sign-on across your organization.
---
[Pular para o conteúdo principal](#main-content)

# Configurar o Kerberos

É possível configurar o Tableau Server para usar o Kerberos. Isso permite oferecer uma experiência de logon único (SSO) em todos os aplicativos da empresa. Antes de configurar o Tableau Server para Kerberos tenha certeza de que o seu ambiente atende aos [Requisitos do Kerberos](https://help.tableau.com/current/server-linux/pt-br/kerberos_requ.htm).

**Observação:** a delegação restrita do Kerberos para SSO para Tableau Server não é aceita. (Delegação restrita para fontes de dados é aceita.) Para obter mais informações, consulte Logon único, SSO em [Requisitos do Kerberos](https://help.tableau.com/current/server-linux/pt-br/kerberos_requ.htm).

Para configurar o Kerberos, é necessário habilitar o Kerberos primeiro e depois especificar um arquivo keytab para a autenticação do usuário. O arquivo keytab especificado deve ser configurado com um nome de provedor de serviços para o Tableau Server, com o propósito de autenticação do usuário. Se estiver usando a autenticação do Kerberos para as fontes de dados, essas credenciais deverão ser incluídas no arquivo keytab único especificado durante a configuração do Kerberos no Tableau Server.

Como parte do seu plano de recuperação de desastres, recomendamos manter um backup do arquivo keytab em um local seguro fora do Tableau Server. O arquivo keytab que você adicionar ao Tableau Server será armazenado e distribuído para outros nós pelo Serviço de Arquivos do Cliente. No entanto, o arquivo não é armazenado em um formato recuperável. Consulte [Serviço de arquivo do cliente do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_process_cfs.htm).

1. Abra o TSM em um navegador:
    
    https://<tsm-computer-name>:8850. Para obter mais informações, consulte [Fazer logon na interface do usuário na Web do Tableau Services Manager](https://help.tableau.com/current/server-linux/pt-br/sign_in_tsm.htm).
2. Clique em Identidade e acesso do usuário na guia Configuração, em seguida clique em Método de autenticação.
3. Em Método de autenticação, selecione Kerberos no menu suspenso.
4. Em Kerberos, selecione Habilitar Kerberos para acesso único (SSO).
5. Para copiar o arquivo keytab para o servidor, clique em Selecionar arquivo e navegue até o arquivo em seu computador.
    
    ![Configurar a captura de tela do Kerberos](/tableau/current/pt-br/server-linux/pt-br/Img/tsm-ui-kerberos.png)
6. Clique em Salvar alterações pendentes após ter inserido as informações de configuração.
7. Clique em Alterações pendentes na parte superior da página:
    
    ![Barra de ferramentas do Tableau Server Manager indicando que há alterações pendentes.](/tableau/current/pt-br/server-linux/pt-br/Img/tsm-ui-pending-changes-btn.png)
8. Clique em Aplicar alterações e reiniciar.

1. Copie o arquivo keytab para o computador que executa o Tableau Server e execute o seguinte comando para definir as permissões do arquivo:
    
    `chmod 644 "/path/keytab_file"`
    
    Se estiver usando o Tableau Server em uma implementação de cluster distribuído, então será necessário distribuir manualmente o arquivo keytab em cada nó e depois definir as permissões. Copie o arquivo keytab para o mesmo diretório em cada nó do cluster. Após copiar o arquivo keytab em cada nó e definir suas permissões, execute os seguintes comandos TSM em um nó. A configuração será propagada para cada nó.
2. Digite o seguinte comando para especificar a localização e o nome do arquivo keytab:
    
    `tsm authentication kerberos configure --keytab-file <path-to-keytab_file>`
3. Digite o seguinte comando para habilitar o Kerberos:
    
    `tsm authentication kerberos enable`
4. Execute `tsm pending-changes apply` para aplicar as alterações.
    
    Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm#pending-changes-apply).

## Confirmar configuração de logon único

Quando o Tableau Server tiver reiniciado, teste a sua configuração do Kerberos de um navegador da web em um computador diferente digitando o nome do Tableau Server na janela URL:

![Uma janela em branco do navegador da Web exibe "http://tableau\_server" na barra de endereço.](/tableau/current/pt-br/server-linux/pt-br/Img/saml_browser.png)

Você deve ser autenticado automaticamente no Tableau Server.