---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36f989384f7307ed59462e41ae6b152a75cef9c817a9260e25b8c84880b1d3ac
title: Review Agent KPIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_agent_analytics_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b540e2ae3652225bdbfc55e5864dd176e20739381f5956bbf4fc0c40ba46b4c1
description: Review agent KPIs in the Agent Analytics dashboards in Agentforce Studio to see how your agents perform across sessions.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Review Agent KPIs

Review agent KPIs in the Agent Analytics dashboards in Agentforce Studio to see how your agents perform across sessions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agentforce Observability is available in Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Salesforce Foundations or <strong>Agentforce 1</strong> Edition. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agent Analytics and Agentforce Session Tracing are available in <strong>Government Cloud Plus</strong> and <strong>Government Cloud Plus Defense</strong>. For availability by feature, see <a href="https://help.salesforce.com/s/articleView?id=005390568&amp;type=1&amp;language=en_US" target="_blank">Agentforce in Government Cloud Available Products and Features</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Sandbox usage isn’t stored in the sandbox. For where those records are written and how to filter them, see [Troubleshoot Agent Analytics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_troubleshoot.htm&release=264.0.0&type=5 "Agentforce Observability brings Agent Analytics, sessions and intents, and session tracing together in one place. Use this page to fix missing dashboards, apps, permission sets, and data, resolve sandbox and consumption differences, and restore intent generation and clustering.").

Agent Analytics includes Service Agent Analytics and Employee Agent Analytics. Each app has an **Overview** tab and a **Performance Insights** tab.

1. In Agentforce Studio, select **Analytics**.
2. Under **Observe & Optimize**, select **Agent Analytics**.
3. Select the installed Service Agent Analytics app or Employee Agent Analytics app.
4. From the agent menu, select one agent or **All**.
    
    The metrics and charts refresh for that selection.
5. To review one conversation, select **Sessions & Intents** in the same section.
    
    On the session table, compare the intent summary, tags, and actions with what the customer needed. For filters, columns, and exports, see [Work with the Sessions and Intents Page](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_use.htm&release=264.0.0&type=5 "Go to the Sessions & Intents page to filter, analyze, and export session data for both voice and chat interactions.").

## Review Service Agent Analytics

Filter Service Agent Analytics, and then read the Overview and Performance Insights tabs.

1. Set the filters for agent, timeframe, channel, and modality.
2. Select **Overview** for summary KPIs, or **Performance Insights** for a breakdown by segment.

## Read the Service Agent Overview

Use the Overview tab to compare headline KPIs and trends for the agents and channels in the current filter.

1. Select **Overview**.
2. Compare the period-over-period change on the metric cards, and then read the trend and outcome charts.
3. Select **Metric Cards** or **Table View**.
    
    Metric Cards shows the KPIs as tiles. Table View shows the same KPIs in a compact table.
4. Select a category to load its KPIs and charts: **Effectiveness**, **Usage**, **Quality**, **Health**, **Trust**, or **Voice**.
    
    - **Effectiveness** shows outcome rates, including deflection, escalation, abandonment, engagement, and success.
    - **Usage** shows session and interaction volume.
    - **Quality** shows quality scores on a scale of 1 to 5.
    - **Health** shows errors and failed steps.
    - **Trust** shows Trust Layer evaluations.
    - **Voice** shows voice-call measures.

**Service Agent Overview**

![Overview tab showing effectiveness metrics, trends by agent, and session outcome bars.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_analytics_revised_dashboard.png)

On **Effectiveness**, read the trend for movement over time and the **Session Outcome** chart for how sessions ended. For how each rate is calculated, see [Agentforce Observability Measure Formulas](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_measure_formulas.htm&release=264.0.0&type=5 "These formulas show how Agentforce Observability calculates measures in the Agentforce Analytics Foundations semantic data model. Use them to understand the metrics available for reporting.").

## How Agent Analytics Selects a Session Outcome

Agent Analytics assigns one session outcome. It checks the conditions in order and stops at the first match.

Session Outcome Conditions  
| Session Outcome | Condition |
| --- | --- |
| Escalated | The session was transferred, it was idle for 24 hours and closed as a transfer, or the latest escalation score is true. |
| Unengaged | The session wasn’t escalated, and the customer didn’t send a message. |
| Deflected | The customer sent a message, and the large language model deflection score is 4 or 5. The request was mostly or fully resolved. |
| Abandoned | The deflection score is 3 or lower, or is missing, and the abandon score is true. |
| Not Resolved, Not Abandoned | The deflection score is 3 or lower, or is missing, and the abandon score is false or unsure. The request wasn’t resolved and wasn’t clearly abandoned. |
| Not Set | None of the preceding conditions matched. |

