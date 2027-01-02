---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a833d4ce4ef3557a3bbf6c8a6e2835431d63257236d84374499b895696a2956
title: Resolver conflitos de migração de identidade
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/identity_migration_conflicts.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/identity_migration_conflicts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 088973195218ed6641b839fb8a5540af0eb8de9b6808d1d6855cabdf1d4cb514
description: Resolve identity conflicts that block the Tableau Server identity migration.
products:
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Resolver conflitos de migração de identidade

Durante a migração de identidade, o Tableau Server pode encontrar determinadas identidades de usuário que não podem ser migradas para usar o Serviço de Identidade. Quando as identidades de usuário não podem ser migradas, elas se tornam conflitos de identidade que exigem que você, como administrador, resolva manualmente.

Para garantir que as identidades de usuário sejam migradas corretamente, você deve resolver todos os conflitos de identidade antes que a migração de identidade possa ser concluída usando a página dedicada de Migração de Identidade.

## Etapa 1: resolver conflitos de identidade

Você pode resolver conflitos de identidade de algumas maneiras, dependendo do tipo de conflito. Independentemente do tipo de conflito, todas as identidades de usuário devem ser resolvidas ou endereçadas antes que você possa prosseguir para a [Etapa 2](#step2) abaixo e antes que o processo de migração de identidade possa ser concluído.

Quando ocorrerem conflitos de identidade, a migração de identidade agrupará os conflitos em tipos. Esses tipos ajudam a restringir o motivo pelo qual a migração não consegue migrar a identidade do usuário automaticamente.

Existem algumas razões pelas quais os conflitos de identidade podem ocorrer. Por exemplo, você pode ver um conflito de identidade quando a migração identificou um usuário do Tableau Server que corresponde a mais de uma identidade de usuário no armazenamento de identidades externo.

Quando os conflitos de identidade são identificados, você pode resolvê-los usando uma das seguintes opções:

- **Repetir a migração** - Essa opção move as identidades de usuário selecionadas de volta para a fila para serem migradas novamente. Depois que os trabalhos de migração forem executados novamente, é possível que os conflitos de identidade sejam resolvidos por conta própria, os conflitos de identidade originais ocorram novamente ou novos conflitos de identidade ocorram.
- **Reconhecer** - Essa opção move as identidades de usuário selecionadas para a guia Reconhecido. Ao reconhecer as identidades dos usuários, você entende que 1) esses usuários não têm identidades de usuário correspondentes em um armazenamento de identidades e, portanto, não serão migrados e 2) esses usuários não poderão entrar no Tableau Server depois que você habilitar a identidade Serviço na [Etapa 3](#step3) abaixo.
- **Reavaliar** - Quando os conflitos já foram reconhecidos, na guia Reconhecido, esta opção move as identidades de usuário selecionadas de volta ao seu estado de conflito. Essa opção lhe dá a chance de ver o conflito original, resolver o conflito ou reconhecer o conflito de identidade novamente.

### Referência rápida: conflitos de identidade

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Tipo de conflito</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Aplica-se à configuração</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Motivo do conflito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;font-weight: bold;">Action</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Todas as falhas</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Todos</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Essa guia captura todos os conflitos de identidade categorizados nas guias Sem correspondência, Ambíguo, Duplicado, Não local e Desconhecido.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Repetir a migração ou confirmar</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sem combinações</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD, LDAP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">As identidades dos usuários não têm usuários correspondentes no armazenamento de identidades externo.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Repetir a migração ou confirmar</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ambíguo</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD, LDAP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Para as identidades de usuário especificadas, há mais de uma correspondência possível no armazenamento de identidades externo.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Repetir a migração, Reconhecer ou selecione uma das identidades de usuário sugeridas</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Duplicado</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Duas identidades de usuário foram criadas usando uma conta do AD. Este é um artefato de funcionalidade herdada que não tem suporte no Serviço de Identidade.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Repetir a migração ou confirmar</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Não local</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Local</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Identidades de usuário associadas a um armazenamento de identidades que não é local. Esse conflito ocorre porque foram feitas alterações manuais que não são suportadas.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Repetir a migração ou confirmar</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Desconhecido</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Todos</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Esse conflito pode indicar um erro interno do Tableau Server ou um conflito de identidade causado por um motivo não listado nesta tabela.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Repetir a migração ou confirmar</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Reconhecido</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Todos</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Essa guia captura todas as identidades de usuários que não serão migradas. Esses usuários não poderão entrar no Tableau Server depois que o Tableau Server for configurado para usar o Serviço de identidade.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Repetir a migração ou confirmar</td></tr></tbody></table>

Para solucionar um conflito, siga as etapas descritas abaixo.

1. Entre no Tableau Server como um administrador.
2. No painel de navegação esquerdo, selecione Usuários (ou Todos os sites > Usuários para um Tableau Server de vários sites) e clique na página Migração de identidade.

1. Selecione uma ou mais identidades de usuário na guia Todas as falhas ou em uma das guias específicas de conflito.
2. No menu suspenso Ações, clique em Repetir migração ou Reconhecer .
    
    Se você selecionar “Repetir a migração”, as identidades do usuário podem gerar diferentes tipos de conflito. Nesse caso, resolva os conflitos, conforme necessário, até que a guia Todas as falhas exiba "0" como na imagem abaixo.
    
    ![Resumo da migração de identidade mostrando zero falhas.](/tableau/current/pt-br/server-linux/pt-br/Img/id_mig_failures_acknowledge.png)
    
    **Observação:** as identidades de usuário reconhecidas serão ignoradas nas sincronizações de grupos do Active Directory (AD) e LDAP no futuro. Se os usuários associados a essas identidades de usuários precisarem de acesso ao Tableau Server posteriormente, consulte [Solucionar problemas com a migração de identidade](https://help.tableau.com/current/server-linux/pt-br/identity_migration_troubleshoot.htm#acknowledged) para obter mais informações.

## Etapa 2: concluir a migração de identidade

Para concluir a migração de identidade, além de todos os conflitos de identidade serem resolvidos ou endereçados, todos os trabalhos de migração precisam ser executados antes que você possa habilitar o Serviço de identidade para Tableau Server.

1. Execute _um_ destes procedimentos:
    
    - Para executar os trabalhos de migração de identidade agora, ao lado do título Visão geral da migração, clique na seta suspensa Editar agendamento e selecione Executar agora.
        
        ![Menu suspenso para editar o agendamento de migração com opções para desativar ou executar agora.](/tableau/current/pt-br/server-linux/pt-br/Img/id_mig_overview_runnow.png)
    - Como alternativa, você pode aguardar a execução da migração durante o próximo horário agendado.
2. Na página Migração de identidade, confirme se a Visão geral da migração mostra 100% concluída.
    
    ![Barra de progresso da migração de identidade indicando 100% de conclusão.](/tableau/current/pt-br/server-linux/pt-br/Img/id_mig_complete.png)

## Etapa 3: configurar o Tableau Server para usar o Serviço de identidade

Após a conclusão da migração de identidade, configure o Tableau Server para usar o Serviço de identidade para garantir uma estrutura de identidade mais segura e imutável para o processo de autenticação e provisionamento de usuários.

1. Abra um prompt de comando como administrador no nó inicial (onde o TSM está instalado) no cluster.
2. Execute os seguintes comandos dependendo da versão do Tableau Server que você está executando:
    
    - Para as versões 2022.1.8 (e posteriores), 2022.3.10 (e posteriores), 2023.1.6 (e posteriores) e posteriores do Tableau Server:
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v false
        ```
    - Para as versões 2022.1-2022.1.7, 2022.3-2022.3.9 ou 2023.1-2023.1.5 do Tableau Server:
        
        ```
        tsm authentication legacy-identity-mode disable
        ```
    
    **Observação:** depois de executar um dos comandos acima, a página dedicada de Migração de identidade é removida e não está mais acessível. A página só é acessível quando `tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled` is `true` ou `tsm authentication legacy-identity-mode` está ativado.

Depois que o Tableau Server é configurado para usar o Serviço de Identidade, quando os usuários entram no Tableau Server, o Tableau Server pesquisa suas identidades de usuário usando seus identificadores no repositório de identidades configurado. A partir dos identificadores, os identificadores exclusivos universais (UUID) são retornados e usados para corresponder às identidades de usuário existentes do Tableau Server. Esse processo gera sessões para os usuários e conclui o fluxo de trabalho de autenticação.

## Etapa 4: certifique-se de que os pools de identidade estejam habilitados

1. Execute os seguintes comandos:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Observação:** a execução desses comandos faz com que o Tableau Server seja reiniciado.