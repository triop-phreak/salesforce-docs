---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df3c1ac1dfcd0df4cd172d2b043273c1c0f7ef2143d0b26b57d84ff0c7b83424
title: Instalar o Tableau Server com Independent Gateway
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_tsig_new_install.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_tsig_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2ad590aaf5ab54b7373a11939f6ef5174b044601071a093c7e034ab25e1ad5f
description: Install Tableau Server with Independent Gateway.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Instalar o Tableau Server com Independent Gateway

Este tópico orienta você no processo de instalação do Tableau Server Independent Gateway.

Seguir esse processo resultará em uma configuração de Independent Gateway com uma conexão direta com a implantação de back-end do Tableau Server. Você pode saber mais sobre os modos de conexão _direta_ versus _de relé_ no tópico [Configurar o Tableau Server com Independent Gateway](https://help.tableau.com/current/server-linux/pt-br/server_tsig_configure.htm).

## Pré-requisitos

- Você deve ter um servidor dedicado com pelo menos 2 núcleos (4 vCPUs), 8 GB de RAM e 100 GB de espaço livre em disco.
- A partir da versão 2024.2.x, o gateway independente do Tableau Server requer o OpenSSL 1.0.x.Isso significa que sua distribuição deve ter o pacote `compat-openssl10` instalado.Isso pode afetar organizações que executam RHEL 8 ou 9, Ubuntu 20.04 ou outras distribuições que usam uma versão posterior do OpenSSL.É possível verificar o pacote usando este comando: `rpm -q compat-openssl10`, e baixá-lo e instalá-lo se ainda não estiver instalado.
- Você deve usar um instalador para o Gateway Independente do Tableau Server com uma versão com uma versão principal (**2022.1**, por exemplo) que corresponda à versão do Tableau Server.Recomendamos à correspondência com as versões de manutenção (2022.1**.1** ou 2022.1**.5** por exemplo), mas não é um requisito.Se a alteração de "ativos estáticos" entre as versões e as versões não corresponderem, você poderá ver algum impacto inesperado na imagem.Por exemplo, os mapas podem não estar atualizados se o Independent Gateway for uma versão anterior ao Tableau Server.
- Você deve ter Advanced Management habilitado em Tableau Server.Para saber mais sobre o Advanced Management, consulte [Sobre o Tableau Advanced Management no Tableau Server](https://help.tableau.com/current/server-linux/pt-br/itm_intro.htm).
- Por padrão, o Independent Gateway deve poder se comunicar com a implantação do Tableau Server de back-end nas portas 80 e 21319 durante a instalação.Você pode alterar essas portas padrão durante a inicialização conforme descrito posteriormente neste tópico.
- Verifique se a implantação do Tableau Server está completa e íntegra antes de instalar e configurar o Independent Gateway.
- Verificar não está executando nenhum outro aplicativo com reconhecimento da Web no computador em que está instalando o Independent Gateway.Por exemplo, se o httpd do Apache estiver instalado no computador, desinstale-o ou configure `httpd` para que ele não esteja escutando ativamente na porta 80.

## Instalar o Tableau Server e o Independent Gateway

A instalação do Independent Gateway é feita usando um de pacote de instalação autônomo que inclui "tsig" como parte do nome do arquivo para distingui-lo do instalador completo do Tableau Server. É altamente recomendável que você instale o Independent Gateway após instalar o Tableau Server e confirmar que está funcionando conforme o esperado. Para instalar, você deve de administrador como usuário root (ou ser capaz de fazer sudo para root). Você pode instalar uma ou mais instâncias do Independent Gateway, mas cada uma deve ser instalada separadamente. Se você estiver instalando várias instâncias para alta disponibilidade ou para distribuir uma carga pesada de cliente, repita as etapas de instalação para cada instância.

Após a instalação, você será solicitado a executar um script chamado `initialize-tsig` para concluir a instalação. O script pega as informações que você fornece usando parâmetros e configura o Independent Gateway. Depois que o Independent Gateway estiver totalmente instalado, você precisará executar um comando do TSM no nó inicial do Tableau Server para configurar o servidor com detalhes sobre a instância do Independent Gateway.

A instalação do IG consiste nestas etapas:

- Execute o instalador específico da plataforma.
- Execute o script de pós-instalação.
- Habilite a instância do Independent Gateway usando o TSM.

### Etapa 1: baixar e instalar o Tableau Server

1. [Instalar e inicializar o TSM](https://help.tableau.com/current/server-linux/pt-br/setup.htm): siga as instruções fornecidas neste tópico e conclua as etapas de 1 a 5, que executam o programa de instalação e instalam o TSM.
2. [Ativar e registrar o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/activate.htm): forneça a chave do Tableau Server e a chave do Advanced Management na etapa de ativação. Você precisará executar o seguinte comando duas vezes, primeiro com a chave do produto Tableau Server e, em seguida, a chave do produto do Advanced Management:
    
    `tsm licenses activate -k <product key>`
3. [Configurar as definições do nó inicial](https://help.tableau.com/current/server-linux/pt-br/config_general.htm): siga as instruções fornecidas no tópico para configurar as configurações iniciais do nó.

### Etapa 2: baixar e instalar o Independent Gateway

Instale o Tableau Server Independent Gateway com o seu gerenciador de pacotes de distribuição, depois execute um script para iniciar o Independent Gateway. O script está incluído no pacote instalado.

O Independent Gateway está instalado no diretório `/opt`.

1. Faça logon com um usuário que tenha acesso `sudo` ao computador em que deseja instalar o Independent Gateway.
    
    **Observação:** para evitar possíveis complicações, recomendamos uma conta de usuário que não inclua caracteres especiais (por exemplo, não ASCII, "+", "-"). Isso pode causar problemas, incluindo falha na instalação completa do Independent Gateway, dependendo de como seu ambiente está configurado.
2. Baixe o pacote do instalador `.rpm` ou `.deb` da página [Downloads and notas de versão do Tableau Server](https://www.tableau.com/pt-br/support/releases/server/).
3. Navegue até o diretório onde você copiou o pacote `.rpm` ou `.deb`.
4. Use o gerenciador de pacotes para instalar o pacote do Independent Gateway.
    
    Não instale em um local usando um link simbólico ou para um diretório em um volume de Sistema de arquivos de rede (NFS). Execute os seguintes comandos para instalar o Independent Gateway, onde `<version>`  é formatado como manutenção major-minor-maintenance (example: `2022-1-0`):
    
    - Em distribuições semelhante a RHEL, incluindo CentOS:
        
        `sudo yum update`
        
        `sudo yum install tableau-tsig-<version>.x86_64.rpm`
    - Em Ubuntu:
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-tsig-<version>\_amd64.deb

#### Inicialize o Tableau Server Independent Gateway

O próximo passo é executar o script `initialize-tsig`.

1. Navegue até o diretório `scripts`:
    
    cd /opt/tableau/tableau\_tsig/packages/scripts.<version\_code>/
2. Execute o seguinte script para inicializar e iniciar o Independent Gateway:
    
    `sudo ./initialize-tsig --accepteula -c <ts_cluster_location> --<optional_parameters>`
    
    Os únicos parâmetros exigidos para o script são `initialize-tsig` `--accepteula` e `-c`.
    
    - **\--accepteula** - Inclua esse parâmetro para aceitar o Contrato de licença de usuário final (EULA) do Tableau. O link para o EULA está disponível no local a seguir:
        
        `/opt/tableau/tableau_tsig/packages/docs.<version_code>/`
    - **\-c** - Você deve incluir este parâmetro para especificar a localização de rede de todos os nós no cluster do Tableau Server. Esses nós podem estar enviando solicitações de "manutenção" para o Independent Gateway. Curingas e máscaras de sub-rede podem ser usados para especificar vários nós. Para especificar vários endereços, separe os endereços por espaços e use aspas no conjunto completo. Os valores devem ser fornecidos em uma das formas aceitáveis para a diretiva "Obrigatória” `httpd mod_authz_host` do Apache. Para obter mais informações, consulte [https://httpd.apache.org/docs/2.4/mod/mod\_authz\_host.html](https://httpd.apache.org/docs/2.4/mod/mod_authz_host.html).
    
    Todos os outros parâmetros, por exemplo, portas padrão usadas por HTTP e o processo de manutenção, são opcionais e, se deixados de fora, receberão valores padrão. Revise os parâmetros e seus valores padrão antes de executar o script: [Saída de ajuda para script initialize-tsig](https://help.tableau.com/current/server-linux/pt-br/server_tsig_initialize-tsig-h.htm) .

### Etapa 3: habilitar o Independent Gateway no Tableau Server

A última etapa da instalação e configuração do Independent Gateway é habilitar o Independent Gateway no Tableau Server. Para fazer isso, use o comando TSM `tsm topology external-services gateway enable -c <file>` com um arquivo JSON que identifica a instância ou instâncias do Independent Gateway e fornece ao Tableau Server os detalhes necessários para a comunicação entre o servidor e o Independent Gateway.

O Tableau Server deve estar em um estado interrompido para habilitar o Independent Gateway.

#### O conteúdo do arquivo JSON do Independent Gateway

O arquivo JSON que você usa para habilitar as instâncias do Independent Gateway no Tableau Server precisa conter o seguinte:

- **id** — O valor do id deve corresponder ao`tsig_instance_id` para a instância específica. Se você não forneceu isso, o padrão é o nome de domínio totalmente qualificado do computador do Independent Gateway, em letras minúsculas. O valor no arquivo json deve corresponder à saída do comando `hostname`.
- **host** — O valor do host deve ser um nome que possa ser resolvido por DNS para o computador de gateway independente que possa ser resolvido pelos nós do Tableau Server usando DNS.
- **port** — A porta deve corresponder à porta de manutenção (`tsig_housekeeping_port` ) especificada na instância do Independent Gateway. Se você não forneceu isso durante a inicialização, o padrão é "21319".
- **protocol** — O protocolo deve ser o mesmo que o protocolo de manutenção (`tsig_housekeeping_port_protocol` ) especificado na instância do Independent Gateway. Se você não forneceu isso durante a inicialização, o padrão é "http".
- **authsecret** — O authsecret deve corresponder ao segredo criado pelo script de inicialização na instância do Independent Gateway.

#### O segredo de autenticação do Independent Gateway

O script de inicialização cria um segredo exclusivo e compartilhado em cada computador do Independent Gateway. Você precisa desse segredo para habilitar o Independent Gateway no Tableau Server. Copie o segredo e inclua-o em seu arquivo JSON como "authsecret".

O segredo compartilhado está localizado no arquivo `tsighk-auth.conf` aqui:

/var/opt/tableau/tableau\_tsig/config/tsighk-auth.conf

#### Exemplo de arquivo JSON de Independent Gateway

O arquivo JSON deve estar no formato abaixo. Este arquivo JSON de exemplo mostra valores padrão onde há padrões. Seu arquivo deve usar os valores reais que correspondem à sua instalação do Independent Gateway e à sua organização.

{  
 "independentGateways": \[
  {
    "id": "<mycomputer.example.com>",
    "host": "<DNS name of Independent Gateway computer>",
    "port": "21319",
    "protocol": "http",
    "authsecret": "<shared-secret01>"
  },
  {
    "id": "<mycomputer2.example.com>",
    "host": "<DNS name of second Independent Gateway computer>",
    "port": "21319",
    "protocol": "http",
    "authsecret": "<shared-secret02>"
  }
 \]
}

### Habilitando o Independent Gateway no Tableau Server

Para concluir a instalação do Independent Gateway, você precisa habilitá-lo usando o TSM.

1. Copie o arquivo de configuração JSON para o nó inicial do Tableau Server.
2. No nó inicial, abra um prompt de comando com uma conta que seja membro do grupo `tsmadmin`.
3. Execute os seguintes comandos para interromper o Tableau Server, habilite o Independent Gateway usando o arquivo de configuração json e reinicie o servidor:
    
    tsm stop
    tsm topology external-services gateway enable -c tsig.json
    tsm start

### Etapa 4: verificar o Independent Gateway no Tableau Server

Você deve conseguir navegar até a página de entrada do Tableau Server inserindo o endereço do Independent Gateway em um navegador.

Se houver um firewall entre o Independent Gateway e a implantação do Tableau Server de back-end, você precisará abrir as portas dos processos do Tableau Server para conexão direta. Consulte [Conexão direta](https://help.tableau.com/current/server-linux/pt-br/server_tsig_configure.htm#Direct) para obter mais informações.

Como alternativa, você pode optar por minimizar os requisitos de porta configurando o Independent Gateway para uma conexão de relé. Consulte [Conexão de relé](https://help.tableau.com/current/server-linux/pt-br/server_tsig_configure.htm#Relay) para obter mais informações.