---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a38d1ffd7945685350460f0f4f0a9f214bd3ce9c72fd9752b6848f37d14d9711
title: Consultas lentas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-incidents-slow-query.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-slow-query.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 48512b5f9e4b9f64deb1f2ffa0f94b9d4bbd3893d85e2b008344dedadde382f4
description: Understand and configure slow query incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Incidentes de consulta lenta

Os incidentes de _Consulta lenta_ são acionados quando qualquer consulta de dados demora muito para ser concluída. Por padrão, um incidente de lentidão nas consultas acionará um aviso se alguma consulta de dados demorar pelo menos 30 segundos para ser executada.

Configure limites usando a interface na Web do Servidor RMT ou atualizando o arquivo de configuração `config.json`.

Para definir os limites para incidentes de consulta lenta, no menu **Administração,** selecione **Configuração** e vá acesse a guia **Incidentes**.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Chave</th><th>Obrigatório?</th><th>Descrição</th></tr></thead><tbody><tr><td><b>Gravidade</b></td><td>Obrigatório</td><td><p>Consulte <a href="https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-index-incidents.htm#incident-severity-levels">Nível de severidade do incidente</a>.</p></td></tr><tr><td><b>Duração</b></td><td>Obrigatório</td><td>A duração mínima para que uma consulta seja considerada lenta. Valores em segundos.</td></tr></tbody></table>

Um exemplo do trecho `config.json` definindo um incidente de Consulta lenta:

```
{  
 "monitoring":  {  
    "incidents":  {  
      "triggers":  [  
        {  
          "counter":  "DataQueryDuration",  
          "severity":  "critical",  
          "threshold":  45000  
        }  
      ]  
    }  
  }  
}
```

Este incidente de consulta lenta será acionado se uma consulta de dados tiver pelo menos 45 segundos para ser executada.

Os incidentes podem ser configurados por ambiente. Como exemplo, para um ambiente, cujo identificador era “staging-environment”, acionar um aviso quando a consulta de dados leva mais de 30 segundos para executar, a configuração teria a seguinte aparência:

```
{  
  "environments":  {  
    "staging-environment":  {  
     "monitoring":  {  
       "incidents":  {  
          "triggers":  [  
            {  
              "counter":  "DataQueryDuration",  
              "severity":  "warning",  
              "threshold":  30000  
            }  
          ]  
        }  
      }  
    }  
  }  
}
```

| Chave | Tipo de dados | Obrigatório? | Descrição |
| --- | --- | --- | --- |
| `counter` | Cadeia de caracteres | Obrigatório | Os incidentes de consulta lenta utilizam o identificador `DataQueryDuration`. |
| `severity` | Cadeia de caracteres | Opcional | Consulte [Nível de severidade do incidente](https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-index-incidents.htm#incident-severity-levels). Valor padrão: `Warning` |
| `threshold` | Número | Obrigatório | A duração mínima para que uma consulta seja considerada lenta. Os valores estão em milissegundos. |

## Quem pode fazer isso

O administrador do Resource Monitoring Tool ou um usuário do Resource Monitoring Tool com função **Gerente de servidor/ambiente**.