---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca5867b7fca44961f951c7413dead95d384482d5cb5a5707f7543aa1bfe65393
title: Track LLM Token Usage in Session and Filter Sessions with Custom Calculations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_observability_llm_token_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_observability_llm_token_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e01108703c5bad23d9fb47c1f36e512aff1c04daaf8d2ed24763ae9e8e08de0
description: Agent Analytics and the Sessions and Intents page now show the LLM tokens your agent consumes in a session, so you can see token usage where you review session performance. You can also add your custom calculations as columns and filter the Sessions and Intents table by them, instead of reviewing those calculations only in the semantic data model.
products:
  - Cross Cloud
release: "264"
---
# Track LLM Token Usage in Session and Filter Sessions with Custom Calculations

Agent Analytics and the Sessions and Intents page now show the LLM tokens your agent consumes in a session, so you can see token usage where you review session performance. You can also add your custom calculations as columns and filter the Sessions and Intents table by them, instead of reviewing those calculations only in the semantic data model.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Salesforce Foundations or Agentforce 1 Edition. Agent Optimization and Agent Analytics must be enabled.

**When:** This feature is available on a rolling basis for Salesforce orgs upgraded to Winter ’27 starting the week of November 2, 2026.

**Who:** To use Agent Observability, users need the Access Agentforce Optimization and Data Cloud User permission sets. To view Agent Analytics dashboards, users also need the CRM Analytics User or Einstein Analytics Plus permission set. If you grant access to individual data model objects, give users access to AI Agent Generative AI Usage. To grant access to Observability objects together, use the `Observability.Agentforce` tag.

**How:** Review these updates in Agent Analytics and on the Sessions and Intents page.

- The Data Model data kit now includes AI Agent Generative AI Usage (`AiAgentGenerativeAiUsage`). Each record is one generative AI usage event and stores the token counts for that event. **Total LLM Tokens** is a new calculated field that sums those counts for a session.
- In Sessions and Intents, you can show your custom calculations from the Service Agent Analytics Extension and Employee Agent Analytics Extension semantic data models as columns in the table, and filter the table by those calculations.

#### See Also

- [_Salesforce Help_: Agentforce Observability Data Model (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agentforce_observability_data_model.htm&type=5&language=en_US)
- [_Salesforce Help_: AI Agent Generative AI Usage Data Model (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_data_model.htm&type=5&language=en_US)
- [Quality Score Now Uses Prompt-Based Evaluation in Agentforce Observability](https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_observability_quality_score_prompt_evaluation.htm&release=264.0.0&type=5 "Quality Score now uses a prompt-based evaluation that provides a more accurate and transparent analysis of agent sessions.")