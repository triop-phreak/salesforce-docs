---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c43211751f34164479e512c44b30a11c2333d57384d404cc7f963a502b6002b
title: Solucionar problemas de uso do espaço em disco nos nós do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/trouble_disk_space.md
canonical_url: https://help.tableau.com/current/server/pt-br/trouble_disk_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e78a43306a2a16a41121f984dd3fb9bd02f1c6199a85635a6e51ed9ad09f14ed
description: Troubleshoot and reduce disk space usage on Tableau Server nodes.
---
[Pular para o conteúdo principal](#main-content)

# Solucionar problemas de uso do espaço em disco nos nós do Tableau Server

Quando um espaço em disco disponível em um nó do Tableau Server for pequeno, o desempenho pode se prejudicado. Se o espaço livre estiver muito baixo, o Tableau Server pode começar a funcionar de maneira instável.

Para monitorar o espaço livre em disco, configure o Tableau Server para salvar as informações de utilização do disco (este recurso está ativado por padrão) e, se desejado, habilite as notificações por e-mail sobre o pouco espaço em disco. Para obter mais informações, consulte [Configurar notificação de evento do servidor](https://help.tableau.com/current/server/pt-br/email.htm).

**Observação:** o monitoramento do espaço em disco mede o espaço livre em disco de cada nó do servidor. O espaço disponível pode ser prejudicado por programas ou processos que não são parte do Tableau Server.

Se acreditar que a instalação do Tableau Server está sendo executada com limitações de espaço em disco disponível, adote medidas para liberar mais espaço. Este tópico sugere algumas maneiras de você fazer isso. Você também pode encontrar informações úteis na Base de conhecimento do Tableau: [Após ficar sem espaço no disco rígido, alguns processos não podem ser iniciados](https://help.salesforce.com/s/articleView?id=001471670&type=1 "Artigo da base de conhecimento sobre a falta de espaço em disco impedindo que os processos iniciem").

## Visualização do uso de disco nos nós do Tableau Server

Quando o monitoramento de utilização de espaço em disco está ativado (esse é o padrão), os administradores do servidor podem usar a exibição administrativa [Espaço em disco do servidor](https://help.tableau.com/current/server/pt-br/adminview_space_all_nodes.htm) para ver a utilização atual do espaço em disco e um mês de utilização de dados nos nós do Tableau Server. Use essa exibição para ajudá-lo a determinar se um de seus nós de servidor estiver passando por variações de utilização de espaço ou se a utilização de espaço tiver aumentado ao longo do tempo.

## Limpeza de arquivos relacionados ao Tableau Server

Para minimizar o espaço em disco usado pelo Tableau Server, apague arquivos desnecessários.

Use o comando [`tsm maintenance cleanup`](https://help.tableau.com/current/server/pt-br/cli_maintenance_tsm.htm#cleanup) para remover arquivos de log, arquivos temporários e entradas desnecessárias no banco de dados PostgreSQL. Se desejar salvar os logs antes de limpá-los, é possível criar um arquivo. Para obter mais informações, consulte [Remover arquivos desnecessários](https://help.tableau.com/current/server/pt-br/maintenance_cleanup.htm).

Depois que você tiver limpado os arquivos de registro e os arquivos temporários, poderá ser necessário usar exibições administrativas para determinar quais pastas de trabalho e fontes de dados estão ocupando mais espaço em seu servidor e se alguma delas não está sendo usada. Para obter mais informações, consulte [Exibições administrativas](https://help.tableau.com/current/server/pt-br/adminview.htm) .

## Redução dos registros do serviço de coordenação

O Serviço de coordenação pode gerar um grande número de registros de transação durante o funcionamento normal. Por padrão, o Serviço de coordenação reunirá essas informações, criando um instantâneo para cada 100.000 registros de transação e excluindo instantâneos com mais de cinco dias. Se houver menos de 100.000 registros de transação, nenhum instantâneo será criado e os registros permanecerão no local até que o limite de registro de transação seja atingido. Como resultado, o espaço em disco poderá ser reduzido à medida que os registros forem acumulados. Por padrão, os registros e instantâneos são salvos no diretório de dados do Tableau Server: `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\appzookeeper\<n>\version-2`.

Se houver falta de espaço em disco devido a registros de transação antigos, a instalação do Tableau Server poderá gerar menos de 100.000 registros diariamente. Você pode ajustar o número de registros necessários para acionar a criação de um instantâneo usando a opção `zookeeper.config.snapCount` :

`tsm configuration set -k zookeeper.config.snapCount -v <transaction_log_count>`

`tsm pending-changes apply`

Para obter mais informações, consulte [zookeeper.config.snapCount](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm#zookeeper_snapCount).

#### Não é possível acessar o Tableau Server ou a interface do usuário da Web do TSM depois de ficar sem espaço em disco

Para evitar a falta de espaço em disco, considere configurar as notificações de pouco espaço em disco para informar quando o espaço atingir um tamanho predeterminado. Para obter mais informações, consulte [Configurar notificação de evento do servidor](https://help.tableau.com/current/server/pt-br/email.htm).

Se você ficar sem espaço em disco, poderá ter problemas para acessar o Tableau Server ou o TSM usando a interface do usuário na Web. Para corrigir esse problema, exclua os arquivos estranhos para liberar espaço em disco e force a reconfiguração do servidor definindo uma chave inexistente.

1. No nó inicial, abra um prompt de comando como um administrador.
2. Definir uma chave de configuração inexistente:
    
    `tsm configuration set -k foo -v bar --force-keys`
3. Aplique as alterações para forçar a reconfiguração:
    
    `tsm pending-changes apply`

Definir uma chave inexistente não terá impacto no Tableau.