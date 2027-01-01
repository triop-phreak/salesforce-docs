---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b256781feef2a28381c21e12c282c23ba4a843dcb6d12bd33c8c6df4f560a730
title: How Intent Generation and Clustering Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_optimize_intent_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_intent_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30c0f605fb8f566b921636bd80e7ea77a16b6d07be47a446be43ca22e4b76829
description: Review how Agentforce Observability generates, clusters, and tags intents from closed agent sessions.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# How Intent Generation and Clustering Works

Review how Agentforce Observability generates, clusters, and tags intents from closed agent sessions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agentforce Observability is available in Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Salesforce Foundations or <strong>Agentforce 1</strong> Edition. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agent Analytics and Agentforce Session Tracing are available in <strong>Government Cloud Plus</strong> and <strong>Government Cloud Plus Defense</strong>. For availability by feature, see <a href="https://help.salesforce.com/s/articleView?id=005390568&amp;type=1&amp;language=en_US" target="_blank">Agentforce in Government Cloud Available Products and Features</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88675e86">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88675e86 ">To access and view Sessions &amp; Intents</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88675e86 "><strong class="uicontrol">Access Agentforce Optimization</strong> and <strong class="uicontrol">Data Cloud
              User</strong></td>

        </tr>
      </tbody>
    </table>

Intents are the interactions in a session that address one user request. Use intents to see what users ask and how the agent responds. For generation and clustering problems, see [Troubleshoot Agentforce Observability](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_troubleshoot.htm&release=264.0.0&type=5 "Agentforce Observability brings Agent Analytics, sessions and intents, and session tracing together in one place. Use this page to fix missing dashboards, apps, permission sets, and data, resolve sandbox and consumption differences, and restore intent generation and clustering.").

Session counts in the Session Tracing Data Model (STDM) and MessagingSession can differ because each system defines a session differently. STDM records a session for each agent invocation. MessagingSession keeps persistent context for returning authenticated users.

## Intent Analysis and Clustering

The intent pipeline derives intents from closed sessions. The clustering pipeline then groups intents that express similar user goals so you can analyze patterns by tag.

The clustering pipeline creates a cluster only when at least 10 intents are similar in meaning. Smaller groups don't become a cluster and don't receive a tag. Clustering evaluates intents from about the last month of data and runs about once a week. An intent that isn't tagged in one run can be evaluated again in later weekly runs. If it still doesn't join a qualifying cluster, it stays untagged.

The session trace lists only tagged intents. An untagged intent doesn't appear in the session trace, even when the session has an intent. If an intent is missing from the session trace, it can be untagged. See [Troubleshoot Agentforce Observability](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_troubleshoot.htm&release=264.0.0&type=5 "Agentforce Observability brings Agent Analytics, sessions and intents, and session tracing together in one place. Use this page to fix missing dashboards, apps, permission sets, and data, resolve sandbox and consumption differences, and restore intent generation and clustering.").

## Intent Analysis Lifecycle

After you turn on Agentforce Observability, new sessions are recorded, processed by scheduled pipelines, and turned into insights.

- If STDM was already turned on, the first pipeline run generates insights for intents from the last 30 days. Later runs use data from the last 7 days.
- If STDM isn't turned on yet, insights start when you turn it on.

## Intent Pipeline

Analysis starts when a session closes, or when the system treats the session as closed after inactivity. A session is closed when it ends, or after 3 hours of inactivity. The pipeline starts at that point.

  
| Trigger | Description | Timing |
| --- | --- | --- |
| Explicit close | A user or the system closes the session | Immediate |
| Assumed close (inactivity timeout) | The session is treated as closed after 3 hours of inactivity | After 3 hours |

## Intent Scheduler and Pipeline Execution

The intent scheduler runs every 3 hours and decides whether the pipeline processes one session or a batch of sessions.

 
| Setting | Value |
| --- | --- |
| Scheduler frequency | Every 3 hours |
| Typical duration | 4 to 5 hours |
| Maximum duration | 24 hours |

