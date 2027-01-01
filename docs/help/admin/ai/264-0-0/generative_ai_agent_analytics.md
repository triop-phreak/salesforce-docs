---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a9a28ca8eaf70b8609148e8034de615e7b1688b70877c12a5b02d3900ab321e
title: Analyze Agent KPIs, Sessions, and Intents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_agent_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fc0a4c90493db8c78c54bdc68286f77f6ef687d16de7687fcdc84fb7bf11e98
description: Analyze KPIs and sessions with Agent Analytics and Sessions & Intents.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Analyze Agent KPIs, Sessions, and Intents

Analyze KPIs and sessions with Agent Analytics and Sessions & Intents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agentforce Observability is available in Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Salesforce Foundations or <strong>Agentforce 1</strong> Edition. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agent Analytics and Agentforce Session Tracing are available in <strong>Government Cloud Plus</strong> and <strong>Government Cloud Plus Defense</strong>. For availability by feature, see <a href="https://help.salesforce.com/s/articleView?id=005390568&amp;type=1&amp;language=en_US" target="_blank">Agentforce in Government Cloud Available Products and Features</a>.</td></tr></tbody></table>

Use Agent Analytics to investigate session activity, review metrics, and understand how agents respond to user requests. The related topics describe setup, dashboards, formulas, and common issues.

- **[Review Agent KPIs](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_use.htm&release=264.0.0&type=5)**  
    Review agent KPIs in the Agent Analytics dashboards in Agentforce Studio to see how your agents perform across sessions.
- **[Understand Session Outcomes and Outcome Rates in Agent Analytics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_outcome_rates.htm&release=264.0.0&type=5)**  
    Agent Analytics assigns each session one outcome, and then uses the outcomes to calculate the Escalation Rate, Deflection Rate, and Abandon Rate. Use the outcomes and rates to see how well your agents resolve customer requests and where to improve them.
- **[Review Sessions and Intents](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_use.htm&release=264.0.0&type=5)**  
    Use the Sessions & Intents page to filter sessions, review quality scores, and find the interactions to improve.
- **[How Intent Generation and Clustering Works](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_intent_use.htm&release=264.0.0&type=5)**  
    Review how Agentforce Observability generates, clusters, and tags intents from closed agent sessions.
- **[Improve Agent Performance with Agent Optimizer in Observability (Beta)](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimization_agent_use.htm&release=264.0.0&type=5)**  
    Understand agent performance, identify high-impact problems, investigate their causes, and get suggestions for improving sessions in Agentforce Studio.
- **[Evaluate Agent Sessions with Scorers](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_scorers.htm&release=264.0.0&type=5)**  
    Scorers evaluate completed agent sessions for quality and business outcomes, using standard scorers or custom prompt templates.
- **[Understand Quality Score](https://help.salesforce.com/s/articleView?id=ai.generative_ai_understand_quality_score.htm&release=264.0.0&type=5)**  
    Quality Score is an out-of-the-box, LLM-based scorer in Agentforce Observability. It rates how well an agent's responses serve the user on a scale from 1 to 5, with 5 representing the highest score.
- **[Customize Observability Metrics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_observability_customization.htm&release=264.0.0&type=5)**  
    Customize Agentforce Observability to measure agent outcomes and behaviors that standard metrics don't fully represent. Customize scorers for business-specific outcomes, refine metric calculations in the Agent Analytics data model, and display the results in standard or custom dashboards.