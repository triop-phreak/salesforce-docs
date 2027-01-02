---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d93505ecd4526ea76253392ed572e8574434d551f6578f383332c8797fe4d5ba
title: Solucionar problemas dos processos do servidor
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/service_status_troubleshoot.md
canonical_url: https://help.tableau.com/current/server/pt-br/service_status_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be1148f0f983ff924ec71e7cead6223e9ac1869cd1d595f3544c7528203d2ccb
description: Troubleshoot Tableau Server process status issues.
---
[Pular para o conteúdo principal](#main-content)

# Solucionar problemas dos processos do servidor

**Observação**: as informações neste artigo se referem ao status da página do Tableau Server. Para obter informações sobre o status da página do Tableau Server e do TSM, consulte [Exibir o status de processos do servidor](https://help.tableau.com/current/server/pt-br/service_viewstatus.htm).

Quando o Tableau Server esiver funcionando corretamente, os processos serão mostrados como Ativo, Ocupado ou Passivo (Repositório). Se houver informações adicionais, uma mensagem irá aparecer sob o ícone de status:

![O arquivo está pronto para remoção.](/tableau/current/pt-br/server/pt-br/Img/status_filestore_ready.png)

Possíveis indicadores de status são:

![Seis marcadores de status diferentes: ativo, ocupado, passivo, sem licença, inativo e status indisponível.](/tableau/current/pt-br/server/pt-br/Img/status2.png)

Se você estiver vendo várias mensagens ![Ícone Status inativo.](/tableau/current/pt-br/server/pt-br/Img/icon_status_down.png)**Status: desativado**, verifique se a senha da conta de serviço Run As não expirou. Se a senha tiver expirado, você deve atualizá-la no Tableau Server, consulte [Atualização da senha da conta de serviço Run As](https://help.tableau.com/current/server/pt-br/runas_acct.htm#Updating). Alterações de permissão relacionadas à conta de serviço Run As também podem causar várias falhas de serviço, consulte [Verificar permissões de pasta](https://help.tableau.com/current/server/pt-br/runas_confirm_read_ex.htm).

**Observação:** o Tableau Server foi projetado para ser autocorretivo. Se um serviço ou processo parar de responder ou falhar, o Tableau Server tentará reiniciá-lo. Isso pode levar de 15 a 30 minutos para ser concluído. Por isso, reagir imediatamente a alertas de serviço ou processo pode ser contraproducente, especialmente em uma instalação com serviços redundantes que podem lidar com solicitações durante a reinicialização.

As seções a seguir fornecem recomendações sobre a solução de problemas para mensagens de status que podem ser visualizadas.

## Controlador do cluster

Esta mensagem só será exibida se você tiver mais de dois nós.

![Ícone Status inativo.](/tableau/current/pt-br/server/pt-br/Img/icon_status_down.png) **Status: inativo**; **Mensagem: "Nó danificado"**

Um ou mais dos seguintes é verdadeiro:

- O repositório do nó foi interrompido.
- O nó não pode responder a failover em outro lugar do cluster.
- Se o Tableau Server estiver configurado para alta disponibilidade e este for o repositório ativo, o failover ao repositório secundário é feito.
- Não há status disponível para o repositório ou armazenamento de arquivo neste nó.

Não é necessária nenhuma ação, a menos que o controlador de cluster esteja frequentemente fora do ar, ou esteja fora do ar por um longo período de tempo.

Caso ocorra, realize as seguintes ações, em ordem, até que o problema seja resolvido:

1. Verifique o espaço em disco. Se houver pouco espaço em disco, salve os arquivos de registro (use [`tsm maintenance ziplogs`](https://help.tableau.com/current/server/pt-br/cli_maintenance_tsm.htm#tsm4ziplogs)) caso precise deles para o Suporte, e então remova os arquivos desnecessários.
2. Reinicie o Tableau Server.
3. Se o controle de cluster continuar fora do ar, salve os arquivos de registro ([`tsm maintenance ziplogs`](https://help.tableau.com/current/server/pt-br/cli_maintenance_tsm.htm#tsm4ziplogs)) e entre em contato com o Suporte.

## Armazenamento de arquivo

O status de Armazenamento de arquivo reflete somente o estado do armazenamento de arquivo quando a página foi carregada.

Um status ativo (![Ícone Sucesso ativo.](/tableau/current/pt-br/server/pt-br/Img/icon_status_active.png)) sem mensagens indica que nenhuma extração estava sendo sincronizada quando a página foi carregada. É possível que o trabalho atual "catch-all" esteja em execução, sincronizando as extrações.

![Ícone Status ocupado.](/tableau/current/pt-br/server/pt-br/Img/icon_status_busy.png) **Status: ocupado**; **Mensagem: "Sincronizando"**

"Sincronizando" normalmente indica que as extrações estavam sendo sincronizadas entre nós de Armazenamento de arquivo quando a página foi carregada.

No entanto, a mensagem "sincronizando" também é retornada após a instalação (em um nó único nó e em vários nós). Depois da inicialização do Tableau , o status deve desaparecer dentro de 15 ou 20 minutos.

![Ícone Status inativo.](/tableau/current/pt-br/server/pt-br/Img/icon_status_down.png) **Status: inativo**; **"Extrações de dados não disponíveis"**

Em uma instalação de nó único: "Extrações de dados não disponíveis" indica que extrações existentes podem estar disponíveis, mas haverá uma falha ao publicar/atualizar. Em instalações de vários nós, esta mensagem indica que a sincronização de extração não será bem sucedida neste nó.

Não é necessária nenhuma ação, a menos que o Armazenamento de arquivo esteja frequentemente fora do ar, ou esteja fora do ar por um longo período de tempo.

Caso ocorra, realize as seguintes ações, em ordem, até que o problema seja resolvido:

1. Verifique o espaço em disco. Se houver pouco espaço em disco, salve os arquivos de registro (use [`tsm maintenance ziplogs`](https://help.tableau.com/current/server/pt-br/cli_maintenance_tsm.htm#tsm4ziplogs)) caso precise deles para o Suporte, e então remova os arquivos desnecessários.
2. Reinicie o Tableau Server.
3. Se o Armazenamento de arquivo continuar inativo, salve os arquivos de registro ([`tsm maintenance ziplogs`](https://help.tableau.com/current/server/pt-br/cli_maintenance_tsm.htm#tsm4ziplogs)) e entre em contato com o Suporte.

![Ícone Status ocupado.](/tableau/current/pt-br/server/pt-br/Img/icon_status_busy.png) **Status: ocupado**; **"Descomissionando"**

Esta mensagem indica que este armazenamento de arquivo está no modo somente leitura e que quaisquer arquivos únicos neste nó serão replicados em outros nós de Armazenamento de arquivo.

Para remover este nó, espere até que a mensagem mude para "Pronto para remoção".

![Ícone Sucesso ativo.](/tableau/current/pt-br/server/pt-br/Img/icon_status_active.png) **Status: ativo**; **"Pronto para remoção"**

Essa mensagem indica que o Armazenamento de arquivo está no modo somente leitura.

É possível interromper com segurança o cluster ([`tsm stop`](https://help.tableau.com/current/server/pt-br/cli_stop_tsm.htm#stop)) e remover os processos de armazenamento de arquivos, ou remover o nó inteiro.

![Ícone Sucesso ativo.](/tableau/current/pt-br/server/pt-br/Img/icon_status_active.png) **Status: ativo**; **"Falha no descomissionamento"**

Essa mensagem indica que o Armazenamento de arquivo está no modo somente leitura, e que ocorreu pelo menos uma falha de arquivo único ao replicar para outro nó de Armazenamento de arquivo.

Para resolver uma falha no descomissionamento:

1. Execute o comando [`tsm topology filestore decommission`](https://help.tableau.com/current/server/pt-br/cli_topology_tsm.htm#TSMDecommission) novamente.
2. Verifique o espaço no disco em outros nós de Armazenamento de arquivo. Haverá uma falha no descomissionamento se outro nó de Armazenamento de arquivo não tiver espaço suficiente para armazenar todas as extrações.
3. Verifique o arquivo `tsm.log` no nó inicial e nos adicionais para encontrar possíveis erros.
4. Interrompa o Tableau Server ([`tsm stop`](https://help.tableau.com/current/server/pt-br/cli_stop_tsm.htm#stop)) e tente executar o comando [`tsm topology filestore decommission`](https://help.tableau.com/current/server/pt-br/cli_topology_tsm.htm#TSMDecommission) novamente.
5. Coloque o nó de Armazenamento de arquivo de volta no modo de leitura/gravação ([`tsm topology filestore recommission`](https://help.tableau.com/current/server/pt-br/cli_topology_tsm.htm#topology-recommission)), salve os registros e entre em contato com o Suporte.
6. Com o Suporte: copie e mescle o diretório `extracts` deste nó de Armazenamento de arquivo com o mesmo diretório em outro nó de Armazenamento de arquivo.

## Index and Search Server

![Ícone Status passivo.](/tableau/current/pt-br/server/pt-br/Img/icon_status_passive.png)**Status: passivo**; **Mensagem: n/a**

Em ambientes com vários nós, um status passivo indica que o nó está funcionando conforme o esperado, mas não pode ingressar no cluster e receber tráfego.

Para obter o processo do Index and Search Server para o status ativo:

1. Use o comando [tsm topology set-process](https://help.tableau.com/current/server/pt-br/cli_topology_tsm.htm#TSMSetProcess) para remover os processos passivos do Index e do Search Server dos nós.
    
    tsm topology set-process -n <Node> -pr indexandsearchserver -c 0
2. Aplique as alterações ([tsm pending-changes apply](https://help.tableau.com/current/server/pt-br/cli_pending-changes.htm#pending-changes-apply)).
3. Reinicie o Tableau Server ([tsm restart](https://help.tableau.com/current/server/pt-br/cli_restart_tsm.htm#restart)).
4. Use o comando [tsm topology set-process](https://help.tableau.com/current/server/pt-br/cli_topology_tsm.htm#TSMSetProcess) para incluir o processo Index and Search Server em nós um por vez.
    
    tsm topology set-process -n <Node> -pr indexandsearchserver -c 1
5. Aplique as alterações ([tsm pending-changes apply](https://help.tableau.com/current/server/pt-br/cli_pending-changes.htm#pending-changes-apply) --ignore-warnings).
6. Reinicie o Tableau Server ([tsm restart](https://help.tableau.com/current/server/pt-br/cli_restart_tsm.htm#restart)).
7. Use o comando [tsm status](https://help.tableau.com/current/server/pt-br/cli_status_tsm.htm) para verificar o status de `indexandsearchserver` nos nós afetados.

## Repositório

![Ícone Status ocupado.](/tableau/current/pt-br/server/pt-br/Img/icon_status_busy.png)**Status: ocupado**; **Mensagem: "Configurando"**

O usuário "Configurando" indica um ou mais dos seguintes estados:

- O repositório passivo está sendo sincronizado com o repositório ativo.
- O repositório não está pronto para failover.
- O repositório pode ter levado mais de dois minutos a mais que o repositório ativo e está sendo instalado novamente (o que é mais rápido do que esperar por uma sincronização).
- Ocorreu failover e este repositório ativo anterior está reunindo-se ao cluster.

Espere até que a mensagem de status do repositório mude para "Passivo".

Se essa mensagem não aparecer, ou se demorar para aparecer:

1. Verifique o espaço no disco e o espaço livre, se possível.
2. Verifique os registros do controle de cluster por erros.
3. Reinicie o nó.

![Ícone Status ocupado.](/tableau/current/pt-br/server/pt-br/Img/icon_status_busy.png)**Status: ocupado**; **Mensagem: "Sincronizando"**

O repositório está sincronizando, por exemplo, depois de um failover.

![Ícone Status inativo.](/tableau/current/pt-br/server/pt-br/Img/icon_status_down.png)**Status: inativo**; **Mensagem: n/a**

Quando o repositório mostra um status de inativo e não há nenhuma mensagem, então, ele estará em um dos seguintes estados:

- Se a instalação estiver configurada para alta disponibilidade, ocorreu failover do repositório.
- Processos estão reiniciando com configurações de conexão de base de dados atualizadas após o failover.
- Se outro repositório ativo não estiver disponível, o Tableau Server está fora do ar.

Realize estas ações nesta ordem até que uma etapa resolva o problema:

1. Espere alguns minutos até que o controle de cluster reinicie.
2. Reinicie o Tableau Server.([`tsm restart`](https://help.tableau.com/current/server/pt-br/cli_restart_tsm.htm#restart)).
3. Verifique o espaço em disco. Se houver pouco espaço em disco, salve os arquivos de registro (use [`tsm maintenance ziplogs`](https://help.tableau.com/current/server/pt-br/cli_maintenance_tsm.htm#tsm4ziplogs)) caso precise deles para o Suporte, e então remova os arquivos desnecessários.
4. Reinicie o Tableau Server.
5. Se o repositório continuar inacessível, salve os arquivos de registro ([`tsm maintenance ziplogs`](https://help.tableau.com/current/server/pt-br/cli_maintenance_tsm.htm#tsm4ziplogs)) e entre em contato com o Suporte.

![Ícone Status passivo.](/tableau/current/pt-br/server/pt-br/Img/icon_status_passive.png)**Status: passivo**; **Mensagem: n/a**

Um status passivo sem mensagem indica que o nó está funcionando como planejado e que está pronto para failover, se necessário.

## VizQL Server

![Ícone Status sem licença.](/tableau/current/pt-br/server/pt-br/Img/icon_status_unlicensed.png)**Status: sem licença**; **Mensagem: n/a**

Para obter informações sobre o status não licenciado de um processo do VizQL Server, consulte [Manipular um processo do Server não licenciado](https://help.tableau.com/current/server/pt-br/trouble_svc_unlicensed.htm).