---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7e59ad471edc690ee1c37344d845e41694d211fb36276be13428481de2be604
title: Set Up Tableau Next Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_admin_feature_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_admin_feature_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 308e2379426fe96e521d68abc3fa9590ba847e39bb5eab8818d22ac73226f082
description: Activate and configure additional Tableau Next functionality. Connect Slack, turn on Metric Insight Summaries, and control other capabilities.
products:
  - Tableau Next
release: "264"
---
# Set Up Tableau Next Features

Activate and configure additional Tableau Next functionality. Connect Slack, turn on Metric Insight Summaries, and control other capabilities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

- **[Enable Slack for Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm&release=264.0.0&type=5)**  
    When enabled, users can share Tableau Next links in Slack with a preview of the metric. After an admin Connects Salesforce and Slack, previews sent in Slack are displayed according to the senders’ permission access that is governed by Tableau Next. And this seamless integration between Slack and Tableau Next requires no additional apps. From Slack or Tableau Next, users can view related conversations that they have access to about Tableau Next analytics that have been shared in Slack.
- **[Enable Tableau Agent in Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_conciergeqa_slack.htm&release=264.0.0&type=5)**  
    When enabled, your users can open Tableau Agent in Slack. They can then ask questions in context about metrics and dashboards that have been shared to Slack from Tableau Next. The agent runs a query allowed based on the user's permissions, and analyzes questions based on the data for the metric and the semantic model enabled for the agent in Tableau Next.
- **[Get Trusted Answers in Slack with the Tableau Next Model Context Protocol (MCP)](https://help.salesforce.com/s/articleView?id=analytics.tua_slack_mcp.htm&release=264.0.0&type=5)**  
    Connect the Tableau Next Model Context Protocol (MCP) directly to Slackbot. Then, ask Slackbot about your data in plain language. Tableau Next MCP is grounded in your context and data, so you can ask follow-up questions and take action with Slackbot across Salesforce records, Slack messages, and Slack canvases, or any other tools connected to Slackbot via MCP.
- **[Enable Metric Insight Summaries in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm&release=264.0.0&type=5)**  
    Tableau Metric Insight Summaries give users a personalized overview of the most important insights from the metrics that they care about. The Metric Insight Summaries feature is built natively into Tableau Next and is independent of the Agentforce platform. The summary is generated based on the metrics that a user follows and is displayed on the Following page in Tableau Next. Only users with permission can access the metric summaries.
- **[Manage Embedding Authentication with External Client Apps](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_manage_external_client_app.htm&release=264.0.0&type=5)**  
    Create and manage External Client Apps (ECA) directly from the Tableau Next Administration menu. ECAs are packageable frameworks used to enable a third-party app to integrate with Salesforce using APIs and security protocols.
- **[Enable Beta Connectors in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_beta_cx.htm&release=264.0.0&type=5)**  
    Enabling Tableau Next beta connectors allow your analysts to create connections using beta data connectors. As an admin, use this process to enable all beta connectors for your organization.
- **[Tableau Next Exploratory Org](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_personal_prod_org.htm&release=264.0.0&type=5)**  
    Tableau Next includes the Exploratory Org, an isolated environment designed to provide analysts with self-service capabilities.
- **[Enable Semantics AI in Tableau Next (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_semantics_ai.htm&release=264.0.0&type=5)**  
    Use Semantics AI to generate calculated fields and to suggest relationships.
- **[Set Up Agent Scoping for Tableau Agent in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agent_scoping.htm&release=264.0.0&type=5)**  
    Agent Scoping defines the list of semantic models that Tableau Agent can search when a user asks a question in a agent with no clear context. For example, the agent may lack context when it's used in Slack or when it's embedded in a page without Tableau Next assets such as a metric or dashboard.
- **[Select a Model Response Type for Tableau Agent](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_agent_settings_model_response.htm&release=264.0.0&type=5)**  
    Admins can select an LLM model response setting for each agent using Agent Settings in Tableau Next. Applies to agents based on the Analytics and Visualization template or a custom agent that uses the Data Analysis subagent.
- **[Enable Q&A Calibration for Tableau Agent](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_qa_calibration.htm&release=264.0.0&type=5)**  
    When Q&A Calibration is enabled in Tableau Next, analysts can test, calibrate, and improve responses to questions in Tableau Agent with conversational analytics.
- **[Enable Tableau Next Auditing (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_auditing.htm&release=264.0.0&type=5)**  
    Track and analyze user interactions with Tableau Next Auditing. Turn on Auditing to collect interaction events in the AnalyticsUserActivityEvent object.