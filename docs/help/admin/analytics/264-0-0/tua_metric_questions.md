---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f200c087278e56093781827d6a4a61bf5f150de63e99f713192a60cdb5ea3fc
title: About Conversational Analytics in Tableau Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_metric_questions.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43285a7b79d298154bcfce4de19f61ad80b2be5860f2f0ec65be4620ed94f4ae
description: Tableau Agent with the Data Analysis subagent is a deeply integrated, intelligent layer for conversational analytics, built to meet business users where they work, across Tableau Next, Salesforce, and Slack. Ask Tableau Agent freeform questions about your data, and get answers in the form of rich text and visualizations, grounded in your organization's semantics and business logic.
products:
  - Tableau Next
release: "264"
---
# About Conversational Analytics in Tableau Agent

Tableau Agent with the Data Analysis subagent is a deeply integrated, intelligent layer for conversational analytics, built to meet business users where they work, across Tableau Next, Salesforce, and Slack. Ask Tableau Agent freeform questions about your data, and get answers in the form of rich text and visualizations, grounded in your organization's semantics and business logic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Starting in July '26, Agentforce for Analytics is now Tableau Agent in Tableau Next and Concierge: Analytics Q&A is now conversational analytics. As we transition to these new terms, you may see a mix of the new and old terms in our documentation.

When you have access to a Tableau Agent that has been set up for data analysis, you can explore data through natural conversation in the Agentforce panel. Ask questions about your data to get answers in the form of insights and relevant visualizations. For transparency, responses from the agent include the sources and reasoning used for analysis.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Analysts and Administrators: For information on how to plan, enable, and implement Tableau Agent with conversational analytics capabilities, see [Set Up Tableau Agent in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm&type=5&language=en_US), [Create a Tableau Agent for Conversational Analytics in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_data_analysis_subagent.htm&type=5&language=en_US), and [Plan Your Tableau Agent Implementation in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_ai_concierge_plan.htm&language=en_US).

When Agentforce isn't enabled, the metric details page uses the default insight exploration experience without the use of generative AI.

Conversational analytics are enabled in Tableau Agent through the Analytics and Visualization V2 template in Agentforce. This template includes the pre-built Data Analysis subagent with the default Analyze Data action to craft rich-text, natural language responses that directly answer your questions about data.

When Tableau Agent is enabled in Slack, you can use it to ask questions about shared Tableau Next metrics and dashboard data in that context. For more information, see [Ask Questions About Shared Metrics and Dashboards in Slack Using Tableau Agent](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_slack.htm&release=264.0.0&type=5 "When an agent based on the Analytics and Visualization template is installed and enabled in Slack, you can use Tableau Agent to ask questions and dive deeper into your shared Tableau Next metric and dashboard data.").

Tableau Agent requires that any semantic model it queries is enabled for use in Tableau Next. A Tableau Next user who has Semantic Model editing permission must enable the semantic model in the Analytics Agent Readiness dialog box. For more information, see [Enable Analytics Agent Readiness](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm&language=en_US) in Data 360 help.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Tableau Agent and the Agentforce platform are built on top of the [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&language=en_US) and inherit all of its security, governance, and trust capabilities. As you and other users interact with the analytics agent created for your Tableau Next org, no data or conversations are saved to the Large Language Model (LLM), and no customer data is ever used to train the model.

