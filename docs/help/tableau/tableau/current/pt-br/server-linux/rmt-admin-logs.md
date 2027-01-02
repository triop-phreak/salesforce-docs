---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fea857602101294e010bcade7bce238e6d2a666d00420378dbb7d2061c367c5b
title: Arquivos de registro do Resource Monitoring Tool do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-admin-logs.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-admin-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 302f75172d75718cd8c4125f7a667db1bdff16f59141ece5452b9a3f07667b33
description: Understand and collect Resource Monitoring Tool log files for support.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Arquivos de registro do Resource Monitoring Tool do Tableau

## Arquivos de registro

O Resource Monitoring Tool do Tableau inclui muitos componentes. Cada componente mantém seu próprio conjunto de arquivos de registro.

Por padrão, 31 arquivos de registro com um tamanho máximo de arquivo de 1 GB serão mantidos em cada conjunto. Os arquivos de registro que sobrarem serão excluídos automaticamente.

**Observação:** em um esforço para nos alinhar com os valores de Igualdade de nossa empresa, mudamos a terminologia não inclusiva sempre que possível. Como a alteração dos termos em determinados locais pode causar uma alteração significativa, mantemos a terminologia existente, Portanto, você pode continuar a ver os termos em comandos e opções da CLI, pastas de instalação e arquivos de configuração e outras instâncias. Para obter mais informações, consulte [Sobre o Tableau help](https://help.tableau.com/current/tableau/pt-br/about-tableau-help.htm).

### Componentes

<table class="simple-table"><colgroup><col style="width: 31%;"><col style="width: 41%;"><col style="width: 26%;"></colgroup><thead><tr class="header"><th><p>Componente</p><p>Para obter informações adicionais sobre serviços instalados com RMT, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/rmt-services.htm" class="xref">Serviços da Resource Monitoring Tool (RMT)</a>.</p></th><th><p>Locais do arquivo de registro</p><p><code style="font-weight: normal;">/var/opt/tableau/tabrmt/master/logs</code></p></th><th>Descrição</th></tr></thead><tbody><tr class="odd"><td>Processador em segundo plano</td><td><code>background\YYYYMMDD-pts.log</code></td><td>Registros gerados pelo processo em segundo plano geral.</td></tr><tr class="even"><td>Diretor</td><td><code>director\YYYYMMDD-pts.log</code></td><td>Registros gerados pelo processo em segundo plano do diretor.</td></tr><tr class="odd"><td>Host</td><td><code>host\YYYYMMDD.log</code></td><td>Registros gerados pelo host.</td></tr><tr class="even"><td>Servidor Web</td><td><code>web\YYYYMMDD-pts.log</code></td><td>Registros gerados pelo servidor Web.</td></tr><tr class="even"><td>RabbitMQ (Corretor de Mensagens)</td><td><code>rabbitmq/*.log</code></td><td>Logs gerados pelo RabbitMQ</td></tr><tr class="even"><td>PostgreSQL (repositório de dados local)</td><td><code>pgsql/*.log and *.csv</code></td><td>Logs gerados pelo banco de dados PostgreSQL local.</td></tr></tbody></table>

### Registros de segurança

O registro de segurança foi adicionado com a versão 2025.3.4. Você não verá esses registros ou pastas se estiver executando uma versão do RMT anterior a essa.

Para obter detalhes sobre registros de segurança, consulte [Resource Monitoring Tool do Tableau Arquivos de registro de segurança](https://help.tableau.com/current/server-linux/pt-br/rmt-admin-logs-security.htm).

Para obter a solução de problemas avançada, o registro detalhado também pode ser habilitado para atividades mais internas. Esses registros de atividade são armazenados no diretório de log do componente associado.

| Atividade | Locais do arquivo de registro | Descrição |
| --- | --- | --- |
| Banco de dados | `logs\*\YYYYMMDD-ef.log` | Registros de consultas do banco de dados interno. Por padrão, somente os erros são gravados neste registro. Habilite alterando `db.logLevel` para `Debug` ou superior. |
| Fila de mensagens | `logs\*\YYYYMMDD-mq.log` | Registros de comunicação da fila de mensagens interna. Por padrão, este registro não será gerado. Habilite alterando `mq.logLevel` para `Debug` ou superior. |

## Configuração de nível de registro

Níveis de registro do Resource Monitoring Tool podem ser feito das seguintes maneiras:

- Interface da web do Resource Monitoring Tool: no menu Admin, navegue até Configuração e selecione a guia Avançado. Você pode definir os níveis de registro e também especificar se deseja incluir consultas de banco de dados e comunicações de fila de mensagens.
    
    Níveis de registro que você pode definir usando a interface da Web:
    
    | Nível |
    | --- |
    | Padrão: Inclui níveis de informação, aviso, erro e crítico |
    | Detalhado: inclui os níveis de informação, aviso, erro, crítico (tudo no padrão) e depuração |
- Configurações nos arquivos `config.json`. Os níveis de registro são configurados independentemente para cada componente. Os caminhos do arquivo de configuração padrão estão abaixo. Isto pode variar dependendo da pasta de instalação.
    
    <table class="simple-table"><colgroup><col style="width: 38%;"><col style="width: 61%;"></colgroup><thead><tr class="header"><th>Instale</th><th>Localização padrão</th></tr></thead><tbody><tr class="odd"><td><span class="mc-variable Variables.PT_server_long variable">Resource Monitoring Tool do Tableau</span></td><td><li><code>/var/opt/tableau/tabrmt/master/config.json</code></li></td></tr><tr class="even"><td><span class="mc-variable Variables.PT_server_long variable">Resource Monitoring Tool do Tableau</span> Agente</td><td><p><code>/var/opt/tableau/tabrmt/agent/config.json</code></p></td></tr></tbody></table>
    
    Níveis de registro que podem ser configurados usando o arquivo de configuração:
    
    | Nível |
    | --- |
    | Rastreamento |
    | Depuração |
    | Informações |
    | Aviso |
    | Erro |
    | Crítico |
    | Nenhum |
    
    Abaixo está um trecho demonstrando algumas configurações de nível de registro padrão:
    
    ```
    {  
      "db":  {  
        "logLevel":  "Error"  
      },  
      "mq":  {  
        "logLevel":  "Warning"  
      },  
      "server":  {  
        "background":  {  
          "logLevel":  "Information"  
        },  
        "director":  {  
          "logLevel":  "Information"  
        },  
        "web":  {  
          "logLevel":  "Information"  
        }  
      }  
    }
    ```

### Enviar arquivos de registro para o Suporte ao cliente do Tableau

Se estiver trabalhando com o Suporte do Tableau e for solicitado a enviar os arquivos de registro, você deve compactar os arquivos antes de enviá-los.

1. Conecte-se ao servidor RMT e cada servidor que tenha o agenteResource Monitoring Tool instalado.
2. Abra um prompt de comando e execute: `rmtadmin ziplogs <output file path>`, para criar um arquivo ZIP dos arquivos de registro.
    
    Para obter mais informações sobre como enviar arquivos de registro para o Tableau, consulte a [Base de dados de conhecimento do Tableau](https://kb.tableau.com/articles/howto/alternative-method-for-sending-large-files?lang=pt-br).

**Observação:** os arquivos de registro de instalação estão localizados em `/var/tmp/`.

## Quem pode fazer isso

O administrador do Resource Monitoring Tool ou um usuário do Resource Monitoring Tool com função **Gerente de servidor/ambiente**.

## Outros artigos nesta seção