## Review Service Agent Performance Insights

Compare one metric across subagents, intents, or actions.

1. Select **Performance Insights**.
2. In **Breakdowns**, select **Subagents**, **Intents**, or **Actions**.
3. Select one segment, or select **All**.
4. In **Select Metric**, select the metric to compare.

**Performance Insights Breakdowns**

![Performance Insights with Subagents selected, session counts by subagent, and quality score bars.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_analytics_revised_insights.png)

For measure names, formulas, and Trust Layer or voice fields, see [Agentforce Observability Data Model](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agentforce_observability_data_model.htm&release=264.0.0&type=5 "Agent Analytics shows you calculated KPIs derived from raw session trace data and log data captured in Data 360. Use these metrics to discover and investigate signals in evals, session traces, intents, large language model (LLM) calls, feedback, and Trust Layer metrics.").

## Review the Employee Agent Analytics Dashboard

Open Employee Agent Analytics the same way you open Service Agent Analytics, and then filter to the employees you support.

Use **Overview** for headline KPIs and trends. Use **Performance Insights** for the same breakdowns as Service Agent Analytics. Set the agent, timeframe, and channel filters for the employee population you support. To measure adoption by employee, see [Customize Observability Metrics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_observability_customization.htm&release=264.0.0&type=5 "Customize Agentforce Observability to measure agent outcomes and behaviors that standard metrics don't fully represent. Customize scorers for business-specific outcomes, refine metric calculations in the Agent Analytics data model, and display the results in standard or custom dashboards.").

1. Under **Agent Performance Overview**, select a category: **Effectiveness**, **Usage**, **User Satisfaction**, **Quality**, **Health**, **Trust**, **Custom Scorers**, or **Consumption**.
    
    - **Effectiveness** shows **Engagement Rate**, **Escalation Rate**, and **Success Rate**.
    - **Usage** shows **Unique Sessions**, **Unique Interactions**, **Unique Users**, **Average Interactions**, and **Stickiness Rate**. Use them to see how many employees use the agent and how often. **Unique Users** shows reach. **Stickiness Rate** compares average daily active users with average monthly active users, so a low rate means that employees try the agent but don’t return. To see usage by employee, filter by agent and channel, or build a custom dashboard.
    - **User Satisfaction** shows **Positive User Feedback** and **Negative User Feedback**.
    - **Quality** shows **Average Quality Score**.
    - **Health** shows **Error Rate**, **Session Duration** (in seconds), and **Turn Completion Rate**.
    - **Trust** shows **Instruction Adherence Rate** and **Average Toxicity Score**.
    - **Custom Scorers** shows the results of your custom scorers. Select a measure and a dimension. See [Evaluate Agent Sessions with Scorers](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_scorers.htm&release=264.0.0&type=5 "Scorers evaluate completed agent sessions for quality and business outcomes, using standard scorers or custom prompt templates.").
    - **Consumption** shows **Consumed Flex Credits** and **Consumed Tokens**.
    
    For how the measures are calculated, see [Agentforce Observability Measure Formulas](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_measure_formulas.htm&release=264.0.0&type=5 "These formulas show how Agentforce Observability calculates measures in the Agentforce Analytics Foundations semantic data model. Use them to understand the metrics available for reporting."). Some dashboard labels differ from the measure names: **Error Rate** is Interaction Error Rate, **Instruction Adherence Rate** is High Adherence Response Rate, **Average Toxicity Score** is Average Agent Toxicity Score, and **Consumed Flex Credits** is Total Flex Credits.
    
    Employee Agent Analytics doesn’t include a Voice category or a Modality filter.
2. When you select **User Satisfaction**, open **Aggregated Satisfaction Metrics**, and then select **Positive User Feedback** or **Negative User Feedback**.
    
    Compare the cards and the trend across agents.

**Employee Agent Overview**

![Employee Agent Overview with User Satisfaction selected, feedback counts, and a positive feedback trend.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_analytics_revised_employee.png)

For measure definitions, see [Agentforce Observability Data Model](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agentforce_observability_data_model.htm&release=264.0.0&type=5 "Agent Analytics shows you calculated KPIs derived from raw session trace data and log data captured in Data 360. Use these metrics to discover and investigate signals in evals, session traces, intents, large language model (LLM) calls, feedback, and Trust Layer metrics.").