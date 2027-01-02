---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 90265d68659004935639121946523fa730fa34b3d71bac4e3420346efae8864e
title: Atualização de vários nós - Executar instalação
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5e723b2cacb5d9d6fb932f8165c6d03d3d7755a388c95f3a8d70ddf0cd6312d
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[Pular para o conteúdo principal](#main-content)

# Atualização de vários nós - Executar instalação

## Executar a instalação

1. Faça logon no nó inicial com uma conta que seja membro do grupo de administradores locais.
    
    **Observação:** se o Tableau Server usar o Active Directory/LDAP para autenticação, você deverá usar uma conta de domínio ao fazer logon. Usar uma conta de administrador local resultará em erros ao executar o script de atualização.
2. Acesse a pasta na qual você copiou o programa de configuração do Tableau Server e execute-o. Isso instalará a nova versão do Tableau Server lado a lado da versão existente em execução.
3. O programa de instalação verifica os recursos do sistema para confirmar se o computador atende aos requisitos mínimos e às recomendações.
4. O programa de instalação exibe o local da sua versão existente e instalará a nova versão no mesmo local. Não é possível alterar o local de instalação.
5. Quando a instalação for concluída no nó inicial, a última página do programa de instalação o informa que a atualização não foi terminada. Será preciso executar um script de atualização para concluir a atualização. Deixe a janela de instalação aberta no nó inicial e prossiga com a instalação em todos os outros nós no cluster.
    
    **Importante:** você _deve_ instalar a nova versão em cada nó, antes de executar o script de atualização. _Não execute o script de atualização_ até que você tenha instalado a nova versão em todos os nós do cluster.

Continue a [Atualização de vários nós - Executar instalação em cada nó](https://help.tableau.com/v0.0/server/pt-br/server-upgrade-baseline-multinode-setup-add-nodes.htm).