---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67bd6b83a6821ae2aaa7950ea3dd1e64b09e43f531ddc582b2dd81fde63a03ef
title: Solucionar problemas de interrupções de serviço do RMT Server
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/rmt-troubleshoot-rmt-service-interruptions.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/rmt-troubleshoot-rmt-service-interruptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf89bcdd101d95fe394723a032fb2fcdd5a81520c45f96b944a7959f8496ba04
description: Troubleshoot RMT Server service interruptions caused by non-compliant accounts.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Solucionar problemas de interrupções de serviço do RMT Server

Você pode estar enfrentando interrupções de serviço devido à parada regular do RMT Server. Isso é mais provável porque Resource Monitoring Tool foi configurado com contas de serviço que não estão em conformidade com suas políticas internas de TI. Muitos departamentos de TI empregam ferramentas de automação que revogam privilégios em contas consideradas não compatíveis com seus padrões e são a causa das interrupções do serviço.

**Solução temporária:** Reinicie o RMT Server executando `rmtadmin start -master`.

**Solução a longo prazo:** Você pode configurar o Resource Monitoring Tool para executar em uma conta compatível com suas políticas internas de governança (recomendado) ou, como alternativa, trabalhar com seu departamento de TI para obter uma exceção da política.

## Quem pode fazer isso

Você precisa ser um Administrador na máquina e um Administrador do Resource Monitoring Tool para fazer alterações de configuração e banco de dados.