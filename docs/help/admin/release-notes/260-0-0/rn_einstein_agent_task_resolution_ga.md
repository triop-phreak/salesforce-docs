---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba942c382a4bf30400cf2d68df61f45267874f76598776d1fe907ea7ab9568ac
title: Measure Agent Outcomes With Task Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_agent_task_resolution_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_agent_task_resolution_ga.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d437d54cc837a272369b1eb410b6181e3c3b0c8865e79443d259857e3020d2c1
description: The Task Resolution metric, which scores agent outcomes for agents created with the new Agentforce Builder, is generally available. Tune and improve your agent’s effectiveness based on knowing how well it understands and resolves a user’s task. Deliver more meaningful outcomes that satisfy the user’s intent as expressed in a given conversation.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Measure Agent Outcomes With Task Resolution

The Task Resolution metric, which scores agent outcomes for agents created with the new Agentforce Builder, is generally available. Tune and improve your agent’s effectiveness based on knowing how well it understands and resolves a user’s task. Deliver more meaningful outcomes that satisfy the user’s intent as expressed in a given conversation.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions. Setup for AI agents is available on the desktop site.

**When:** The Task Resolution metric is available starting February 20th, 2026.

**How:** Confirm that Einstein Audit and Feedback is turned on in your org. If not, follow the instructions in [Set Up Einstein Generative AI Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_model.htm&5&language=en_US). Then, build your agent using the new Agentforce Builder (Beta). Once your agent is operational in a production or sandbox environment, outcomes are automatically scored (Fully Resolved, Partially Resolved, and Unresolved) across all agent types. Scores and accompanying explanations are streamed directly to a Data Model Object (DMO) in Data 360. Build your own Data 360 dashboards and reports and run queries to spot trends, interpret results, and remedy agent issues.

#### See Also

- [_Salesforce Help_: Task Resolution](https://help.salesforce.com/s/articleView?id=ai.agent_guardrails_task_resolution.htm&language=en_US)