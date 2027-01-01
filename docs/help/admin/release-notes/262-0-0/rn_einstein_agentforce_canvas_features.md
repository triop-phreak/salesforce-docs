---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7451cfe0b38797f97d4297b9a05e0ffef01986769383da2587f9d02da423cd7d
title: Get More Done in Canvas View with After Reasoning, System Variables, and Conflict Detection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_einstein_agentforce_canvas_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_agentforce_canvas_features.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d77dcc1acd968f5dad7d434984b1fb8e06e9bfd5ad3937ce9ed9dbce8fb0ca5
description: Add after reasoning instructions, reference system variables, and avoid overwriting a teammate's work in Canvas view. After reasoning instructions shape what happens once the agent resolves the subagent. For example, you can format the response or call another action. You now see system variables, including current connection and current modality, alongside your agent's custom and context variables. And the builder now tells you when it detects simultaneous edits to the same agent version.
products:
  - Cross Cloud
release: "262"
---
# Get More Done in Canvas View with After Reasoning, System Variables, and Conflict Detection

Add after reasoning instructions, reference system variables, and avoid overwriting a teammate's work in Canvas view. After reasoning instructions shape what happens once the agent resolves the subagent. For example, you can format the response or call another action. You now see system variables, including current connection and current modality, alongside your agent's custom and context variables. And the builder now tells you when it detects simultaneous edits to the same agent version.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** This change is available starting the week of August 17, 2026.

**How:** Open an agent in Agentforce Builder. To add instructions that run after reasoning, enter / and then select **After Reasoning**. To reference a system variable, enter / and then select **Variables**. System variables appear in the list, including current connection, current modality, and current datetime.

#### See Also

- [_Salesforce Help_: Variables](https://help.salesforce.com/s/articleView?id=ai.agent_builder_variables.htm&type=5&language=en_US)
- [_Salesforce Help_: Building Agents in Canvas View](https://help.salesforce.com/s/articleView?id=ai.agent_canvas.htm&type=5&language=en_US)
- [_Agentforce Developer Guide_: System Variables](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-variables.html#system-variables)