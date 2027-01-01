---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e3b36108db92f4fe56624ad11989c3f97edd98db1f417f9d8887629a01813e6
title: Customize Observability Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_agent_observability_customization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_observability_customization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13dc1fccd3b80047b2d5274d261f39f1ba08c40cbf796ac9e28a7dad9fa6df69
description: Customize Agentforce Observability to measure agent outcomes and behaviors that standard metrics don't fully represent. Customize scorers for business-specific outcomes, refine metric calculations in the Agent Analytics data model, and display the results in standard or custom dashboards.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Customize Observability Metrics

Customize Agentforce Observability to measure agent outcomes and behaviors that standard metrics don't fully represent. Customize scorers for business-specific outcomes, refine metric calculations in the Agent Analytics data model, and display the results in standard or custom dashboards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agentforce Observability is available in Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Salesforce Foundations or <strong>Agentforce 1</strong> Edition. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agent Analytics and Agentforce Session Tracing are available in <strong>Government Cloud Plus</strong> and <strong>Government Cloud Plus Defense</strong>. For availability by feature, see <a href="https://help.salesforce.com/s/articleView?id=005390568&amp;type=1&amp;language=en_US" target="_blank">Agentforce in Government Cloud Available Products and Features</a>.</td></tr></tbody></table>

## Permissions Required

Make sure that Agent Analytics is set up for your agent. To activate a scorer for an agent, assign the **Activate Agentforce Scorer** permission set. A Tableau Next Creator permission set is required to clone or modify dashboards and to edit the analytics semantic models. Users with viewer-level access can view standard dashboards or query the analytics semantic data models, but they can't modify them. Tableau Next Creator is bundled with Agentforce 1 Edition, and customization isn't included in every edition. See [Set Up Agentforce Observability](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_setup.htm&release=264.0.0&type=5 "Turn on Agentforce Session Tracing, install Agent Analytics, and then turn on optional features only when you need them.").

## Getting Started

