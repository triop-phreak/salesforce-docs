---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0346f520528a665b4d478598f0e98f600212c9a80e3b149faff8c31e75ac2c4a
title: Atualização de servidor único - Executar instalação
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/server-upgrade-baseline-singlenode-setup.md
canonical_url: https://help.tableau.com/current/server/pt-br/server-upgrade-baseline-singlenode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c440462911f894d77f13a814091a4f0c5e2cdad1ea3e5c092690588310bd821
description: Run Setup to upgrade a single-node Tableau Server installation.
---
[Pular para o conteúdo principal](#main-content)

# Atualização de servidor único - Executar instalação

## Executar a instalação

Siga estas etapas para atualizar uma instalação de nó único do Tableau Server.

1. Faça logon no computador com uma conta que seja membro do grupo de administradores locais.
    
    **Observação:** se o Tableau Server usar o Active Directory/LDAP para autenticação, você deverá usar uma conta de domínio ao fazer logon. Usar uma conta de administrador local resultará em erros ao executar o script de atualização.
2. Acesse a pasta na qual você copiou o programa de configuração do Tableau Server e execute-o.
3. O programa de instalação verifica os recursos do sistema para confirmar se o computador atende aos requisitos mínimos e às recomendações.
4. O programa de instalação exibe o local da sua versão existente e instalará a nova versão no mesmo local. Não é possível alterar a localização.
5. Quando a instalação for concluída, a última página do programa de instalação o informa que a atualização não foi terminada. Será preciso executar um script de atualização, `upgrade-tsm`, para concluir a atualização. Se o Tableau Server estiver sendo executado, o script informará isso e perguntará se deve interrompê-lo. O Tableau Server deve ser interrompido para concluir a atualização.
    
    **Observação:** se o script de atualização falhar, detalhes sobre a falha serão exibidos na janela de comando e você poderá refazer o script para tentar a atualização novamente. O script reinicia no ponto em que falhou. Isso economiza tempo e é um bom começo se o upgrade falhar. Para obter mais informações, consulte [Falhas de atualização](https://help.tableau.com/current/server/pt-br/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting).
    
    Execute o script de atualização de uma das seguintes formas.
    
    - No programa de instalação:
        
        1. Selecione Iniciar o script de atualização automaticamente e clique em OK:
            
            ![Uma caixa de diálogo que indica que a atualização do Tableau Server ainda está em andamento.](/tableau/current/pt-br/server/pt-br/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. Uma janela de comando será aberta para o script. Como você está conectado como um usuário com direitos de administrador local, o script será executado usando suas credenciais. Se solicitado, digite a senha.
        
        Clicar em OK fechará a caixa de diálogo do programa de instalação. Se você desmarcar a opção para iniciar automaticamente o script de atualização, precisará executá-lo manualmente na linha de comando.
    - Na linha de comando:
        
        1. No nó inicial, abra um prompt de comando como um administrador.
            
            Você deve abrir uma nova janela de comando porque o programa Configuração atualiza o caminho para a nova instalação.
        2. Navegue até a pasta de scripts da nova instalação.
            
            Como padrão:
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. Execute o script de atualização:
            
            `upgrade-tsm`
            
            Como você está conectado como um usuário com direitos de administrador local, o script será executado usando suas credenciais. Se solicitado, digite a senha. É possível especificar um usuário e senha diferentes ao executar o script usando as opções `--username` e `--password`.
            
            Para ver todas as opções do script `upgrade-tsm` , use a opção `-h`:  
            `upgrade-tsm -h`
6. Inicie o Tableau Server. Você pode fazer isso na interface do usuário na Web do TSM ou em um prompt de comando:
    
    - No TSM, clique em Tableau Server está parado e Iniciar Tableau Server.:
        
        ![Menu suspenso com a opção Iniciar Tableau Server selecionada.](/tableau/current/pt-br/server/pt-br/Img/tsm-ui-start-server.png)
    - Em um prompt de comando:
        
        1. Abra um novo prompt de comando como administrador.
        2. Insira este comando:
            
            `tsm start`
            
            Se receber um erro de que o comando não foi reconhecido, feche todas as janelas de comando e abra um prompt de comando como administrador.
7. O processo de atualização deixa suas pastas existentes no lugar. Você pode identificar isso pelo código de versão. Por exemplo:
    
    `C:\Program Files\Tableau\Tableau Server\packages\`

Continue para [Verificar a atualização do Tableau Server](https://help.tableau.com/current/server/pt-br/server-upgrade-baseline-verify-ug.htm).