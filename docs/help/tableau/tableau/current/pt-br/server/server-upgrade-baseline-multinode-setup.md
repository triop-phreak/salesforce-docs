---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa7088cb114574cca520a8231cc638a8ab7ab8e4e0f5b37a65b98957b2d7056f
title: Atualização de vários nós - Executar instalação
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/current/server/pt-br/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0109a5ce1b97effcebf563a45c429af2a16998bd8035ae4132ae75267e2f46b2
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

Continue a [Atualização de vários nós - Executar instalação em cada nó](https://help.tableau.com/current/server/pt-br/server-upgrade-baseline-multinode-setup-add-nodes.htm).