Trust is built into the experience by inviting thumbs-up or thumbs-down ratings and open feedback. These responses are used to improve the conversational experience. For more information, see [Trust and Agentforce](https://help.salesforce.com/s/articleView?id=ai.copilot_trust.htm&language=en_US).

.

## Capabilities of Tableau Agent with Data Analysis

Watch this 3-minute video to see how you can unlock enhanced conversational analytics with Tableau Agent in Tableau Next.

Conversational analytics in Tableau Agent provide advanced reasoning and a broad range of deep analysis.

- **Answer consistency and accuracy.** Agents produce reliable and reasonable responses across a variety of question types. In addition the agent enforces adherence to business context and guidance.
- **Advanced reasoning and narrative generation**. The agent provides informative narratives and rationale behind its conclusions to help you understand the reasoning behind an answer. Responses include useful observations and high-level insights in addition to answers to questions. As the agent thinks about your question, it provides transparent updates about its reasoning process.
- **Deep context and memory for multi-turn conversations**. Refine questions, refer to previous questions and answers in a session, or ask natural follow-up questions without having to remind the agent of the context. Conversations with the agent are accurate and effective because the agent remembers you asked and manages context in back-and-forth conversation.
- **Guided alternatives**. When the agent can't answer a question directly, it suggests alternative questions or directions to support further exploration.
- **Metadata awareness and discoverability**. Users can ask the agent "What questions can you answer?" or "How is the ACV metric defined?" to better understand what data is available and how to query it. Users can ask the agent what data objects, fields, metrics, dimensions, and semantic definitions are available in the data.
- **Support for multiple visualization types**. In addition to bar charts, line charts, and table charts, the agent supports donut charts, scatter plots, and heatmaps. Users can ask to change an existing visualization type for quick exploration of the same data through different perspectives without needing to re-ask a question.
- **Support for a variety of question types**. The agent seamlessly handles advanced queries, including period-over-period, trend analysis, top drivers, and distribution and statistical correlation. For a full list of the types of questions you can ask Tableau Agent with Data Analysis, see [Supported Questions and Surfaces for Tableau Agent](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_surfaces_questions.htm&language=en_US).

## How Tableau Agent Queries Data

Tableau Agent uses a single semantic query path for questions. Semantic queries interact with the underlying semantic model dynamically, allowing for custom breakdowns, entity comparisons, and deeper exploration. Tableau Agent generates and runs a semantic query against the underlying semantic model of an associated metric or dashboard. It synthesizes the query output data to create a textual answer and creates a visualization based on the semantic query.

Tableau Agent with the Data Analysis subagent:

- Answers questions in a session using the underlying data from the semantic model as a grounded source to query against and analyze.
- Clarifies intent when it encounters complexity or ambiguity in a question to provide a better, more accurate response.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Admins can create fallback lists of semantic models per agent for scenarios where the semantic context isn't clear. For more information, see [Set Up Agent Scoping in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agent_scoping.htm&language=en_US)

- **[Plan Your Tableau Agent Implementation for Conversational Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_ai_concierge_plan.htm&release=264.0.0&type=5)**  
    As an analyst implementing Tableau Agent in Tableau Next, you play an integral role in getting the agent to work well for your organization. Successfully enabling conversational analytics in Tableau Next includes five major phases.
- **[Ask Questions with Tableau Agent in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa.htm&release=264.0.0&type=5)**  
    When Tableau Agent with Data Analysis is enabled in Tableau Next, you can ask questions to explore your data. When Tableau Agent is enabled in Slack, you can use it to ask questions about shared Tableau Next metric and dashboard data in that context.
- **[Supported Questions and Surfaces for Tableau Agent with Data Analysis](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_surfaces_questions.htm&release=264.0.0&type=5)**  
    You can use Tableau Agent to ask questions about your data across Tableau Next, Salesforce, and Slack. This topic lists the types of questions, surfaces, and contexts where Tableau Agent with Data Analysis is currently supported.
- **[Limitations for Conversational Analytics in Tableau Agent](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_limitations.htm&release=264.0.0&type=5)**  
    In Tableau Next, agents enabled for conversational analytics have the following limitations related to questions and responses. Conversational analytics are available in agents based on the Analytics and Visualization template with the Data Analysis subagent in Tableau Next.
- **[Tips for Improving Performance in Tableau Agent with Data Analysis](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_bp.htm&release=264.0.0&type=5)**  
    Multiple factors can affect performance in Tableau Agent in Tableau Next. This topic lists tips for improving query performance when asking questions in Tableau Agent with Data Analysis.
- **[Create a Tableau Agent for Conversational Analytics in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_data_analysis_subagent.htm&release=264.0.0&type=5)**  
    The Analytics and Visualization V2 template and its Data Analysis subagent enables conversational analytics in Tableau Agent.

#### See Also

- [Plan Your Tableau Agent Implementation for Conversational Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_ai_concierge_plan.htm&release=264.0.0&type=5 "As an analyst implementing Tableau Agent in Tableau Next, you play an integral role in getting the agent to work well for your organization. Successfully enabling conversational analytics in Tableau Next includes five major phases.")
- [Set Up Tableau Agent in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm&release=264.0.0&type=5 "Configure users, turn on organization features, and create and activate an agent for analytics and visualizations in Tableau Next.")
- [Enable Tableau Agent in Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_conciergeqa_slack.htm&release=264.0.0&type=5 "When enabled, your users can open Tableau Agent in Slack. They can then ask questions in context about metrics and dashboards that have been shared to Slack from Tableau Next. The agent runs a query allowed based on the user's permissions, and analyzes questions based on the data for the metric and the semantic model enabled for the agent in Tableau Next.")
- [Ask Questions About Shared Metrics and Dashboards in Slack Using Tableau Agent](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_slack.htm&release=264.0.0&type=5 "When an agent based on the Analytics and Visualization template is installed and enabled in Slack, you can use Tableau Agent to ask questions and dive deeper into your shared Tableau Next metric and dashboard data.")
- [Billing Considerations for Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_usage_types.htm&language=en_US)
- [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&language=en_US)