---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb3319c9bbf25721cf02dc5272c9964b051d7103531e3629c17ab654a3fc5726
title: Migrar do licenciamento baseado em núcleo para o licenciamento baseado em função
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/licensing_migrate_from_core.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/licensing_migrate_from_core.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d02742b26a8951bd751d23858717de475c8127d026a226bccadd2547de2f12a
description: Migrate Tableau Server from core-based to role-based licensing.
---
[Pular para o conteúdo principal](#main-content)

# Migrar do licenciamento baseado em núcleo para o licenciamento baseado em função

Você pode migrar o Tableau Server de uma métrica de licença baseada em núcleo (que conta os núcleos do processador no qual o Tableau Server está instalado) para uma métrica de licença baseada em função (que conta os usuários nomeados). Para obter mais informações sobre as métricas de licenciamento, consulte [Visão geral do licenciamento](https://help.tableau.com/current/server-linux/pt-br/license_server_overview.htm#Licensing%20Overview).

## Preparar para migração para licenciamento baseado em função

As licenças baseadas em núcleo permitem um número de usuários ilimitado, incluindo contas de visitante de apenas exibição. Cada usuário possui uma função de site ao ser adicionado ao Tableau Server, e esses usuários e funções são mantidos quando a licença é alterada. Como as licenças baseadas em função limitam o número de usuários, é necessário garantir que as novas licenças baseadas em função acomode o número de usuários atualmente conectados ao Tableau Server, incluindo os que usam contas de visitante no momento.

> [!IMPORTANT]
> 
> caso as novas licenças baseadas em função não acomodem o número total de usuários, alguns deles serão movidos para a função no site de **Não licenciado**, que pode consumir muita CPU. Se você tiver um grande número de usuários, os processos do servidor de aplicativos podem ficar indisponíveis até que todos os usuários sejam processados. Esta operação pode levar horas para ser concluída, portanto, planeje adequadamente.

Antes de migrar, verifique se você tem licenças de usuário e chaves do produto correspondentes para permitir que todos os usuários acessem o Tableau Server após a conclusão da migração:

- Faça logon no [Portal do Cliente do Tableau](http://customer.tableausoftware.com/) para verificar licenças e copiar as chaves do produto correspondentes.
- Para saber mais sobre as funções que os usuários exercem no site, consulte [Definir funções dos usuários no site](https://help.tableau.com/current/server-linux/pt-br/users_site_roles.htm).
- Para contar o número de usuários na instalação do Tableau Server, exporte uma lista de usuários para contá-los com uma ferramenta como o Microsoft Excel. Para saber mais sobre como exportar uma lista de usuários, consulte [Exportar uma lista de usuários](http://kb.tableau.com/articles/howto/exporting-user-list?lang=pt-br).
- Para reduzir a carga de CPU, remova os usuários que não existem ou que não precisam de acesso mais do seu ambiente antes de migrar.
- Se você estiver usando Active Directory e usuários não licenciados permanecerem no servidor, desativar a sincronização para a migração pode impedir que as licenças sejam concedidas automaticamente aos grupos sincronizados.

## Migrar para licenciamento baseado em função

Para migrar para o licenciamento baseado em função, é necessário interromper o Tableau Server, desativar a chave do produto baseada no núcleo, ativar as chaves do produto baseadas em função e, em seguida, iniciar o Tableau Server. Como esse processo resultará em uma reinicialização do Tableau Server e causará um tempo de inatividade para os usuários do Tableau Server, é necessário migrar o licenciamento durante um período de baixo uso.

1. Interrompa o Tableau Server:
    
    Use o comando [`tsm stop`](https://help.tableau.com/current/server-linux/pt-br/cli_stop_tsm.htm).
2. Desativar as chaves do produto baseadas em núcleo:
    
    Use o comando [`tsm licenses deactivate`](https://help.tableau.com/current/server-linux/pt-br/cli_licenses_tsm.htm#TSMDeactivate) com as chaves do produto baseadas em núcleo.
3. Ativar as chaves do produto baseadas em função:
    
    Use o comando [`tsm licenses activate`](https://help.tableau.com/current/server-linux/pt-br/cli_licenses_tsm.htm#TSMActivate) com as chaves do produto baseadas em função.
4. Inicie o Tableau Server:
    
    Use o comando [`tsm start`](https://help.tableau.com/current/server-linux/pt-br/cli_start_tsm.htm).

## Usar licenças baseadas em função em um servidor com licenciamento baseado em núcleo

A versão 2018.1 do Tableau Server permite adicionar licenças baseadas em função com a função de Creator às instalações do Tableau Server com licenciamento baseado em núcleo.

**Observação:** se você atualizar uma instalação do Tableau Server para 2018.1 sem ativar as licenças baseadas em função, o Tableau Server continuará funcionando da mesma forma que antes, sem alterações na interface do usuário ou nas permissões do Tableau Server, exceto que a função no site de **Viewer** será renomeada para **Somente leitura**. Na versão 2018.2, a função no site de **Somente leitura** ficou obsoleta e se tornou novamente a função no site de **Viewer**.

Quando as licenças de **Creator** são adicionadas ao Tableau Server, todos os usuários de Administrador do servidor são obrigados a ter funções de licença de **Creator**, o que pode exigir licenças adicionais. Os administradores podem ativar licenças adicionais de **Creator** usando o comando `tsm licenses activate` no Tableau Server para aumentar a capacidade do usuário licenciado. A ativação dessas licenças baseadas em função fornece uma combinação dos recursos concedidos pelas licenças baseadas em função de Creator e daqueles concedidos pela licença baseada em núcleo. Para saber mais sobre os diferentes tipos de licenças baseadas em função, consulte [Licenças baseadas em função](https://help.tableau.com/current/server-linux/pt-br/license_server_overview.htm#user-based).

**Observação:** o número de usuários ilimitados com acesso total ao Tableau Server sob o licenciamento baseado em núcleo tem recursos equivalentes aos usuários com uma licença de **Explorer** com licenciamento baseado em função. A funcionalidade de **Creator** é limitada aos modelos de licença de usuário definidos.

Por exemplo, se uma instalação do Tableau Server tiver uma licença de 16 núcleos que inclua acesso de visitante e você adicionar chaves de licença Updatable Subscription License (USL) com 10 licenças de Creator, esse servidor terá os seguintes recursos:

- Um limite de 16 núcleos de processadores no hardware que executa o Tableau Server
- Acesso de visitantes
- As licenças de Explorer/Viewer ilimitadas (das licenças de usuário ilimitadas fornecidas com uma licença de núcleo)
- 10 licenças de Creator

### Exemplo de conclusão de uma migração do licenciamento baseado em núcleo

Para reforçar o exemplo acima: se a licença baseada em núcleo foi desativada, os seguintes recursos estarão disponíveis:

- Não há limites no hardware do servidor
- Sem acesso de visitantes
- 10 licenças de Creator

Se você adicionasse 50 licenças de Explorer e 200 de Viewer, após desativar a licença baseada em núcleo, os seguintes recursos estariam disponíveis:

- Não há limites no hardware do servidor
- Sem acesso de visitantes
- 10 licenças de Creator
- 50 licenças de Explorer
- 200 licenças de Viewer