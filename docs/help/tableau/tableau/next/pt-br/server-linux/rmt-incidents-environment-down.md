---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c72f7b7670d4a92903453d222471b9dc8d67b68ddcb56029bfd8fee95caa4fb
title: Ambiente inativo
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/rmt-incidents-environment-down.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/rmt-incidents-environment-down.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38c0c9467f56c87cc08690b7f13f46ab214d7475d6a9f6ba84bf28a4df202961
description: Understand Environment Down incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Incidentes de ambiente inativo

Os incidentes de _Ambiente inativo_ serão registrados como críticos quando detectarmos que o Tableau Server está off-line. A seguir, alguns casos de uso em que o Tableau Server é considerado offline por Resource Monitoring Tool do Tableau:

- O Resource Monitoring Tool não consegue obter uma resposta do Tableau Server. O Resource Monitoring Tool tentará novamente três vezes antes do incidente ser registrado.
- Se o Resource Monitoring Tool detectar que um processo está em todos os nós, um incidente ambiental será registrado.

O Resource Monitoring Tool sonda a página do Tableau Server `http://{TableauServerUrl}/admin/systeminfo.xml` a cada 30 segundos (por padrão) para verificar o status. Se o intervalo de 30 segundos de sondagem não for suficiente, aumente-o para 60 segundos. Se o status estiver off-line ou não responder dentro do valor definido para três intervalos de sondagem consecutivos, então um incidente crítico será criado.

**Observação:** o intervalo de sondagem não pode ser definido usando o comando set rmtadmin. Essa configuração só pode ser alterada editando o arquivo config.json."

Um trecho do exemplo de `config.json` está abaixo:

```
{  
  "background":  {  
   "run":true,
   "loglevel":"Information",
    "pollRates":  {  
      "processStatus":  30000  
      }  
    }  
}
```

| Chave | Tipo de dados | Obrigatório? | Descrição |
| --- | --- | --- | --- |
| `processStatus` | Número | Opcional | A quantidade de tempo em milissegundos para pausar entre a sondagem do status do Tableau Server. |

## Quem pode fazer isso

O administrador do Resource Monitoring Tool ou um usuário do Resource Monitoring Tool com função **Gerente de servidor/ambiente**.