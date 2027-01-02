---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12157eeb00e33e9d4134cb64f01068cd1c067de4b31dbb1efb0aee77a0474661
title: Solucionar problemas de instalação e atualização do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/trouble_install_upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/trouble_install_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eacec7427abaf317a0775f37fd34346c1655d07c45ce7394ff333177f9570e93
description: Troubleshoot Tableau Server install and upgrade issues.
---
[Pular para o conteúdo principal](#main-content)

# Solucionar problemas de instalação e atualização do Tableau Server

Siga as sugestões neste tópico para solucionar os problemas comuns com o Tableau Server. Para obter as etapas de solução de problemas adicionais baseadas em status do processo exibido na página Status, consulte [Solucionar problemas dos processos do servidor](https://help.tableau.com/current/server-linux/pt-br/service_status_troubleshoot.htm).

**Importante:** a partir da versão 2026.3, o Tableau Server instala serviços que exigem a extensão pgvector no banco de dados PostgreSQL (repositório).Isso já está instalado a partir da versão 2026.2 do Tableau Server, mas se estiver usando um repositório externo, talvez seja necessário instalar e configurar a extensão pgvector separadamente.Para obter detalhes, consulte [Sobre o Tableau Server e a extensão pgvector no PostgreSQL](https://help.tableau.com/current/server-linux/pt-br/server_repository_pgvector.htm).

## Etapas de solução de problemas gerais

Muitos problemas do Tableau Server podem ser abordados com as mesmas etapas básicas:

1. Certifique-se de que haja espaço em disco suficiente em cada computador executando o Tableau Server. O espaço em disco limitado pode causar uma falha na instalação, uma falha na atualização ou em problemas na execução do Tableau Server.
2. Reinicie o Tableau Server. Os problemas relacionados aos processos não completamente iniciados podem ser resolvidos ao reiniciar o Tableau Server de maneira controlada. Para reiniciar o Tableau Server, use o comando [`tsm restart`](https://help.tableau.com/current/server-linux/pt-br/cli_restart_tsm.htm#restart). Isso irá parar todos os processos associados com o Tableau Server e, em seguida, reiniciá-los.
3. Reindexe o Tableau Server. Os problemas relacionados à indexação podem ser resolvidos pela reindexação do Tableau Server. Para reindexar o Tableau Server, use o comando [`tsm maintenance reindex-search`](https://help.tableau.com/current/server-linux/pt-br/cli_maintenance_tsm.htm#tsmmaintenancereindex). Para obter mais informações, consulte [Reindexação do Tableau Index and Search Server (2023.3 e posterior)](#Reindexing) abaixo.
4. Reinicie o computador no qual o Tableau Server está sendo executado. Alguns problemas, como aqueles relacionados à conectividade da fonte de dados, podem ser resolvidos reiniciando o computador do servidor.

## Problemas comuns de instalação do Tableau Server

### Local dos registros de instalação

O log de instalação `app-install.log` está localizado em `/var/opt/tableau/tableau_server/logs` .

O arquivo de atualização `app-upgrade.log` está localizado em `/var/opt/tableau/tableau_server/logs` .

### Falha em várias tentativas de instalação

Se tentar instalar o Tableau Server e houver falha, todas as tentativas de instalação subsequentes também poderão falhar, a menos que execute o script `tableau-server-obliterate` para limpar o Tableau do computador.

Uma tentativa de instalação falha pode deixar o computador em um estado que fará com que todas as tentativas subsequentes também falhem com erros que não parecem diretamente relacionados a uma tentativa de instalação anterior. Um possível erro é:

Enabling and starting all services
+ services=(appzookeeper\* tabadmincontroller\* tabsvc\* licenseservice\* fnplicenseservice\* tabadminagent\* clientfileservice\*)
+ systemctl\_user enable appzookeeper\_0.service 'tabadmincontroller\*' 'tabsvc\*' 'licenseservice\*' fnplicenseservice\_0.service 'tabadminagent\*' 'clientfileservice\*'
++ id -ru a\_tabadminpoc
+ local unprivileged\_uid=222954
+ su -l a\_tabadminpoc -c 'XDG\_RUNTIME\_DIR=/run/user/222954 systemctl --user enable appzookeeper\_0.service tabadmincontroller\* tabsvc\* licenseservice\* fnplicenseservice\_0.service tabadminagent\* clientfileservice\*'
Failed to execute operation: No such file or directory

Para corrigir esse problema, execute o script `tableau-server-obliterate` para limpar quaisquer vestígios restantes da tentativa de instalação anterior e reinicie o computador. Para obter mais informações, consulte [Executar o script tableau-server-obliterate](https://help.tableau.com/current/server-linux/pt-br/remove_tableau.htm#RunObliterate).

**Importante:** caso tenha criado um backup do Tableau (`<file>.tsbak`) que deseja manter (por exemplo, para restaurar para a nova instalação), copie esse arquivo em um local seguro em outro computador para garantir que não seja removido ao limpar o computador com o Tableau.

### Falha na instalação devido a requisitos de hardware

Não será possível instalar o Tableau Server se o computador no qual estiver instalando não atender aos requisitos mínimos de hardware. Os requisitos se aplicam a todos os computadores nos quais o Tableau Server está sendo instalado. Para obter detalhes sobre os requisitos mínimos de hardware, consulte [Requisitos mínimos de hardware e recomendações para o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_hardware_min.htm).

### Falha na instalação ou atualização devido a requisitos de CPU

O Tableau Server exige CPUs compatíveis com conjuntos de instruções SSE4.2 e POPCNT. Você não pode instalar ou atualizar o Tableau Server em computadores com CPUs não compatíveis com esses conjuntos de instruções.

Você pode ver esta mensagem de erro ao fazer uma nova instalação ou em preparação para atualizar uma instalação existente: 

Your computer’s processor doesn’t meet the minimum requirements that Tableau requires to install the software. If you are using a VM, make sure Processor compatibility mode is off.

Os conjuntos de instruções SSE4.2 e POPCNT são comuns há mais de 10 anos, e a maioria das CPUs mais novas os aceita, mas se você tiver um erro relacionado aos requisitos mínimos do processador ao tentar instalar ou atualizar o Tableau Server em uma máquina virtual (VM), o modo de compatibilidade do processador pode ser ativado na VM. Para instalar ou atualizar com sucesso o Tableau em uma VM, certifique-se de que o modo de compatibilidade do processador esteja desligado.

## Problemas comuns de atualização do Tableau Server

### Local dos registros de atualização

- O arquivo de atualização `app-upgrade.log` está localizado em `/var/opt/tableau/tableau_server/logs` .

### Os mapas não são exibidos ou são exibidos de forma incompleta após a atualização

Confirme se seu ambiente está configurado para permitir o acesso na porta 443 para `mapsconfig.tableau.com` e `api.mapbox.com`.

Para obter mais detalhes sobre os requisitos de acesso à Internet, consulte [Como se comunicar com a Internet](https://help.tableau.com/current/server-linux/pt-br/plan_network.htm).

### Erro de script de atualização: "Falha na validação de alterações da versão do Tableau Server."

Ao atualizar, se você executar o `upgrade-tsm` script do diretório `scripts.<version_code>` para a versão anterior, ocorrerá uma falha de atualização com um erro:

Tableau Server Version change validation failed.
Tableau Server <version> is already installed.

Se você tiver esse erro, mude para o diretório para a versão que `scripts.<version_code>` acabou de instalar e execute o script a partir daí.

### Atualizar vários nós, falha na inicialização do nó adicional com o erro "Insira suas credenciais novamente"

Se tentar inicializar um nó adicional ao atualizar o Tableau Server e encontrar este erro:

Enter your credentials again. The credentials you enter must provide administrative access to the computer where you generated the configuration file.

pode ser uma indicação de que o nó não consegue se conectar a ou se comunicar com o nó inicial. Isso pode acontecer por diversos motivos:

- As credenciais inseridas não são válidas ou foram digitadas incorretamente. As credenciais devem ser de um usuário com permissões de administração no computador onde o Tableau Server foi instalado pela primeira vez. Não é necessário usar as credenciais do usuário que criou o arquivo bootstrap, mas fazendo isso você garante que está usando credenciais válidas.
- O firewall local do computador onde que está tentando adicionar não está permitindo a comunicação com o nó inicial. Para obter mais informações, consulte [Configuração do firewall local](https://help.tableau.com/current/server-linux/pt-br/requ.htm#firewall).

### A atualização falhou devido à falta de espaço em disco

Se não houver espaço em disco suficiente disponível para que o programa de Configuração do Tableau Server seja executado e faça a atualização, a instalação irá falhar. A quantidade necessária de espaço em disco dependerá do tamanho do banco de dados do seu repositório e do número e do tamanho das suas extrações.

Para liberar espaço em disco:

1. Crie um instantâneo do arquivo de registro usando o comando [`tsm maintenance ziplogs`](https://help.tableau.com/current/server-linux/pt-br/cli_maintenance_tsm.htm#tsm4ziplogs).
    
    Após criar o arquivo de ziplogs, salve-o em um local seguro que não seja parte da sua instalação do Tableau Server.
2. Limpe os arquivos desnecessários usando o comando [`tsm maintenance cleanup`](https://help.tableau.com/current/server-linux/pt-br/cli_maintenance_tsm.htm#cleanup). Para obter mais informações, consulte [Remover arquivos desnecessários](https://help.tableau.com/current/server-linux/pt-br/maintenance_cleanup.htm).

### Upgrade falha no trabalho RebuildSearchIndex

A etapa final em uma atualização é reconstruir o índice de pesquisa. Neste ponto, todos os serviços foram atualizados, portanto, se esta tarefa falhar, você pode redefinir manualmente o servidor de pesquisa. Você não precisa executar obliterate e começar de novo.

O erro será:

An error occurred while rebuilding search index.

Para redefinir o servidor de pesquisa:

1. No nó inicial, abra uma sessão do terminal.
    
    Esta deve ser uma nova sessão de terminal porque o script de upgrade atualiza o ambiente do sistema para a nova versão.
2. Reconstrua o índice de pesquisa usando o comando [tsm maintenance reindex-search](https://help.tableau.com/current/server-linux/pt-br/cli_maintenance_tsm.htm#tsmmaintenancereindex) (2023.3 e posterior) ou [tsm maintenance reset-searchserver](https://help.tableau.com/current/server-linux/pt-br/cli_maintenance_tsm.htm#tsm_maint_reset_searchsvr) (2023.1 e anterior).

### Falhas de atualização

Após atualizar o Tableau Server, restaurar um backup do Tableau Server como parte do processo de atualização pode causar o seguinte erro:

_“O backup não pode ser restaurado porque o Tableau Server usa as novas tabelas de serviço de identidade por padrão.”_

Esse problema ocorre porque o Tableau Server 2022.1 (e posterior) usa um esquema de identidade diferente do esquema de identidade usado pelo backup. Para resolver esse problema, consulte [Solucionar problemas com migração de identidade](https://help.tableau.com/current/server-linux/pt-br/identity_migration_troubleshoot.htm).

### Falhas de atualização

O recurso Upgrade do Checkpoint permite que você tente novamente uma atualização com falha. Em geral, isso é mais útil para administradores de servidores experientes e profissionais de TI que estão confortáveis com arquivos de registro do Tableau Server e estão dispostos a pesquisá-los. Mas o recurso pode ajudar em todos os upgrades com falha, porque permite que você execute de novo o script upgrade-tsm a partir da última etapa de sucesso, economizando tempo. Para os experientes, pode ser possível identificar problemas como problemas de espaço em disco ou problemas de permissões, corrigi-los e refazer o upgrade.

Se você está atualizando e o upgrade falha, as seguintes etapas podem ajudá-lo na conclusão:

- Reexecute o script `upgrade-tsm`. As falhas de upgrade às vezes são resultado de intervalos durante o processo de upgrade, e a nova executação do script pode permitir que o upgrade supere os problemas de tempo intermitentes ou ocasionais. Também é uma etapa segura e fácil de realizar. Uma nova execução do script não fará mal, e na pior das hipóteses, o upgrade falhará novamente no mesmo ponto, mas sem precisar passar por quaisquer etapas anteriores.
    
    O script está instalado no diretório `\scripts`.
    
    `opt/tableau/tableau_server/packages/scripts.<version_code>/upgrade-tsm`
    
    Se o upgrade do Tableau Server não for bem-sucedido quando você executar novamente o script upgrade-tsm e estiver confortável com os registros do Tableau Server, pode realizar essas etapas adicionais de solução de problemas:
- Veja a saída do script na janela de comando .. Mensagens de erro úteis podem ajudá-lo a identificar a causa da falha de upgrade e dar-lhe algumas ideias de como corrigir o problema.
- Olhe no arquivo `app-upgrade.log`. Quaisquer erros são exibidos na linha de comando também aparecerão no arquivo `app-upgrade.log`, muitas vezes com mais detalhes.
- Olhe no arquivo `tabadmincontroller.log`. Problemas de upgrade que não são facilmente identificáveis nas duas instâncias acima são provavelmente o resultado de um problema em um trabalho. O arquivo `tabadmincontroller.log`pode ter mais informações que ajudam você a diagnosticar o problema.
    
    **Observação:** para obter informações sobre locais de registro, consulte [Locais de arquivo de registro e registros do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm).

### A atualização falha devido a problemas de permissão com o local do arquivo de backup/restauração

O script de atualização confirma as permissões do local do arquivo para o arquivo de backup/restauração antes de iniciar a atualização para que o arquivo possa ser gravado e lido do local durante a atualização para a nova versão do Tableau Server.

Os erros serão semelhantes a estes:

The tableau user does not have permission to read the backup file: <backup/restore basefilepath>.

Repository restore failed.
An error occurred during installation.
An error occurred while restoring repository.

O local usado pelo TSM para backup e restauração é definido pela chave de configuração `basefilepath.backuprestore` e tem um padrão que o programa de instalação configura com as permissões corretas, mas isso pode ser afetado pelas regras de TI da organização ou se você alterar o local para um que você mesmo criou. Um novo comando disponível a partir de 2022.1 permite verificar as permissões no local do arquivo de backup/restauração imediatamente após criá-lo, para evitar problemas relacionados a permissões. Para obter detalhes sobre esse comando, consulte [tsm maintenance validate-backup-basefilepath](https://help.tableau.com/current/server-linux/pt-br/cli_maintenance_tsm.htm#tsmValidateBackupBasefilepath).

Para obter detalhes sobre o caminho do arquivo de backup/restauração, consulte [tsm File Paths](https://help.tableau.com/current/server-linux/pt-br/cli_default_filepaths_tsm.htm).

### A atualização foi bem-sucedida, mas as fontes de dados publicadas não podem ser acessadas

Em cenários específicos e limitados, após atualizar o Tableau Server da versão 2021.3 para versões anteriores de 2023.1 ou 2023.3, as tentativas de conexão ou atualização de fontes de dados publicadas existentes falham com este erro:

java.io.FileNotFoundException: Unable to fetch data from any other host. This may indicate a lost or invalid folder.

Isso pode acontecer se:

1. Você atualiza uma instalação do Tableau Server que era da versão 2021.3.x a qualquer momento (você pode estar executando a versão 2021.3 ou ter atualizado da versão 2021.3 para uma versão 2022.x)  
      
    _e_
2. Você atualiza essa instalação _para_ as primeiras versões de 2023.1 ou 2023.3

#### Nenhum impacto

Não há problemas nas seguintes situações:

- Em todos os outros caminhos de atualização _de_ 2021.3
- Em todos os outros caminhos de atualização _para_ 2023.1 ou 2023.3
- Em todas as novas instalações de 2023.1 e 2023.3

#### Mais informações

Em 16 de setembro de 2024, todas as versões problemáticas foram removidas do site de download. Se você precisar atualizar para a versão 2023.1.x ou 2023.3.x, atualize para as versões de manutenção 2023.1.16 ou superior, ou 2023.3.9 ou superior.

Para obter mais informações sobre o este problema, consulte [Problema conhecido](https://issues.salesforce.com/issue/a028c00000zJkyhAAC/tableau-server--following-upgrade-from-2022311-to-202334-published-data-sources-not-embedded-cannot-be-accessed).

## Problemas de importação de configurações comuns

### A importação de configurações do arquivo causa erro de validação "não presente em qualquer nó" devido a serviços ausentes

Se você estiver atualizando ao instalar uma nova versão do Tableau Server e importar um arquivo de configurações de uma versão anterior, poderá encontrar erros de validação de topologia ao executar o comando `tsm settings import`.

Isso pode acontecer quando você exporta um arquivo de configurações de uma versão mais antiga do Tableau Server e o importa para uma nova versão, e novos serviços foram adicionados ao Tableau entre as duas versões.

Os erros serão semelhantes a este (o serviço específico pode ser diferente):

\>tsm settings import -f 20183-export.json  
  
Pending topology set.  
There are 1 topology validation errors/warnings.  
  
Service 'elasticserver' is not present on any node in the cluster.  
Service: Elastic Server

Para resolver esse problema, adicione quaisquer serviços ausentes ao Tableau Server:

1. Para qualquer serviço que gerou um erro de validação, adicione o serviço com uma contagem de instâncias de 1.
    
    Por exemplo, se o Elastic Server não estiver presente no cluster, defina a contagem da instância do processo como 1 usando o nome do serviço que aparece na primeira linha da mensagem de erro de validação:
    
    tsm topology set-process -n node1 -pr elasticserver -c 1
    
    Repita esta etapa para cada serviço que resulte em um erro.
2. Quando você não tiver mais avisos ou erros, aplique as alterações pendentes:
    
    tsm pending-changes apply

Suas configurações devem ser importadas com sucesso.

### A importação de configurações do arquivo causa erro "valor de configuração especificado não corresponde"

Se você estiver instalando uma nova versão do Tableau Server e importar um arquivo de configurações de uma versão anterior, poderá encontrar erros de validação de configuração ao executar o comando `tsm settings import`. Isso pode ocorrer quando um arquivo de configurações inclui um valor de configuração que foi removido do Tableau.

O erro será semelhante a este (a chave de configuração pode ser diferente):

\>tsm settings import -f 20183-export.json
Configuration error: At least one configuration value you specified does not match a known configuration key. This applies to the following keys: '\[features.TsmConfigFileService\]'
Use this parameter to override unknown key error: --force-keys

Para resolver esse problema, edite o arquivo de configurações que você está importando para remover a referência à chave de configuração ou às chaves no erro:

1. Copie o arquivo de configurações JSON e salve a cópia para backup.
2. Abra o arquivo de configurações JSON em um editor de texto.
3. Localize e exclua toda a linha que inclui a chave. Neste exemplo, `features.TsmConfigFileService`:
    
    "configKeys" : {
      "config.version" : 19,
      "tabadmincontroller.port" : "8850",
      "endpoints.enabled" : false,
      "endpoints.health.enabled" : true,
      "features.TsmConfigFileService" : true,
      "tableau\_projects.language" : "en",
    
    O acima é um exemplo de uma pequena seção de um arquivo de configurações exportados e não se destina a representar todo o conteúdo do arquivo.
4. Salve o arquivo de configurações e importe-o novamente.

Você pode encontrar erros adicionais relacionados à validação da topologia. Para obter informações sobre a resolução desses erros, consulte [A importação de configurações do arquivo causa erro de validação "não presente em qualquer nó" devido a serviços ausentes](#ImportValidationError) acima.

### Erro "Você não pode modificar diretamente as instâncias do Serviço de Coordenação"

Esse erro pode ocorrer em duas situações:

- Quando você importa um arquivo de configurações do Tableau Server em uma instalação que tem uma topologia de Serviço de Coordenação diferente do que a do arquivo de configurações
- Quando você tenta configurar o Serviço de Coordenação usando o comando `tsm topology set-process`

#### Se você vir esse erro depois de importar um arquivo de configurações:

O arquivo de configurações do Tableau Server tem uma topologia de Serviço de Coordenação diferente da do servidor de destino. Isso pode acontecer se você estiver atualizando o Tableau Server pela instalação de uma nova versão e a importação de um arquivo de configurações de uma versão anterior. Se você não implantou explicitamente um conjunto de Serviço de Coordenação no servidor de destino, ele terá uma única instância do Serviço de Coordenação, no nó inicial.

Para corrigir esse erro, você pode corrigir a incompatibilidade da linha de comando ou editar o arquivo de importação de configurações. Você também pode descartar todas as alterações pendentes, implantar o Serviço de Coordenação no computador de destino para corresponder às configurações no arquivo de importação e reimportar o arquivo de configurações.

Para corrigir a incompatibilidade da linha de comando, em cada nó que gera um erro, use o comando tsm topology set-process para reverter a contagem de instâncias do Serviço de Coordenação.

1. Execute o comando `tsm pending-changes list`. A saída mostra quais nós têm alterações.
2. Encontre um ou mais nó onde a contagem do Serviço de Coordenação é alterada.
    
    Por exemplo, se o arquivo de configurações tivesse uma instância do Serviço de Coordenação no nó 2, mas o sistema de destino não tivesse qualquer instância de Serviço de Coordenação nesse nó, a contagem para o nó 2 seria alterada de 0 para 1 pela importação do arquivo de configurações:
    
    C:\\Windows\\system32>tsm pending-changes list
    Configuration
    There are no pending configuration changes.
    Topology
    node2:
                Coordination Service
                                    New Instance Count:1 
                                    Old Instance Count:0
3. Use o comando `tsm topology set-process` para definir a contagem de volta ao valor "Old Instance".
    
    Para o exemplo acima:
    
    tsm topology set-process -n node2 -c 0 -pr "Coordination Service"
4. Assim que você redefinir qualquer contagem de instâncias do Serviço de Coordenação que foi alterada, aplique alterações pendentes:
    
    tsm pending-changes apply

#### Se você ver o erro ao definir a contagem de processos para o Serviço de Coordenação manualmente:

Esse erro também pode ocorrer se você tentar atualizar diretamente o Serviço de Coordenação, usando o comando `tsm topology set-process` em vez dos comandos `tsm topology` para gerenciar o Serviço de Coordenação. Se você tentasse isso:

1. Use o comando `tsm pending-changes discard` para descartar as alterações pendentes.
2. Use os comandos corretos para configurar o Serviço de Coordenação. Para obter mais informações, consulte [Implantar um ensemble do Serviço de coordenação](https://help.tableau.com/current/server-linux/pt-br/distrib_ha_zk.htm).

## Inicialização do Tableau Server

### O Tableau Server não pode determinar se iniciou completamente

Em alguns casos, o Tableau Server pode relatar que não seria possível determinar se todos os componentes foram iniciados corretamente. Uma mensagem exibe: "Não foi possível determinar se todos os componentes do serviço iniciaram de maneira correta."

Se você visualizar essa mensagem após a inicialização, verifique se o Tableau Server está sendo executado conforme esperado usando um comando [`tsm status -v`](https://help.tableau.com/current/server-linux/pt-br/cli_status_tsm.htm#status)

Se o status mostra como em execução ("Status: RUNNING"), em seguida, o servidor é inicializado com êxito e você pode ignorar a mensagem. Se o status for DEGRADED or STOPPED, consulte "O Tableau Server não inicia" na próxima seção.

### O Tableau Server não inicia

Se o Tableau Server não iniciar ou estiver sendo executado em um estado degradado, execute o comando [`tsm restart`](https://help.tableau.com/current/server-linux/pt-br/cli_restart_tsm.htm#restart) de um prompt de comando. Isso irá interromper qualquer processo em execução e iniciar novamente o Tableau Server.

## Reindexação do Tableau Index and Search Server (2023.3 e posterior)

### Problemas que podem ser resolvidos ao criar o Tableau Index and Search Server

Os sintomas de um índice que precisa ser recriado incluem:

- Uma lista em branco de sites quando um usuário tenta efetuar logon
- Uma lista em branco de projetos quando um usuário tenta selecionar um projeto
- Conteúdo ausente (pastas de trabalho, exibições, painéis)
- Alertas inesperados ou imprecisos (por exemplo, um alerta "atualização falhou" em uma pasta de trabalho que não inclua uma extração)

Se você observar qualquer um destes comportamentos, reinicie e recrie o índice do Index and Search Server usando o comando [`tsm maintenance reindex-search`](https://help.tableau.com/current/server-linux/pt-br/cli_maintenance_tsm.htm#tsmmaintenancereindex).

## Reindexação do Tableau Index and Search Server (2023.1 e anteriores)

### Problemas que podem ser resolvidos ao criar o índice de pesquisa e navegador

Os sintomas de um índice que precisa ser recriado incluem:

- Uma lista em branco de sites quando um usuário tenta efetuar logon
- Uma lista em branco de projetos quando um usuário tenta selecionar um projeto
- Conteúdo ausente (pastas de trabalho, exibições, painéis)
- Alertas inesperados ou imprecisos (por exemplo, um alerta "atualização falhou" em uma pasta de trabalho que não inclua uma extração)

Se você observar qualquer um destes comportamentos, reinicie e recrie o índice de pesquisa e navegador, usando o comando [`tsm maintenance reset-searchserver`](https://help.tableau.com/current/server-linux/pt-br/cli_maintenance_tsm.htm#tsm_maint_reset_searchsvr).

## Ativação do Tableau Server

### Falha na ativação da licença do Tableau Server

A ativação da licença pode falhar em algumas instâncias do Tableau Server. As mensagem de erro podem originar de uma bem genérica:

- An error has occurred

Para mensagens mais detalhadas:

- Function flxActCommonLicSpcPopulateFromTS returned error 50030, 71521,
- No license found for 'Tableau Server'

Para resolver esse problema, experimente estas soluções na ordem listada:

#### Confirme que pode acessar o servidor de licenciamento

Para testar o acesso, digite a URL e a porta do servidor de licenciamento em um navegador:

https://licensing.tableau.com:443

e:

https://atr.licensing.tableau.com/\_status/healthz

Se puder acessar o servidor, a mensagem “Teste realizado com sucesso” será exibida para o primeiro servidor, e a mensagem “OK” será exibida para o segundo.

O Tableau Server precisa fazer uma conexão com os seguintes locais na Internet para fins de licenciamento:

- atr.licensing.tableau.com:443
- licensing.tableau.com:443
- register.tableau.com:443
- o.ss2.us
- s.ss2.us
- crt.rootca1.amazontrust.com
- crt.sca1b.amazontrust.com
- crt.sca0a.amazontrust.com
- crt.sca1a.amazontrust.com
- crt.sca2a.amazontrust.com
- crt.sca3a.amazontrust.com
- crt.sca4a.amazontrust.com
- \*.digicert.com
- ocsp.\*.amazontrust.com
- crl.\*.amazontrust.com
- crt.rootg2.amazontrust.com

As solicitações para os domínios acima podem ser feitas na porta 80 ou 443. A porta 80 é utilizada para validação de certificados (revogação, cadeia de certificados etc). A porta 443 é usada para conexões SSL.

Solicitações aos domínios `ocsp.*.amazontrust.com` e `crl.*.amazontrust.com` são gerenciados pela Amazon para obter informações de revogação de certificados. Consulte [Características de certificados ACM](https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate.html) para obter maiores informações. Recomendamos que você instale os certificados raiz da Amazon no armazenamento confiável de certificados no computador que executa o Tableau. Para baixar e instalar os certificados raiz da Amazon, consulte [Autoridades Certificadoras](https://www.amazontrust.com/repository/#cas) no site da Amazon Trust Services.

#### Verificar data e hora

Verifique se a data e a hora no computador do Tableau Server inicial estão corretas. Se o relógio estiver definido com a hora e a data anteriores à data atual, o Tableau Server não poderá ser ativado.

#### Forçar uma nova leitura da chave do produto

1. No computador do Tableau Server inicial, faça logon como um usuário com acesso sudo.
2. Altere para o diretório bin do Tableau Server. Por padrão, ele é:
    
    `/opt/tableau/tableau_server/packages/bin.<version_code>/`
3. Digite os seguintes comandos:
    
    tsm stop  
    ./lmreread  
    tsm start

#### Enviar o conteúdo do armazenamento confiável para o suporte do Tableau

Se os serviços de licenciamento FlexNet estiver instalado e em execução, mas você ainda estiver vendo um erro, poderá haver um problema com as informações de chave de produto do Tableau. Para solucionar isso, conclua as etapas a seguir para criar um arquivo das informações importantes no armazenamento confiável.

1. No computador do Tableau Server inicial, faça logon como um usuário com acesso sudo.
2. Digite o seguinte comando:
    
    serveractutil -view > <machine\_name>-LicResults.txt
    
    Isso cria o arquivo `<machine_name>-LicResults.txt` no diretório atual. Se não tiver permissões de gravação para esse local e visualizar um erro, altere para um local onde tenha permissão para criar um arquivo e execute o comando novamente.
3. Entre em contato com o Suporte do Tableau ([http://www.tableau.com/pt-br/support/request](http://www.tableau.com/pt-br/support/request)) e inclua o arquivo `<machine_name>-LicResults.txt` criado.

## Problemas de instalação de tabcmd

### Instalação de tabcmd separadamente

O tabcmd é instalado automaticamente nos nós do Tableau Server quando você instala o Tableau Server, mas se quiser executá-lo em outro computador, precisa baixar e instalar tabcmd separadamente. Para obter detalhes, consulte [Instalar tabcmd](https://help.tableau.com/current/server-linux/pt-br/tabcmd.htm#tabcmd-install).

### Problemas na instalação do tabcmd no Linux

O tabcmd requer que o Java 11 seja executado corretamente. Em sistemas semelhantes ao RHEL, ele será instalado como uma dependência ao instalar o tabcmd. Em sistemas semelhantes ao Debian, você precisa instalar o Java 11 separadamente, se ele ainda não estiver instalado.

A partir de julho de 2022, as distribuições Debian não são mais aceitas. Para obter mais informações, consulte a [postagem da Comunidade do Tableau](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life).

#### O Java não está instalado

Se você receber erros semelhantes a este ao instalar tabcmd, confirme se o Java 11 está instalado no seu computador Linux:

Cannot find 'java' in your PATH. Install 'java' and make sure it is in your PATH to continue.

#### Versão incorreta do Java instalada

Se você receber erros semelhantes a estes, confirme se o Java 11 está instalado:

Exception in thread "main" java.lang.UnsupportedClassVersionError: com/tableausoftware/tabcmd/Tabcmd : Unsupported major.minor version 52.0

ou.

\*\*\* Uncaught exception NoClassDefFoundError: javax/xml/bind/JAXBException
\*\*\* See the logs for the stacktrace.

## Outros artigos nesta seção