---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47419cc34557ec7808eacfd3aedf30889cf8ae3f9eab161d89a2a674a76effa1
title: Understand Session Outcomes and Outcome Rates in Agent Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_agent_analytics_outcome_rates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_outcome_rates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3fd8bd555c0e49a41b43968417e6cfb2a3f534c1067f1568c5237f231d75817
description: Agent Analytics assigns each session one outcome, and then uses the outcomes to calculate the Escalation Rate, Deflection Rate, and Abandon Rate. Use the outcomes and rates to see how well your agents resolve customer requests and where to improve them.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Understand Session Outcomes and Outcome Rates in Agent Analytics

Agent Analytics assigns each session one outcome, and then uses the outcomes to calculate the Escalation Rate, Deflection Rate, and Abandon Rate. Use the outcomes and rates to see how well your agents resolve customer requests and where to improve them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agentforce Observability is available in Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Salesforce Foundations or <strong>Agentforce 1</strong> Edition. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agent Analytics and Agentforce Session Tracing are available in <strong>Government Cloud Plus</strong> and <strong>Government Cloud Plus Defense</strong>. For availability by feature, see <a href="https://help.salesforce.com/s/articleView?id=005390568&amp;type=1&amp;language=en_US" target="_blank">Agentforce in Government Cloud Available Products and Features</a>.</td></tr></tbody></table>

## How Agent Analytics Assigns a Session Outcome

Agent Analytics checks each session against these conditions in order and assigns the first outcome that matches. Large language model (LLM) scorers write the escalation, deflection, and abandon scores from the session transcript, and Agent Analytics uses the latest score. For details, see [Evaluate Agent Sessions with Scorers](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_scorers.htm&release=264.0.0&type=5 "Scorers evaluate completed agent sessions for quality and business outcomes, using standard scorers or custom prompt templates.").

Session Outcomes   
| Session Outcome | Condition | What to Do with It |
| --- | --- | --- |
| Escalated | The agent transferred the session, the session closed as a transfer after 24 hours of inactivity. | Review the topics and actions that lead to transfers. Add instructions or actions so the agent can handle the request. |
| Unengaged | The session wasn't escalated, and the customer didn't send a message. | Nothing to fix in the agent's answers. If you see many, check the entry point, such as a chat window that opens automatically. |
| Deflected | The customer sent a message, and the deflection score is 4 or 5. The score ranks from 0 to 5 how fully the agent resolved the customer's main request. | Use these sessions as examples of what works. |
| Abandoned | The deflection score is 3 or lower or is missing, and the abandon score is `true`. The agent didn't address the request, or the customer stopped replying after the agent offered to escalate. | Open the sessions to find where customers dropped off, and then revise the agent's instructions, topics, or actions. |
| Not Resolved, Not Abandoned | The deflection score is 3 or lower or is missing, and the abandon score is `false` or `unsure`. | Review a sample of these sessions. They often show partial answers or unclear requests. |
| Not Set | None of the preceding conditions matched. | If you see many, check that scorers are running. See [Troubleshoot Agentforce Observability](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_troubleshoot.htm&release=264.0.0&type=5 "Agentforce Observability brings Agent Analytics, sessions and intents, and session tracing together in one place. Use this page to fix missing dashboards, apps, permission sets, and data, resolve sandbox and consumption differences, and restore intent generation and clustering."). |

## How Agent Analytics Calculates the Outcome Rates

Each rate is the number of sessions with that outcome divided by the number of engaged sessions. A session is engaged when the customer sent at least one message, so unengaged sessions don't lower the Deflection Rate or raise the Abandon Rate.

Outcome Rates  
| Rate | How to Read It |
| --- | --- |
| Escalation Rate | The share of engaged sessions that needed a person. A rising rate can mean new request types that the agent isn't set up to handle. |
| Deflection Rate | The share of engaged sessions that the agent resolved on its own. A falling rate can mean gaps in knowledge or actions. |
| Abandon Rate | The share of engaged sessions where the request went unaddressed. A rising rate can mean the agent is misunderstanding requests or giving answers that don't help. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note

