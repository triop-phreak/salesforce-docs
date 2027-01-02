---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82beb5a6ee22576633006e6c03dacad4cd1292ff3ba19f28dac71ac9cfeac3a8
title: Atualização de vários nós - Executar script de atualização
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server/pt-br/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 52102cc84ed17d8ae65cc61ad28fdc393411eb522933c11f64fa9800f14af75e
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[Pular para o conteúdo principal](#main-content)

# Atualização de vários nós - Executar script de atualização

**Observação importante:** em ambientes que usam a autenticação do Active Directory, a conta que executa o script de atualização deve ser um usuário de domínio. Esse usuário também deve ser membro do grupo de administradores locais no nó inicial. Executar o script com uma conta local que não faz parte do domínio resulta em um erro de comunicação do Active Directory.

## Executar o script de atualização

1. Depois de instalar a nova versão _em cada nó do cluster_, execute o script de atualização no nó inicial para concluir a atualização. Se o Tableau Server estiver sendo executado, o script informará isso e perguntará se deve interrompê-lo. O Tableau Server deve ser interrompido para executar o script de atualização.
    
    Se a última tela de instalação ainda estiver aberta, você poderá selecionar Iniciar o script de atualização automaticamente e uma janela de comando será aberta para executar o script. Ou você poderá executar o script diretamente de um prompt de comando.
    
    **Observação:** se o script de atualização falhar, detalhes sobre a falha serão exibidos na janela de comando e você poderá refazer o script para tentar a atualização novamente. O script reinicia no ponto em que falhou. Isso economiza tempo e é um bom começo se o upgrade falhar. Para obter mais informações, consulte [Falhas de atualização](https://help.tableau.com/current/server/pt-br/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting).
    
    - Para executar o script de atualização no programa de configuração:
        
        1. Selecione Iniciar o script de atualização automaticamente e clique em OK:
            
            ![Uma caixa de diálogo que indica que a atualização do Tableau Server ainda está em andamento.](/tableau/current/pt-br/server/pt-br/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. Uma janela de comando será aberta para o script. Como você está conectado como um usuário com direitos de administrador local, o script será executado usando suas credenciais. Se solicitado, digite a senha.
        
        Clicar em OK fechará a caixa de diálogo do programa de instalação. Se você desmarcar a opção para iniciar automaticamente o script de atualização, precisará executá-lo manualmente na linha de comando.
    - Para executar o script de atualização no prompt de comando:
        
        1. Abra um prompt de comando como administrador.
            
            Você deve abrir uma nova janela de comando porque o programa Configuração atualiza o caminho para a nova instalação.
        2. Acesse o diretório de scripts da nova versão que você acabou de instalar.
            
            Como padrão:
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. Execute o script de atualização:
            
            `upgrade-tsm`
            
            Como você está conectado como um usuário com direitos de administrador local, o script será executado usando suas credenciais. Se solicitado, digite a senha. É possível especificar um usuário e senha diferentes ao usar as opções `--username` e `--password`.
            
            Para ver todas as opções para o script upgrade-tsm, use a opção `-h`:
            
            `upgrade-tsm -h`
        
        Levará um tempo para que o script de atualização seja concluído.
2. Quando o script de atualização for concluído, inicie o Tableau Server. Você pode fazer isso na interface do usuário na Web do TSM ou em um prompt de comando:
    
    - No TSM, clique em Tableau Server está parado e Iniciar Tableau Server.:
        
        ![Menu suspenso com a opção Iniciar Tableau Server selecionada.](/tableau/current/pt-br/server/pt-br/Img/tsm-ui-start-server.png)
    - Em um prompt de comando:
        
        1. Abra um novo prompt de comando como administrador.
        2. Insira este comando:
            
            `tsm start`

Continue para [Verificar a atualização do Tableau Server](https://help.tableau.com/current/server/pt-br/server-upgrade-baseline-verify-ug.htm).