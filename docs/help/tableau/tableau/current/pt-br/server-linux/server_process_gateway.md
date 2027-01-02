---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b644cbc62fac1b480500a49a5b9821683d86bc44b58da0d4386ac4e66a91965
title: Processos de Gateway do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_gateway.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_gateway.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bfd1e2d78d538b3f111f75402ed3f29bd4773a0da019408dc09c54d553372fec
description: Understand the Tableau Server Gateway process based on Apache web server.
---
[Pular para o conteúdo principal](#main-content)

# Processos de Gateway do Tableau Server

O processo de gatewat do Tableau Server é um componente do servidor Web Apache (`httpd.exe`).A sua função é lidar com solicitações de todos os clientes para o servidor — Tableau Desktop, dispositivos móveis, proxy, balanceador de carga etc.

O servidor executa uma única instância do processo de gateway; não é possível executar mais de um por máquina.O processo do gateway é exigido em qualquer nó com uma instância de VizQL Server ou Vizportal.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Gateway</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de Gateway é visível na página Status.Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Registros gerados pelo repositório são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>httpd</code>.Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

## Atribuição de porta

Como padrão, o processo de gateway escuta solicitações na porta 80 (para solicitações HTTP) e 443 (para solicitações SSL).Ao instalar o Tableau Server em um computador, parte da configuração de servidor garante que essa porta esteja aberta no firewall do computador.Se o computador estiver executando um processo diferente que precise da porta 80 para HTTP, será possível alterar a atribuição de porta para o processo de gateway durante a instalação.(Não é possível alterar a porta SSL/HTTPS).

![O número da porta do gateway padrão é 80.](/tableau/current/pt-br/server-linux/pt-br/Img/config_setup_gw.png)

Se precisar definir a porta HTTP após a instalação, execute o seguinte comando TSM, onde _nó_ é o número do nó (por exemplo, `node1`) e _nn_ é o novo número da porta:

tsm topology set-ports --node-name _node_ --port-name gateway:primary --port-value _nn_

Se você estiver executando o Tableau Server com um servidor proxy reverso, será necessário definir outras configurações relacionadas à porta e ao host no Tableau Server.Consulte [Configurar proxies e balanceadores de carga para o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/proxy.htm).

## Arquivos de registro para o processo de gateway

O processo do gateway cria dois conjuntos de arquivos de log:

- Registros de atividade.O nome desses arquivos de registro tem o formato `access._yy_mm_dd_hh_mm_ss_.log.`.
- Regitro de erros.Todos os erros são registrados em um único arquivo chamado `error.log`.

Para obter mais informações, consulte [Instantâneos do arquivo de log (Arquivar logs)](https://help.tableau.com/current/server-linux/pt-br/logs_archive.htm).

## Processos de gateway em um cluster

Se o seu ambiente do servidor for distribuído em vários computadores, pode executar um único processo de gateway em cada nó do cluster.O cenário mais comum para executar um processo de gateway em vários computadores no cluster é ter um balanceador de carga em frente do cluster.Neste cenário, o balanceador de carga distribui as solicitações para qualquer gateway no cluster.Se precisa colocar um node offline (por exemplo, para realizar a manutenção), pode desabilitar o roteamento do balanceador de carga para aquele computador.Quando a manutenção estiver concluída, você poderá reativar o nó do balanceador de carga.

Você deve ter um processo de gateway em execução pelo menos em um computador no cluster.Se você remover o processo de gateway do servidor primário, deve garantir que outro computador no cluster esteja executando o processo de gateway.Você também deve certificar-se de que o computador esteja acessível para os clientes.

Uma instância do processo de gateway é necessária em qualquer nó configurado para um destes processos ou serviços: VizQL Server, Vizportal ou Criação de fluxo do Tableau Prep.

Se o Tableau Server estiver configurado para usar o SSL, você deve garantir que o certificado de suporte do SSL esteja no mesmo local em cada computador com processo de gateway em execução.Para obter mais informações sobre o uso do SSL, consulte [Configurar o SSL para tráfego de HTTP externo e do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/ssl_config.htm).

Da mesma forma, se a instalação do servidor usa um logotipo personalizado, ele deve estar no mesmo local em todos os computadores que executam o processo do gateway.

Se você precisa alterar o número da porta de escuta do processo de gateway, conforme explicado anteriormente, pode usar a caixa de diálogo de configuração ou executar o comando a seguir para cada computador de trabalho no processo de gateway:

tsm topology set-ports --node-name _node_ --port-name gateway:primary --port-value _nn_

## Informações adicionais

[Configurar proxies e balanceadores de carga para o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/proxy.htm)

[Adicionar um balanceador de carga](https://help.tableau.com/current/server-linux/pt-br/distrib_lb.htm)