## Intent Clustering Trigger

After the intent pipeline generates intents, clustering waits 12 hours. The wait gives more sessions time to accumulate intents. A cluster still requires at least 10 semantically similar intents.

 
| Trigger | Description |
| --- | --- |
| First successful intent pipeline run | The intent pipeline completes its first run and generates intents |

The clustering pipeline groups intents by shared user objective across sessions. Duration can take up to 24 hours. The system counts sessions that already have intents. When conversation volume is low, clustering doesn't run until more sessions are available.

When there aren't enough sessions, the system waits for more sessions to accumulate intents before it tries clustering again.

 
| Setting | Value |
| --- | --- |
| Maximum duration | Up to 24 hours |
| Typical sessions for intent generation | 5 to 7 sessions |
| Sessions required before clustering | 50 sessions with intents |
| Minimum intents per cluster | 10 semantically similar intents |
| Clustering evaluation window | About the last month of intents |
| Clustering cadence | About once a week |
| Intents outside a qualifying cluster | No cluster tag. The intent doesn't appear in the session trace until it has a tag. Later weekly runs can assign a tag. If the intent never joins a cluster, it stays untagged. |
| Insufficient data | The system waits for more session intents |

## Timing and Latency

Use these timings to tell when intents and clusters become available.

  
| Component | Duration | Notes |
| --- | --- | --- |
| Session close detection | Immediate to 3 hours | Explicit close, or assumed close after inactivity |
| Intent scheduler cycle | Every 3 hours | Longest wait before the first evaluation |
| Intent pipeline duration | 4 to 24 hours | Typical duration is 4 to 5 hours. Maximum duration is 24 hours. |
| Clustering pipeline duration | Up to 24 hours | Varies by data volume and complexity |

## Review Intents and Submit Feedback

Use a feedback template to review an intent, or define an intent-level template when none of the available templates fit.

Feedback templates specify the information that reviewers enter, such as predefined labels, a true-or-false value, free text, a number, a date, or a URL. Submitted feedback appears in intent details and can be displayed and filtered in the Sessions & Intents table.

These examples show common feedback templates.

- User sentiment. Predefined labels: Positive, Neutral, Negative.
- Inaccurate response. Boolean: True, False.
- Helpfulness. Number: 1 through 5.

To evaluate a whole session, open the session overview and select **Submit Feedback** in **Evaluations**. Complete a session-level feedback template. If none of the templates fit, define a feedback template with **Session** as its input level.

1. From **Sessions & Intents**, open a session.
2. Select an intent in the session log.
    
    **Intent Details**
    
    ![Intent details for a cancellation request show the intent's quality, user feedback, triggered topics and actions, existing evaluations, and a Submit Feedback button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_optimization_intent_level_feedback_2.png)
    
    The intent details show its tag, quality score, user feedback, triggered topics and actions, and existing evaluations.
3. In **Evaluations**, select **Submit Feedback**.
    
    **Intent Feedback**
    
    ![The Intent Feedback panel includes feedback fields, an option to add reasoning, a link to define an intent-level feedback template, and controls to save the feedback.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_optimization_intent_level_feedback_3.png)
    
    The **Intent Feedback** panel opens with the available intent-level feedback templates.
4. Enter the requested feedback.
5. Select **Save**.
6. To open another intent, select **Save & Review Next Intent**.
7. If an appropriate template isn't available, select **Define a Feedback Template (Intent Level)**.
    
    **Define a Feedback Template**
    
    ![The Define a Feedback Template window includes the feedback template name, agent, intent input level, data type, and save controls.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_optimization_intent_level_feedback.png)
    
    The **Define a Feedback Template** window opens with **Intent** selected as the input level.
8. Enter a **Feedback Template Name**.
9. Select a **Data Type**.
10. Configure the values required for that data type.
11. Select **Save and Close**.
12. To define another template, select **Save and Create Another Template**.