The Effectiveness category in Employee Agent Analytics shows Engagement Rate, Escalation Rate, and Success Rate.

The three rates usually add up to less than 100%. Engaged sessions that end as Not Resolved, Not Abandoned, or Not Set are in the denominator but not in any of the three rates.

## Use the Outcomes and Rates to Improve Your Agent

1. On the **Effectiveness** category, compare the rates with the previous period, and then use the Session Outcome chart to see which outcome changed.
2. On **Performance Insights**, break the rate down by subagent, intent, or action to find where it changed.
3. On **Sessions & Intents**, filter to that outcome, and read a sample of transcripts. For details, see [Work with the Sessions and Intents Page](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_use.htm&release=264.0.0&type=5 "Go to the Sessions & Intents page to filter, analyze, and export session data for both voice and chat interactions.").
4. Update the agent's instructions, topics, or actions, and then compare the rates after the change.

## Formulas Behind the Outcomes and Rates

These calculated fields in the Agentforce Analytics Foundations semantic data model produce the outcomes and rates. For the status fields that Session Outcome reads, see [Agentforce Observability Dimension Formulas](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_dimension_formulas.htm&release=264.0.0&type=5 "These formulas show how Agentforce Observability calculates dimensions in the Agentforce Analytics Foundations semantic data model. Use them to understand the fields available for reporting."). For all measures, see [Agentforce Observability Measure Formulas](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_measure_formulas.htm&release=264.0.0&type=5 "These formulas show how Agentforce Observability calculates measures in the Agentforce Analytics Foundations semantic data model. Use them to understand the metrics available for reporting.").

**Session Outcome:**

```
IF IFNULL([Escalation_Status_clc], FALSE) THEN 'Escalated'
ELSEIF [Engagement_Status_clc] = FALSE THEN 'Unengaged'
ELSEIF IFNULL([Deflection_Status_clc], FALSE) THEN 'Deflected'
ELSEIF IFNULL([Abandonment_Status_clc], FALSE) THEN 'Abandoned'
ELSEIF IFNULL([Is_Session_Ambiguous_clc], FALSE) THEN 'Not Resolved, Not Abandoned'
ELSE 'Not set'
END
```

**Engaged Sessions** (the denominator for the three rates):

```
COUNTD(IF [Engagement_Status_clc] THEN [AI_Agent_Interaction].[AI_Agent_Session] END)
```

**Outcome rates:**

```
Escalation Rate = [Escalated_Sessions_clc] / [Engaged_Sessions_clc]
Deflection Rate = [Deflected_Sessions_clc] / [Engaged_Sessions_clc]
Abandon Rate    = [Abandoned_Sessions_clc] / [Engaged_Sessions_clc]
```

## Change How Outcomes and Rates Are Calculated

If the standard definitions don't match your business, edit the calculated fields in the semantic data model. Make related changes together, or the same session can match two outcomes.

- **Deflection and abandonment cutoff:** Edit Deflection Status, and then edit Abandon Status so that its deflection score test stays the opposite of the new cutoff.
- **Transfer rule:** Edit Escalation Status to change the step names or the inactivity window, or to remove the escalation score condition.
- **Sessions included in the rates:** Edit Engagement Status. The rates use Engagement Status, not Is Interaction Engaged.
- **Outcome order or labels:** Edit Session Outcome. The first matching condition wins. Keep the labels the same as the labels that your dashboards and filters use.

After you save a change, check one session whose score you know. For the general process, see [Customize the Data Model](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agentforce_observability_data_model_customize.htm&release=264.0.0&type=5 "Edit the Service Agent Analytics Extension SDM or Employee Agent Analytics Extension SDM to adapt the standard Agentforce Observability semantic data model to your business process.").