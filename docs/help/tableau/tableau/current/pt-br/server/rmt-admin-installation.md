---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3b62a8063b02b8fdcad3235b15b61fa715313b8fc8118d15ead84b6160b8e71
title: Instalação do Resource Monitoring Tool
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/rmt-admin-installation.md
canonical_url: https://help.tableau.com/current/server/pt-br/rmt-admin-installation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89f2b4489f3cffdf9f04e54afb2dc50466939e30b64b8113c08ac2a1509265aa
description: Install the Tableau Resource Monitoring Tool RMT Server and Agent.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Instalar o Resource Monitoring Tool do Tableau

O Resource Monitoring Tool do Tableau tem dois componentes principais: RMT Server e Agente.

Os pré-requisitos do Resource Monitoring Tool e o RMT Server devem ser instalados no hardware dedicado para garantir que tenham os recursos necessários e que não haja conflito de acesso para os recursos da máquina com outros programas ou software. Eles não devem ser instalados no computador do Tableau Server, exceto em casos excepcionais (por exemplo, para fins de demonstração limitada em ambientes não relacionados à produção).

Os agentes são instalados em todos os nós do Tableau Server que você deseja monitorar.

O instalador para instalar o Resource Monitoring Tool pode ser encontrado no [Site de downloads do Advanced Management](https://www.tableau.com/pt-br/support/releases/server-management). Baixe todos os arquivos que começam com **Tabrmt**.

Em um esforço para nos alinhar com os valores de Igualdade de nossa empresa, mudamos a terminologia não inclusiva sempre que possível. Como a alteração dos termos em determinados locais pode causar uma alteração significativa, mantemos a terminologia existente, Portanto, você pode continuar a ver os termos em comandos e opções da CLI, pastas de instalação e arquivos de configuração e outras instâncias. Para obter mais informações, consulte [Sobre o Tableau help](https://help.tableau.com/current/tableau/pt-br/about-tableau-help.htm).

## Histórico de versões de instalação

Esta seção chama mudanças significativas no processo de instalação. Use esta seção para entender quais alterações foram feitas dependendo da sua versão atual e da versão para a qual você está atualizando.

- A partir da versão **2025.3.4**, uma atualização do instalador do Windows alterou um pouco o fluxo de trabalho. As caixas de diálogo que você vê podem ter palavras ligeiramente diferentes das versões anteriores, e o local de instalação não padrão pode ser configurado na caixa de diálogo de boas-vindas, clicando em Options.
- A partir da versão **2022.3**, você tem a opção de configurar o serviço de mensagens RabbitMQ e o banco de dados PostgreSQL usado pelo Resource Monitoring Tool em uma plataforma de nuvem. Atualmente, o AWS AMQ for RabbitMQ e o banco de dados Amazon RDS for PostgreSQL são compatíveis. Com essa adição, você pode optar por instalar o repositório e o serviço de fila de mensagens com o RMT Server na mesma máquina ou separadamente na plataforma AWS.
- A partir da versão **2020.4**, o Resource Monitoring Tool pode ser instalado em máquinas com Linux. Anteriormente Resource Monitoring Tool a instalação era suportada apenas em máquinas Windows.

## Antes de instalar o Resource Monitoring Tool

- Revise os seguintes requisitos e instruções:
    - [Requisitos mínimos de hardware e recomendações para o Resource Monitoring Tool do Tableau](https://help.tableau.com/current/server/pt-br/rmt-min-hardware-req.htm)
    - [Lista de verificação de pré-instalação - Resource Monitoring Tool do Tableau](https://help.tableau.com/current/server/pt-br/rmt-install-checklist.htm)
    - O sistema operacional a seguir é compatível:
        - Windows Server 2022 (a partir da versão 2023.3.1)
        - Windows Server 2016
        - Windows Server 2019
- Verifique se a instalação do Tableau Server que você vai monitorar está licenciada com a licença Advanced Management. Você deve ter uma licença válida do Advanced Management para usar o Resource Monitoring Tool.
- Examine o tamanho dos registros do Tableau Server. Depois que o Agente é instalado e configurado, os dados de histórico relevantes aos processos do Resource Monitoring Tool do Tableau Server são registrados antes dos dados serem exibidos. Se houver um grande volume de dados históricos de registro, talvez demore para processar as informações que, por sua vez, podem resultar em um atraso no processamento de eventos mais recentes no Servidor.
    
    Se estiver preocupado com o atraso e não tiver as informações históricas, você poderá fazer o seguinte para limpar os arquivos existentes:
    
    - [Remover arquivos desnecessários](https://help.tableau.com/current/server/pt-br/maintenance_cleanup.htm) e considere os [Instantâneos do arquivo de log (Arquivar logs)](https://help.tableau.com/current/server/pt-br/logs_archive.htm) antes de remover os arquivos de registro.
    
    **Observação:** os dados de desempenho, como uso de CPU e uso de memória não são reunidos usando dados de registro histórico, e são coletados depois que o Agente é instalado e configurado para que a limpeza de dados históricos não afete os dados de desempenho.
- Habilite o usuário interno somente leitura para o Repositório do Tableau Server. Este usuário é utilizado ao instalar o Agente do Resource Monitoring Tool. **Isso é necessário a partir da versão 2022.3.** Para obter mais informações, consulte [Coletar dados com o repositório do Tableau Server](https://help.tableau.com/current/server/pt-br/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository).
- Determine se você deseja configurar o repositório e o serviço de fila de mensagens externo ao Resource Monitoring Tool.

### Arquitetura de instalação

Uma exibição de alto nível da configuração do Resource Monitoring Tool. Este diagrama mostra dois clusters do Tableau Server monitorados pelo RMT Server.

![Diagrama ilustrando as relações entre um servidor mestre e clusters do Tableau Server para produção e desenvolvimento/teste.](/tableau/current/pt-br/server/pt-br/Img/rmt-setup-architecture.png)

Uma exibição detalhada dos componentes do Resource Monitoring Tool instalados no RMT Server e no Agente.

![Um diagrama que mostra os programas e as dependências da Resource Monitoring Tool do Tableau.](/tableau/current/pt-br/server/pt-br/Img/rmt-setup-architecture-details.png)

## Visão geral da instalação

O RMT Server pode ser instalado em qualquer sistema operacional e não depende do sistema operacional no qual o Agente está instalado. Isso significa que você pode instalar o RMT Server e Agente em diferentes sistemas operacionais.

No entanto, o Agente está instalado em nós do Cluster do Tableau Server, portanto, a escolha do sistema operacional para o Agente depende da instalação do Tableau Server.

Você pode monitorar vários clusters do Tableau Server usando a mesma Resource Monitoring Tool. Cada cluster do Tableau deve ser configurado como um ambiente separado.

### Configuração externa

O repositório e o serviço de fila de mensagens podem ser hospedados externamente ao RMT Server na plataforma AWS. Para hospedar o repositório, use a instância do AWS RDS e, para fila de mensagens, use o AWS AMQ. Para obter mais detalhes sobre a configuração, instruções passo a passo e outros detalhes, consulte:

- [Repositório externo para Resource Monitoring Tool do Tableau](https://help.tableau.com/current/server/pt-br/rmt-external-repo.htm)
- [Serviço de fila de mensagens externo (RabbitMQ) para Resource Monitoring Tool do Tableau](https://help.tableau.com/current/server/pt-br/rmt-external-messagequeue.htm)

### Instalação no Windows

Você pode usar a interface da Web ou a linha de comando para instalar o RMT Server e o Agente.

Aqui estão as etapas para instalar o Resource Monitoring Tool:

1. Instale o RMT Server [usando a interface da Web](https://help.tableau.com/current/server/pt-br/rmt-admin-master-install.htm) ou [usando a linha de comando](https://help.tableau.com/current/server/pt-br/rmt-admin-master-install-cli.htm).
    
    Ao iniciar o instalador do Resource Monitoring Tool, o programa de configuração vai instalar certos programas necessários para executar o Resource Monitoring Tool primeiro. Os programas instalados incluem RabbitMQ, Erlang e um banco de dados PostgreSQL dedicado. Em seguida, ele vai instalar o RMT Server.
2. Instale o Agente [usando a interface da Web](https://help.tableau.com/current/server/pt-br/rmt-admin-agent-install.htm) ou [usando a linha de comando](https://help.tableau.com/current/server/pt-br/rmt-admin-agent-install-cli.htm).
    
    Instale o Agente em todos os nós do Tableau Server. O Agente envia informações sobre o uso e o desempenho do Tableau Server para o RMT Server para relatório.

### Antivírus

Recomendamos que você exclua os [Arquivos de registro do Resource Monitoring Tool do Tableau](https://help.tableau.com/current/server/pt-br/rmt-admin-logs.htm) das verificações de antivírus. Isso melhorará o desempenho evitando contenção quando o Resource Monitoring Tool gravar nos arquivos de registro.

### HTTPS

Como prática recomendada, você deve usar HTTPS para proteger as informações confidenciais e credenciais do usuário.

A configuração **Exigir HTTPS** nas definições do servidor é usada para comunicações entre os usuários e o RMT Server. Também é usada ao registrar um agente. As comunicações regulares entre Agente e RMT Server para coletar dados são feitas por meio do Rabbit MQ.

Inicialmente, o RMT Server é instalado com um certificado autoassinado, e usará esse certificado de comunicação HTTPS, que inclui a comunicação durante o registro do Agente. Você pode usar seu próprio certificado para substituir o certificado autoassinado. Isso pode ser feito durante a instalação do RMT Server, na página Configuração do servidor, ou após a conclusão da instalação. A seção a seguir descreve os requisitos:

#### Requisitos e modo de certificado SSL

A Resource Monitoring Tool é compatível com os seguintes modos de utilização de Certificados SSL:

- **Padrão:** este modo usa o certificado de autoassinatura padrão fornecido pelo instalador.
- **Armazenamento:** este modo permite que você digite a impressão digital de um certificado na loja de certificados do Windows.
- **Local:** este modo permite especificar um certificado baseado em arquivo na pasta `<installation directory>\config`. Por padrão ele é `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config`.

Se você estiver usando seu próprio certificado, poderá selecionar **Local** ou **Armazenar**.

- É possível escolher **Local**, você deve ter o certificado, a autoridade de certificado e chaves privadas disponíveis nos arquivos agrupados ou em um único arquivo.
- Se você escolher a opção **Armazenar**, poderá armazenar o certificado e a impressão digital com antecedência e consultá-lo durante a instalação. O certificado e a chave privada precisam estar em pacote juntos e devem ser capazes de ser referenciados de uma única impressão digital. O certificado em pacote deve ser armazenado em um local específico que é definido pelos requisitos .NET e está documentado no site da Microsoft [aqui](https://docs.microsoft.com/pt-br/dotnet/api/system.security.cryptography.x509certificates.storename?view=netcore-3.1). Depois de importar o certificado na máquina, você pode usá-lo para configurar o HTTPS.

Siga estas diretrizes e requisitos para o seu certificado:

- Você deve ter um certificado HTTPS (como X.509) para os domínios apropriados. Isso depende das políticas de segurança locais e requisitos de certificado. Por exemplo, se o Resource Monitoring Tool estiver usando um proxy de passagem CName ou SSL, talvez seja necessário usar um certificado SAN. Para vários subdomínios, certificados curinga são aceitos.
- O Resource Monitoring Tool aceita apenas os formatos PKCS #12 e PEM.
- O servidor da Web Resource Monitoring Tool requer um certificado e uma chave privada e, como opção, uma cadeia de confiança.
    
    A chave privada pode ser RSA ou DSA.
    
    Ela pode ser fornecida em um único arquivo ou arquivos agrupados.
    
    - Exemplos de arquivo único:
        - PKCS # 12: um único arquivo com as extensões de arquivo .pfx ou .p12.
        - PEM: certificado codificado por PEM + chave privada (mais CAs intermediários opcionalmente encadeados até CA raiz), em um único arquivo com a extensão .pem. Os itens no arquivo não precisam estar em uma ordem específica.
    - Exemplos de arquivo agrupado:
        - Certificado codificado por PEM em um arquivo .crt ou .cer MAIS
        - Chave privada codificada por PEM em um arquivo .key MAIS (opcionalmente)
        - Autoridade de certificação codificada por PEM em um ou mais arquivos .ca

### Locais de arquivo e diretório padrão:

#### RMT Server:

- Diretório de instalação: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master`
- Arquivo de configuração: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config.json`
- Diretório de registros: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\logs`

#### Agente:

- Diretório de instalação: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\agent`
- Diretório de registros: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\agent\logs`

## Quem pode fazer isso

Para instalar o Resource Monitoring Tool, você deve ter o seguinte:

- Permissões de administrador na máquina que você está instalando o Resource Monitoring Tool.
- Função de site Administrador no Tableau Server.
- Resource Monitoring Tool Conta de administrador.

## Próxima etapa

Instale o RMT Server:

- [Usando a interface na Web](https://help.tableau.com/current/server/pt-br/rmt-admin-master-install.htm)
- [Usando linha de comando](https://help.tableau.com/current/server/pt-br/rmt-admin-master-install-cli.htm)

## Outros artigos nesta seção