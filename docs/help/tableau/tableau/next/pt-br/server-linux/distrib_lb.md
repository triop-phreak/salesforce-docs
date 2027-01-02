---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5155503bb553dcacd69fe1e4cc7abf3fb51b89b93c8f5c274b1c7171196cede5
title: Adicionar um balanceador de carga
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/distrib_lb.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/distrib_lb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fada4d25e7cf8473685addc1f97af81df2fb64a54178ea0201d192f4827b670d
description: Add a load balancer to distribute requests across multiple Tableau Server gateways.
---
[Pular para o conteúdo principal](#main-content)

# Adicionar um balanceador de carga

É possível aumentar a confiabilidade do Tableau Server ao executar gateways em vários nós e configurar um balanceador de carga para distribuir as solicitações em todos eles. Diferentemente do processo de repositório, que pode ser ativo ou passivo, todos os processos de gateway são ativos. Caso um gateway em um cluster fique indisponível, o balanceador de carga para de enviar solicitações para ele. O algoritmo do balanceador de carga escolhido determina como os gateways encaminharão as solicitações do cliente.

- **Kerberos**: se for usar a autenticação do Kerberos, é necessário configurar o Tableau Server para o seu balanceador de carga antes de configurar o Tableau Server para o Kerberos. Para obter mais informações, consulte [Configurar o Kerberos](https://help.tableau.com/v0.0/server-linux/pt-br/config_kerberos.htm).
- **Balanceadores de carga testados**: os clusters do Tableau Server com vários gateways foram testados com balanceadores de carga Apache e F5.
    
    Se estiver usando um balanceador de carga Apache e criando exibições administrativas personalizadas, é necessário se conectar diretamente ao repositório do Tableau Server. Não é possível se conectar por meio do balanceador de carga.
- **URL do Tableau Server**: quando um balanceador de carga está na frente de um cluster do Tableau Server, a URL acessada pelos usuários do Tableau Server pertence ao balanceador de carga e não ao nó inicial do Tableau Server.
- **Endpoint do balanceador de carga único**: configure os balanceadores de carga para uma única URL de endpoint. Você não pode configurar diferentes hosts de endpoint para redirecionar a mesma implantação do Tableau Server. A URL externa única é definida no `gateway.public.host` ao configurar o Tableau Server, conforme descrito na [Configurar proxies e balanceadores de carga para o Tableau Server](https://help.tableau.com/v0.0/server-linux/pt-br/proxy.htm).
- **Configurações de host confiável**: o computador que executa o balanceador de carga deve ser identificado para o Tableau Server como um host confiável, conforme descrito na [Configurar proxies e balanceadores de carga para o Tableau Server](https://help.tableau.com/v0.0/server-linux/pt-br/proxy.htm).

## Configurar o Tableau Server para funcionar com um balanceador de carga

As configurações usadas para identificar um balanceador de carga para o Tableau Server são as mesmas usadas para identificar um Revertido servidor proxy. Se o cluster do Tableau Server exigir um servidor proxy e um balanceador de carga, ambos devem usar uma única URL externa definida em `gateway.public.host`, e todos os servidores proxy e balanceadores de carga devem ser especificados em `gateway.trusted` e `gateway.trusted_hosts`. Consulte [Configurar proxies e balanceadores de carga para o Tableau Server](https://help.tableau.com/v0.0/server-linux/pt-br/proxy.htm).