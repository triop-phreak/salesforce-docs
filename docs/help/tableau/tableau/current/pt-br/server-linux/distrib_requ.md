---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d35f838f838c6be1db5ddc356bda85f0d97b5b14e036f0fde7062b25e9af20bd
title: Requisitos distribuídos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/distrib_requ.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/distrib_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 465a6a8c43eacfd9747d568a73718111d5277316c4b8e6c890f756c5332e9418
description: Review hardware, software, and networking requirements for a multi-node Tableau Server cluster.
---
[Pular para o conteúdo principal](#main-content)

# Requisitos distribuídos

Antes de começar a configurar o cluster do Tableau Server, verifique se você atende aos requisitos a seguir.

## Hardware

Embora devam atender aos requisitos descritos em [Antes da instalação...](https://help.tableau.com/current/server-linux/pt-br/requ.htm), os computadores usados por você no cluster não precisam ser idênticos.

## Diretrizes de hardware para alta disponibilidade

Aqui estão algumas diretrizes para os sistemas que você usa em [failover e alta disponibilidade](https://help.tableau.com/current/server-linux/pt-br/distrib_ha.htm):

- **Failover — três computadores**: para configurar um cluster que dê suporte a failover para os processos de armazenamento de arquivos e repositório, é preciso ter pelo menos três computadores ou VMs: um para o nó inicial do Tableau Server e dois para os nós adicionais.
- **Vários gateways—três computadores e um balanceador de carga**: adicionar vários processos de gateway à instalação do Tableau Server e usar um balanceador de carga para distribuir automaticamente solicitações aos gateways aumentará ainda mais a confiabilidade do Tableau. Para configurar um cluster que dê o suporte a failover e vários gateways, adicione um balanceador de carga diante do cluster de três nós.
- **Suporte a failover e vários gateways — três computadores e um balanceador de carga**: para configurar um cluster que dê o suporte acima e além para vários gateways, você precisa de no mínimo três computadores ou VMs e um balanceador de carga diante do cluster.
- **Alta disponibilidade — três computadores e um balanceador de carga**: para configurar para alta disponibilidade, os recursos descritos acima são necessários.
- **Computadores iniciais**: caso configure para alta disponibilidade, o nó inicial do Tableau Server pode estar executando poucos ou nenhum processo do Tableau Server. Portanto, o computador que serve como o nó inicial não requer tantos núcleos quanto os que executam os nós adicionais. No entanto, você precisará do espaço em disco adequado para backups porque o computador inicial é usado durante os processos de backup e restauração. Além da quantidade de espaço necessária para o arquivo de backup, você precisa de espaço temporário em disco. Para obter detalhes sobre os requisitos sobre espaço em disco, consulte [Uso do espaço em disco para backup e restauração](https://help.tableau.com/current/server-linux/pt-br/db.htm#backupDiskSpace).

## Requisitos de software para servidor de vários nós

- Todos os nós de uma instalação de vários nós precisam executar a mesma versão do Tableau Server.
- Todos os nós em um cluster de vários nós devem ter o mesmo tipo de sistema operacional e a mesma versão principal desse sistema operacional. Por exemplo, todos os nós RHEL 9.
    
    Você não pode instalar uma instância de vários nós do Tableau Server em uma combinação de nós do Linux e do Windows.

## Local da instalação

Tenha em mente os seguintes requisitos e limitações:

- As localizações da instalação e do diretório de dados do Tableau Server devem ser as mesmas em todos os nós de um cluster.
- Você pode especificar um local de instalação não padrão em distribuições do tipo RHEL, mas não pode alterar isso no Ubuntu. Para obter mais informações, consulte [Diretório de instalação](https://help.tableau.com/current/server-linux/pt-br/requ.htm#InstallDir).
- Ao iniciar o Tableau, é possível especificar uma localização não padrão para o diretório de dados. Para obter mais informações, consulte [Diretório de dados](https://help.tableau.com/current/server-linux/pt-br/requ.htm#Data).

## Rede e portas

- **Portas**: assim como ocorre com qualquer sistema distribuído, os computadores ou VMs que você usa precisam ser capazes de se comunicar. Para obter informações sobre como o Tableau Services Manager aborda o mapeamento de portas, consulte [Portas do Tableau Services Manager](https://help.tableau.com/current/server-linux/pt-br/ports.htm).
- **Latência**: a latência da rede entre os nós do servidor pode impactar o desempenho do Tableau Server. Esteja ciente de possíveis problemas de latência, especialmente se tiver problemas de desempenho. Para reduzir a latência da rede, você pode tomar medidas como localizar os gateways e fontes de dados nas proximidades do Tableau Server.
- **Endereços IP estáticos**: qualquer computador que estiver executando o Tableau Server, seja uma instalação de servidor único ou parte de um cluster, deverá ter um endereço IP estático .
- **Pode ser descoberto**: cada nó no cluster pode ser descoberto em outros computadores do nó usando um arquivo DNS ou host local.
- **Fuso horário e hora**: cada nó no cluster deve estar no mesmo fuso horário, com os horários do sistema sincronizados. Isso pode acontecer automaticamente. Por exemplo, se seus nós estão todos no domínio Active Directory, o controlador de domínio geralmente resolve isso. Se não tiver certeza se o seu cluster atende a essa exigência, consulte seus especialistas internos de TI.

## Práticas recomendadas

Veja aqui algumas considerações que você deve ter em mente antes de começar a instalar e configurar:

- **Endereços IP ou nomes do computador**: como mencionado acima, cada computador no cluster deve usar um endereço IP estático.
- **Backup**: é uma prática recomendada criar um backup antes de fazer alterações significativas no sistema. Consulte [Fazer backup dos dados do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/db_backup.htm) para obter as etapas.

## SSL

Caso você pretenda configurar SSL para um cluster do Tableau Server altamente disponível com vários gateways e um balanceador de carga ([saiba mais](https://help.tableau.com/current/server-linux/pt-br/distrib_ha.htm)), verifique se o certificado SSL usado foi emitido para o nome de host do balanceador de carga. Consulte [Configurar o SSL para tráfego de HTTP externo e do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/ssl_config.htm) para obter outros detalhes.