---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4dc65b4da4ce9a4e1e1950a5cab98211f530384b076476fc276931eadf4ada0f
title: Coleta de dados criptografados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-admin-encrypted-data-collection.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-admin-encrypted-data-collection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06b375a665e5b62d869dc92466872177e4a65054ddcc0d1d402d83bf6c4465ed
description: Enable encrypted data collection between RMT components and Tableau Server.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Coleta de dados criptografados

Para garantir que a coleta de dados do Tableau Server para Resource Monitoring Tool do Tableau seja criptografada, as comunicações entre o servidor RMT e os agentes e as conexões com o repositório do Tableau Server precisam ser habilitadas para usar mensagens criptografadas.

## Para versões 2022.3 e posteriores

- Se o RabbitMQ estiver instalado na mesma máquina que o RMT Server (configuração local), o Resource Monitoring Tool do Tableau tem comunicações criptografadas integradas entre o RMT Server e os agentes. Não há necessidade de configuração para criptografia entre o RabbitMQ e o RMT Server.
- Se o RabbitMQ estiver hospedado externamente ao RMT Server (configuração externa), você deverá seguir as mesmas etapas descritas na seção [Para versões 2022.2 e anteriores](#For) deste tópico

Você ainda precisa habilitar e configurar [comunicações criptografadas com o banco de dados do repositório do Tableau Server](#Tableau) em ambos os casos mencionados acima.

## Configuração SSL do repositório do Tableau

1. Certifique-se de que o Tableau Server esteja configurado para usar conexões SSL para conexões Postgres internas. Para obter mais informações, consulte [Como configurar o SSL para comunicação interna com o Postgres](https://help.tableau.com/current/server-linux/pt-br/ssl_config_postgres.htm). O Resource Monitoring Tool permite que você use o arquivo de certificado ou a impressão digital para as conexões SSL. Se você planeja usar o arquivo de certificado, copie o arquivo de certificado gerado pelo Tableau Server para conexões SSL Postgres internas para a máquina onde você planeja instalar o Servidor RMT. Para obter mais informações, consulte [Configurar Postgres SSL para permitir conexões diretas de clientes](https://help.tableau.com/current/server-linux/pt-br/ssl_config_direct_cx.htm).
2. Na interface da Web do Servidor RMT, nos menus do Administrador, selecione Ambientes. Clique no ícone de edição de ambiente.
    
    Na seção Tableau Repository Configuration:
    
    1. Na caixa suspensa SSL Mode, selecione Prefer SSL ou Require SSL para configurar as conexões SSL no Repositório do Tableau. Escolher Disable significa que o SSL nunca será usado para fazer conexões do repositório do Tableau Server.
        
        No modo Prefer SSL, o Resource Monitoring Toolusará SSL na primeira tentativa, e se isso falhar, posteriormente tentará uma conexão não criptografada.
        
        No modo Require SSL, se a conexão SSL falhar, as conexões com o repositório do Tableau Server falharão completamente. Neste caso, as conexões de API REST do Tableau Server serão usadas para se comunicar com o Tableau Server.
    2. Você pode optar por fornecer a impressão digital gerada pelo Tableau Server ou copiar o arquivo **server.crt** para a máquina do Servidor Resource Monitoring Tool primário. Se você optar por copiar o arquivo de certificado, não precisará fornecer a impressão digital. Para obter mais informações, consulte [Configurar Postgres SSL para permitir conexões diretas de clientes](https://help.tableau.com/current/server-linux/pt-br/ssl_config_direct_cx.htm).

## Para versões 2022.2 e anteriores

A comunicação criptografada entre os Agentes e o Servidor RMT é possível executando o seguinte:

- [Configuração do RabbitMQ com certificados SSL/TLS.](#RabbitMQ)
- [Configuração do Servidor RMT e os agentes para habilitar mensagens criptografadas.](#Setup)
- [Configuração de conexões criptografadas no repositório do Tableau.](#Tableau).

## Configuração do RabbitMQ

Para obter detalhes sobre a instalação do servidor RabbitMQ, consulte a documentação do RabbitMQ para a [Instalação do TLS](https://www.rabbitmq.com/ssl.html).

## Instalação do Resource Monitoring Tool do Tableau

Depois que o RabbitMQ foi configurado para TLS, todos os aplicativos cliente: o Servidor RMT e todos os agentes do Resource Monitoring Tool do Tableau precisarão ser configurados para habilitar as mensagens criptografadas. Faça o seguinte na interface da Web do Servidor RMT:

1. Na máquina onde o Servidor RMT está instalado, acesse: _http://<hostname>/setup/server_.
2. Na seção Fila de mensagens, marque a caixa de seleção Habilitar TLS e forneça o Nome do host do certificado.
3. Atualizar as informações da porta, se necessário.

Ao configurar o Servidor RMT e agente para mensagens criptografadas:

- Os sinalizadores `enabled` e `certificateHostName` devem ser configurados para habilitar a criptografia.
- A variável `certificateHostName` deve corresponder ao nome canônico (CN=) no certificado do servidor ou a conexão falhará.
- O número da `port` precisará ser alterada com base na porta TLS configurada como RabbitMQ.

**Observação:** se os Agentes já estavam registrados antes da configuração do SSL, então você deve recadastrar o agente. Para fazer isso, baixe o novo arquivo bootstrap e registre o Agente usando o novo arquivo bootstrap. Para obter mais informações sobre o novo registro do Agente, consulte [Novo registro de um Agente](https://help.tableau.com/current/server-linux/pt-br/rmt-tableau-server-topology-changes.htm#reregister-agent).

## Quem pode fazer isso

Para configurar a coleta de dados criptografados, você deve ser um administrador do Tableau Server e do Resource Monitoring Tool.