---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 573c475c693d2678b56c448ee4fe42225f6ea31eff090ceea6f31009840c87af
title: Atualização de vários nós - Executar script de atualização
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a333b4f61796b107d8a1c11139d5db1e84cba2647cb8c4070614b3a9c1a38fe6
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[Pular para o conteúdo principal](#main-content)

# Atualização de vários nós - Executar script de atualização

**Observação importante:** em ambientes que usam a autenticação do Active Directory, a conta que executa o script de atualização deve ser um usuário de domínio. Esse usuário também deve ser membro do grupo de administradores locais no nó inicial. Executar o script com uma conta local que não faz parte do domínio resulta em um erro de comunicação do Active Directory.

## Executar o script de atualização

1. Depois de instalar a nova versão _em cada nó do cluster_, execute o script de atualização no nó inicial para concluir a atualização.
    
    Se o Tableau Server não for interrompido ao executar o script, você será avisado pelo script que ele vai interromper o servidor. Você também pode optar por interromper o servidor antes de executar o script usando o comando `tsm stop`. O Tableau Server deve ser interrompido para concluir a atualização.
    
    As opções que precisam ser incluídas dependem da versão para a qual você está atualizando:
    
    - Versão 2019.3 ou posterior:
        
        `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm --accepteula`
        
        em que `<version_code>` é o formato longo da nova versão para a qual você está atualizando, por exemplo, `scripts.20183.18.1128.2033`.
        
        A partir da versão 2019.3.0, quando você atualizar da 2019.2.x ou posterior, o script será executado usando a conta à qual você está conectado. Se solicitado, digite a senha. Para obter mais informações, consulte [O que mudou - O que é preciso saber antes da atualização](https://help.tableau.com/current/server-linux/pt-br/upgrade_know_before.htm#NoPasswordUpgrade-19-3). É possível especificar um usuário diferente com permissões administrativas usando a opção `-u`. Você também pode especificar um usuário com permissões administrativas no computador onde o nó inicial está instalado. Será solicitada a senha do usuário administrativo.
    - Versão 2018.1 até a 2019.2.x:
        
        `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm -u <system_admin> --accepteula`
        
        em que `<version_code>` é o formato longo da nova versão para a qual você está atualizando, por exemplo, `scripts.20183.18.1128.2033` e <`system_admin`\> é um usuário com permissões administrativas no computador onde o nó inicial está instalado. Será solicitada a senha do usuário administrativo.
        
        A opção `-u` foi adicionada a partir da versão 2018.1. Para obter mais informações, consulte [O que mudou - O que é preciso saber antes da atualização](https://help.tableau.com/current/server-linux/pt-br/upgrade_know_before.htm#2018-1-upgrade-tsm).
    
    Para ver todas as opções disponíveis do script `upgrade-tsm`, use a opção `-h`. Por exemplo: 
    
    `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm -h`
2. Quando a atualização for concluída, saia da sessão de terminal e faça logon novamente. Isso garante que a sessão usará a versão atualizada do TSM.
3. Inicie o Tableau Server:
    
    `tsm start`

Continue para [Verificar a atualização do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server-upgrade-baseline-verify-ug.htm).