Watch [Define Custom Metrics for Agentforce Agents (English only)](https://salesforce.vidyard.com/watch/RRPtmzsLBpAxTYUxUYFmpu) for examples of tailoring metrics to your business goals.

[](https://salesforce.vidyard.com/watch/RRPtmzsLBpAxTYUxUYFmpu)

[![Define Custom Metrics for Agentforce Agents video, from the semantic model through the finished dashboards.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/video_thumbnail_custom_metrics.png)](https://salesforce.vidyard.com/watch/RRPtmzsLBpAxTYUxUYFmpu)

[](https://salesforce.vidyard.com/watch/RRPtmzsLBpAxTYUxUYFmpu)

Before creating a custom metric:

- Review the standard success, deflection, escalation, abandonment, latency, quality, and satisfaction metrics to determine whether they answer your business question.
- Identify the business context missing from the standard definition, such as whether the agent created a support case, scheduled an appointment, or canceled an order.
- Choose where to measure the result. Use the most specific level (Session, Intent) that represents the event, and combine the results for reporting.
- Confirm that the required session fields, scorer outputs, action results, or related business records are captured consistently. A custom metric is reliable only when its source data is available and accurate.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Adapt the names and formulas in this example to your data model, scorer criteria, and reporting requirements.

## Example: Add Case Creation Information for the Escalation Rate Metric

Suppose your AI service agent sometimes creates a support case instead of transferring the conversation to a human. If the standard escalation calculation doesn't treat case creation as an escalation, the reported escalation rate can be lower than the rate your business expects.

This example uses a large language model (LLM) Case Creation scorer that reads the transcript between an AI agent and a customer. It returns TRUE when the agent created a support case, FALSE when it didn't, and Unsure when the result is ambiguous.

## Create a Custom Scorer in Testing Center

In Agentforce Studio, create and publish the **Case Creation** scorer in **Testing Center**. For instructions, see [Create Custom Evaluations](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_custom_evaluations.htm&release=264.0.0&type=5 "Custom scorers evaluate AI agent sessions against specific criteria that you define, like tone, brand voice, or business outcomes. Use them alongside default scorers to get a complete picture of agent performance.").

## Refine and Adjust Your Metrics in the Data Model

After the scorer runs, its output is added to the Agentforce Analytics data model. Open the Semantic Model Builder for the **Service Agent Analytics Extension SDM** to relate the scorer results to session data and extend the escalation metric.

For a full reference of what the semantic data model contains by default, see [Agentforce Observability Data Model](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agentforce_observability_data_model.htm&release=264.0.0&type=5 "Agent Analytics shows you calculated KPIs derived from raw session trace data and log data captured in Data 360. Use these metrics to discover and investigate signals in evals, session traces, intents, large language model (LLM) calls, feedback, and Trust Layer metrics.").

Open Semantic Model Builder.

**Service Agent Analytics Semantic Data Model**

![Semantic Model Builder showing Service Agent Analytics semantic data model objects and the AI Agent Session graph.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_analytics_customization_semantic_model.png)

Open Semantic Model Builder and select **Service Agent Analytics Extension SDM**. The extension inherits the standard Service Agent Analytics model and lets you override inherited calculated fields without rebuilding the model.

The builder organizes the model into Metrics, Calculated Fields, Parameters, Logical Views, and Data Objects. To investigate an anomaly in Escalation Rate, use these model elements:

- **AI Agent Session** supplies the session identifier.
- **AI Agent Session Tag Association** is a logical view that presents session-level scorer tags and their definitions together.
- **Escalation Status** is the Boolean calculated field that classifies each session.
- **Escalated Sessions** identifies session IDs where **Escalation Status** is true.
- **Escalation Rate** calculates the number of Escalated Sessions divided by Unique Sessions.

Create a session-level case creation field.

Create a session-level Boolean calculated field for case creation. The field must return one value per session:

- TRUE when the latest Case Creation result is TRUE.
- FALSE when the latest result is FALSE.
- FALSE or null for an Unsure, missing, or malformed result.

Set the result at the **AI Agent Session** level and join the **AI Agent Session Tag Association**. Check that:

- The session tag's Source Tag Reference equals the scorer API name, such as `case_creation`.
- **Is Latest Session Scorer** is true, so that the calculation uses only the most recent scorer result.
- The AI Agent Tag Value resolves to true, false, or your selected fallback.

Adapt this formula. Insert mapped fields from the builder so that their exact names match your semantic data model.

```javascript
{ FIXED [AI_Agent_Session].[AI_Agent_Session_Id] :
    MAX(
        IF CONTAINS(
               LOWER([AI_Agent_Session_Tag_Association_lv]
                     .[AI_Agent_Tag_Definition2_Source_Tag_Reference]),
               'case_creation'
           )
           AND [Is_Latest_Session_Scorer_clc] = TRUE
        THEN
            UPPER([AI_Agent_Session_Tag_Association_lv]
                  .[AI_Agent_Tag2_Value]) = 'TRUE'
        ELSE FALSE
        END
    )
 }
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Use an exact Source Tag Reference comparison instead of `CONTAINS` when test results show a stable exact value. Although `CONTAINS` is useful for discovery, an exact match is safer for a published calculation because it prevents similarly named scorers from being included.

## Test and Validate the Revised Metric

Test the calculated field by adding the AI Agent Session ID and the new calculated field to the semantic query. Filter the query on the AI Agent Session Tag Association for the scorer tag.

**Filter the Semantic Query for the Scorer Tag**

![Semantic Model Builder test panel with a semantic query filtered for the Case Creation scorer tag.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_analytics_customization_semantic_query.png)

## View the Revised Metric in Agent Analytics

In Agentforce Studio, go to **Analytics** | **Service Agent Analytics**. Under **Observe & Optimize**, the Agent Performance dashboard shows the Deflection, Escalation, Abandonment, Engagement, and Success effectiveness metrics. Filter by agent, time frame, channel, and modality to scope the view, and switch between **Metrics Card** and **Table View**.

Because you extended the metric that the standard dashboard already uses, the existing Escalation visualization reflects the revised definition. You don't need to build a new visualization.

**Revised Metric in the Agent Performance Dashboard**

![Service Agent Analytics Agent Performance dashboard showing the published effectiveness metrics.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_analytics_customization_dashboard.png)

Validate the updated metric.

Compare the revised escalation rate against a known set of sessions. Confirm that:

- A transferred or otherwise escalated session counts as escalated.
- A session in which the agent creates a case counts as escalated.
- A session with neither event doesn't count as escalated.
- A session in which both events occur counts only once.

## Example: Build an Employee Agent User Adoption Dashboard

Suppose that you want to measure Employee Agent adoption by tracking each employee's agent usage and the user's sentiment score. Connect Salesforce user data to agent session data, create a sentiment metric, and display the results in a custom dashboard.

This example uses a custom user sentiment scorer that returns a numeric sentiment score for each session. Create and activate the scorer before you add its result to the semantic data model. For instructions and sample prompts, see [Custom Scorer Prompt Examples](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_scorer_examples.htm&release=264.0.0&type=5 "Use basic and advanced prompt examples to create custom scorers for common evaluation patterns.").

## Sync and Add the User Object

- In Data 360, sync the Salesforce **User** object to create a data lake object (DLO).
- In Agentforce Studio, go to **Analytics** | **Employee Agent Analytics**.
- Select the settings icon, and then select **Edit Data Model**. Open the **Employee Agent Analytics Extension SDM**.
- Add the synced **User** object to the semantic model and include the fields that you want to analyze.

**Add the User Object to the Semantic Model**

![Select Data Objects for Semantic Model dialog with the User object and all of its fields selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_analytics_customization_user_object.jpg)

## Relate Users to Agent Sessions

- In Semantic Model Builder, select **Add Relationship**.
- Relate the **User** object to **AI Agent Session Participant** with a one-to-one relationship.
- Map **User ID** from the User object to **Participant** from AI Agent Session Participant, and apply the relationship.
- Test the relationship with a semantic query that includes **Full Name** from the User object and **Unique Sessions** from the session data. Employee names and session counts in the results confirm that the relationship works.

## Create and Test the Sentiment Metric

- Create a calculated measure named **Sentiment Score** that averages the output of the user sentiment scorer.
- Test the calculated measure with a semantic query. Use **Full Name** as the dimension and **Sentiment Score** as the measure. Confirm that the preview shows a sentiment score for each employee.
- Create a metric named **Sentiment Score** and map it to the calculated measure.
- Set **AI Agent Session Start Timestamp** as the time dimension, and save the metric.

## Build the User Adoption Dashboard

- Return to Employee Agent Analytics, select the settings icon, and then select **Manage Dashboards**.
- Create a blank dashboard named **User Adoption Dashboard**.
- Add the **Sentiment Score** metric to show the average sentiment score.
- Add a horizontal bar chart named **Sentiment by User**. Use Employee Agent Analytics Extension SDM as the data source, **Full Name** for rows, and **Sentiment Score** for columns.
- Add another horizontal bar chart with **Full Name** for rows and **Unique Sessions** for columns to show agent usage by employee.
- Add a date filter that uses **AI Agent Session Start Timestamp**.
- Preview and save the dashboard. Return to the Analytics page and select **User Adoption Dashboard** from the dashboard menu.

**Employee Agent User Adoption Dashboard**

![User Adoption Dashboard showing average sentiment score, sentiment by employee, unique sessions by employee, and a date filter.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_analytics_customization_user_adoption.jpg)