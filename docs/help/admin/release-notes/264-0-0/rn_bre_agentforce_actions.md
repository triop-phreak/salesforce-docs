---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 233610598c6eb2de9e5fdb3e8ea337ce39c145cb528e568ce4e451e40be0d3b7
title: Run Business Rules Engine Logic in Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bre_agentforce_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bre_agentforce_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d620a5102c1968e45eacd545e62e9fb512ef5a85c334c6cf2842045c8652d0e7
description: Connect your activated expression sets and decision tables as reference actions in Agentforce so your agents can run eligibility checks, calculations, and other business logic during conversations. In Agentforce Studio, add an expression set or decision table as an API reference action, map its inputs and outputs, and give the agent instructions on when to invoke it. With Business Rules Engine actions in Agentforce, your agents can give consistent, rule based answers during a live conversation without waiting for a handoff.
products:
  - Cross Cloud
release: "264"
---
# Run Business Rules Engine Logic in Agentforce

Connect your activated expression sets and decision tables as reference actions in Agentforce so your agents can run eligibility checks, calculations, and other business logic during conversations. In Agentforce Studio, add an expression set or decision table as an API reference action, map its inputs and outputs, and give the agent instructions on when to invoke it. With Business Rules Engine actions in Agentforce, your agents can give consistent, rule based answers during a live conversation without waiting for a handoff.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions where Business Rules Engine and Agentforce are enabled.

**How:** In Business Rules Engine, activate an expression set or decision table. In Agentforce Studio, create an agent action, select **API** as the action type, and select **Expression Sets** or **Decision Tables** from the action category to view a list of available expression sets or decision tables. Only activated expression sets built without a context definition are available as actions.

#### See Also

- [_Salesforce Help_: Create an Agent Action](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_create_agent_action.htm&language=en_US)