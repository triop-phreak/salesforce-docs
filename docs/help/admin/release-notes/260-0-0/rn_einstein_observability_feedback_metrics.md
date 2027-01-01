---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4059678fbddc3cf6985c28c8a42b1ad00956694ecca8a925a4959790ecb0b167
title: "Agentforce Observability: New Quality Metrics and Civilian GovCloud Support"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_observability_feedback_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_observability_feedback_metrics.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9005581188d94620b85cca1fb3cf1d093ad118ee1a094f69120f9132fde10953
description: Agentforce Observability brings Agent Optimization to Civilian Government Cloud and introduces new metrics for agent performance, user feedback, task resolution, adherence, and toxicity.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Agentforce Observability: New Quality Metrics and Civilian GovCloud Support

Agentforce Observability brings Agent Optimization to Civilian Government Cloud and introduces new metrics for agent performance, user feedback, task resolution, adherence, and toxicity.

**Observability Enhancements**

**Agent Optimization**

- **Civilian Government Cloud:** Agent Optimization is now available for Civilian Government Cloud organizations.
- **Session Outcome status:** User abandonment and deflection are reflected for sessions. Sessions recorded before this change receive a Not Set status.
- **Split view:** Interaction Details and Trace Events are combined in a single workspace, with step-by-step execution and selection across the session timeline. The view also includes asynchronous jobs that were initiated during the agent’s processing time.

**Agent Analytics**

- **New metrics for audit, feedback, and guardrails:** Including User Feedback (Positive, Negative, N/A), positive and negative feedback counts, Task Resolution Rate, Instruction Adherence and Adherence Rate, and Average Agent Toxicity Score.
- **Semantic data model:** New data model objects (DMOs) support the new metrics. For field definitions and formulas, see [Data Model and Calculated Fields for Agent Analytics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_data_model.htm&language=en_US).

**Where:** These changes apply to Agentforce in Lightning Experience in Enterprise and Unlimited editions with the Einstein for Sales, Einstein for Platform, or Einstein for Service add-on. Agent Optimization is also available for Civilian Government Cloud organizations.

**When:** These features are available starting April 13, 2026.

**Why:** These enhancements provide clearer session outcomes in Agent Optimization and a unified workspace for interaction details and trace events. They also add Agent Analytics metrics and DMOs for audit, feedback, guardrails, and toxicity, improving visibility into performance and risk.

**Who:** To access Agent Optimization, users need the Access Agentforce Optimization and Data Cloud User permission sets. To use Agent Analytics, users need either the CRM Analytics User or Einstein Analytics Plus permission set.

**How:** In Setup, turn on Audit and Feedback from the Einstein Audit, Analytics, and Monitoring Setup page so the related DMOs are available for the data model.

SEE ALSO | _Salesforce Help_: [About Agent Optimization](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_about.htm&language=en_US), [Set Up Agent Optimization](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_setup.htm&language=en_US), [Set Up Agent Analytics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_setup.htm&language=en_US), [Data Model and Calculated Fields for Agent Analytics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_data_model.htm&language=en_US), [Set Up Einstein Generative AI Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_setup.htm&language=en_US)