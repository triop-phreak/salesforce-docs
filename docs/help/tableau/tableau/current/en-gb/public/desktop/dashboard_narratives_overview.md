---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5fbf2d81cbad07c190ce3d735cfdbec18ea5c5c0385c98d801680ee192c5edc7
title: Tableau Agent in Dashboards
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/dashboard_narratives_overview.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/dashboard_narratives_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fef723163c05f90f40acf370797ab04bb5bfa8ae77e7f38d0703da92222d6f00
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Tableau Agent in Dashboards

**Note**: Tableau Agent in Dashboards is available in Tableau Server version 2026.3 and later. If you are connecting to your LLM provider using a custom gateway with OAuth authentication, Tableau Agent in Dashboards isn’t supported. To use Tableau Agent in Dashboards with Tableau Server you must opt into the Beta. For more information, see [Turn on AI in our Tableau Server Site](https://help.tableau.com/current/server/en-gb/sites_gai_server.htm).

As a data analyst, you work hard to put together dashboards for business users to help them find data insights fast to take action on the things that matter most. However, it can take time for these consumers to find the right insights, go through the dashboard to find the right data to focus on or even know if this dashboard is meant for them.

In addition, they might have questions or want to dive deeper to understand certain data points. This can result in additional work for you, the author.

Meet Tableau Agent in Dashboards, an AI assistant for your dashboard consumers. Tableau Agent can provide an overview about the data in a dashboard and quickly get relevant insights with the simple click of a button. Users can also ask deep-dive questions about the underlying data by simply typing their question into a text box using natural language.

Tableau Agent can’t help you build a dashboard. But it can serve up a short summary about the dashboard, offer insights by chart and answer questions with text and tables.

![Tableau Dashbord with the Tableau Agent pane open and showing an overview, insights and answers to questions.](/tableau/current/en-gb/public/desktop/en-gb/Img/tab_gai_dashboard_all_264.1.png)

## What’s included

Tableau Agent in Dashboards includes 3 capabilities:

- Dashboard Overview
- Dashboard Insights
- Dashboard Q&A

All of these features keep your security in mind by strictly adhering to all of your existing Tableau permissions, access controls and row-level security. Users will only be able to access the data that you want them to see. To fully use all of these capabilities, users must be assigned the AI Access and Full Data Query permissions. For more information, see [Prerequisites](#Prerequisites).

### Dashboard Overview

_Supported in Tableau Cloud (with Tableau Cloud+ or Tableau+) and Tableau Server version 2026.3 and later (with Tableau Server+)_

Dashboard Overview scans the visualisations in a dashboard and returns a summary to tell the viewer what the dashboard is about. This helps dashboard consumers find context about the dashboard, get on board quickly and know that the dashboard is for them.

As a dashboard author, you can turn this capability on or off per dashboard. The option to configure Tableau Agent in Dashboards capabilities is available in Tableau Desktop and on the web in Tableau Cloud and Tableau Server.

![Tableau dashboard with Tableau Agent open and showing a dashboard summary.](/tableau/current/en-gb/public/desktop/en-gb/Img/tab_gai_dashboard_overview_264.1.png)

### Dashboard Insights

_Supported in Tableau Cloud (with Tableau Cloud+ or Tableau+) and Tableau Server version 2026.3 and later (with Tableau Server+)_

Dashboard Insights creates a set of summary insights based on the vizzes in the dashboard. It doesn’t access or include any unused fields in your data source in the insights it creates. With Dashboard Insights, dashboard consumers can quickly focus on the insights that matter most, viz by viz.

As an author, you can turn Dashboard Narratives on or off for consumers on a per-dashboard basis. You can also configure the dashboard narrative to include or exclude certain worksheets, or focus on only certain types of insights.

The option to configure Tableau Agent in Dashboards capabilities is available in Tableau Desktop and on the web in Tableau Cloud and Tableau Server.

![Tableau dashboard with Tableau Agent open and showing insights per viz.](/tableau/current/en-gb/public/desktop/en-gb/Img/tab_gai_dashboard_insights_264.1.png)

Tableau Agent can create the following types of insights:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td><b>Insight type</b></td><td><b>Definition</b></td></tr><tr><td>Concentrated Contribution</td><td>Shows when a small number of dimension members make up a majority (50% or more) of the contribution to a metric.</td></tr><tr><td>Top Drivers</td><td>Shows values for dimension members that changed the most in the same direction as the observed change in the metric.</td></tr><tr><td>Current Trend</td><td>Shows current trends to communicate the rate of change, direction and fluctuations for the metric value.</td></tr><tr><td>Trend Change</td><td>Shows new trends that vary significantly from the current trend. This insight communicates the rate of change, direction and fluctuations for the metric value.</td></tr><tr><td>Bottom Contributors</td><td>Shows the lowest values in a dimension for a metric within a given time range.</td></tr><tr><td>Top Detractors</td><td>Shows values for dimension members that changed the most in the opposite direction to the observed change in the metric.</td></tr><tr><td>Unexpected Values (outliers)</td><td>Shows when the value of a metric for a given time range is higher or lower than the expected range based on historic observations of the metric.</td></tr></tbody></table>

### Dashboard Q&A

Supported in Tableau Cloud (with Tableau Cloud+ or Tableau+) and Tableau Server version 2026.3 and later (with Tableau Server+)

When you have a question about your dashboard or just want to dive deeper into the data, Dashboard Q&A is the answer. With the appropriate permissions, even Viewers can type in a question about their data and Tableau Agent will query the underlying data source.

With Dashboard Q&A, you can ask ‘What’ and ‘Why’ questions using natural language. For example ‘What Nottingham facilities classified as urgent care have an average wait time of > 90 minutes?’. ‘Why does “Customer A” have a large negative profit?’.

Tableau Agent can answer these questions using the workbook’s data source, whether published or embedded.

Tableau Agent can respond with text and tables, or even a viz, and you can dig deeper into the response to see how it came up with the answer. Dashboard Q&A shows all of the reasoning steps that Tableau Agent took to find its answer, as well as a summary of the data it used, so you can be confident that the response is accurate.

As a dashboard author, you can turn this capability on or off per dashboard. The option to configure Tableau Agent in Dashboards capabilities is available in Tableau Desktop and on the web in Tableau Cloud and Tableau Server.

You can also improve the response quality for Tableau Agent by uploading business preferences for your organisation, such as how your business uses specific data, or distinct terminology for your business. Uploading Business Preferences is currently only supported in Tableau Cloud.

Additionally, if your organisation uses Tableau Knowledge, Tableau Agent in Dashboard Q&A connects directly to your knowledge graph. It evaluates global business preferences defined across the graph to guide its answers, while automatically ingesting any workbook-level business preferences you upload. For more information, see [Improve response quality for Dashboard Q&A](https://help.tableau.com/current/pro/desktop/en-gb/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A) and [About Tableau Knowledge](https://help.tableau.com/current/online/en-gb/tableau_knowledge_about.htm).

**Note**: Tableau Knowledge is currently supported in Tableau Cloud and isn’t available when connecting to Tableau Server.

![Tableau dashboard showing a response from Tableau Agent.](/tableau/current/en-gb/public/desktop/en-gb/Img/tab_gai_dashboard_Q_A_264.1.png)

## Tableau Agent and Trust

_Applies to Tableau Cloud only_

Tableau Agent is built on top of the [Einstein Trust Layer](https://help.tableau.com/current/tableau/en-gb/tableau_gai_einstein_trust_layer.htm) and inherits all of its security, governance and Trust capabilities. As you interact with Tableau Agent, any data that is sent to the Large Language Model (LLM) isn’t saved to the LLM, and no customer data is ever used to train the model.

The Einstein Trust Layer can be used to mask Personally Identifying Information (PII) before it is sent to the LLM using pattern-based data masking. Using machine learning and pattern matching techniques, PII in prompts are replaced with generic tokens and then unmasked with original values in the response. For more information about how to configure data masking, see [Select What Data to Mask](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) in the Salesforce help. For an additional layer of protection, the Einstein Trust Layer guarantees that after the prompt and response are processed by the LLM, the LLM forgets both the prompt and the response.

### Tableau Server (version 2026.3 and later)

AI in Tableau features when connected to Tableau Server don’t go through the Einstein Trust Layer. Instead, your requests are sent directly to your own LLM provider, either directly or via a custom gateway. This includes PII masking for different languages. You’re responsible for ensuring that their service and your agreement can effectively detect and protect PII across the languages that Tableau Agent supports.

## Tableau Agent billing considerations

**Note**: Starting in October 2025, AI in Tableau no longer consumes Einstein Request credits for AI usage. Other services, such as Data 360 services, can still consume other types of credits. Data 360 credits include Data Service credits and Flex credits. The type and number of credits consumed varies based on the credit model you have chosen for your Salesforce org. For more information, see [Einstein Request & Flex Credit Rate Card Updates FAQ](https://help.salesforce.com/s/articleView?id=005197697&type=1) and [Billing Considerations for Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) in the Salesforce Help Centre.

When you use generative AI features when connected to Tableau Cloud, it may consume Data 360 credits if you’re using the Einstein data collection and Storage (also known as Audit Trail) feature as part of your AI in Tableau setup. For more information, see [AI in Tableau Usage](https://help.tableau.com/current/tableau/en-gb/tableau_gai_usage.htm).

You can view your credit consumption in your Salesforce org using pre-built dashboards and Digital Wallet, or connect to your Data 360 data from Tableau and build visualisations using the data from Digital Wallet tables. For more information, see [View Credit Consumption](https://help.tableau.com/current/tableau/en-gb/tableau_gai_usage_view.htm).

When connecting to Tableau Agent in Tableau Server, you’ll use your own LLM provider instance. Because your data is flowing through this dedicated connection, your requests don’t go through the Einstein Trust Layer or incur any associated billing. Your usage will be billed directly, according to your specific LLM provider agreement.

## Prerequisites

Before you can use Tableau Agent in Tableau Dashboards, complete the following prerequisites:

- Connect to a Tableau Cloud+, Tableau+ Cloud site, Tableau Cloud trial site or Tableau Server (version 2026.3 and later) with Server+.
- (Admin) Ensure the AI in Tableau site setting for Tableau Agent in Dashboards is turned on. For more information, see [Turn On AI in Your Tableau Cloud Site](https://help.tableau.com/current/online/en-gb/setup_tabAI_site_setting.htm)
- (Admin, project leader or content owner) Grant the workbook permissions AI Access and Full Data Query for your dashboard users. If enabled, Tableau Cloud users can also request access directly from Tableau Agent in the workbook. For more information, see [Configure AI in Tableau](https://help.tableau.com/current/online/en-gb/setup_tabAI_site_setting.htm#configure-ai-in-tableau) and [Permissions](https://help.tableau.com/current/online/en-gb/permissions.htm#DashboardAgent).
- (Author) Use the Tableau Agent [Best Practices checklist](https://help.tableau.com/current/online/en-gb/web_author_einstein_best_practice.htm) to make sure your data source, workbooks and dashboard are optimised for Tableau Agent.
- (Author) Create a Business Preferences .txt or .md file to help Tableau Agent better understand your business data, practices and terminology. For more information, see [Improve response quality for Dashboard Q&A](https://help.tableau.com/current/pro/desktop/en-gb/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A).

## Who can do this

Your site role will affect what you can do with Tableau Agent in dashboards.

- **Creator** and **Site Administrator Creator**: See and use Tableau Agent in Dashboards in authoring and viewing mode. Configure settings in authoring mode.
- **Explorer (can publish)** and **Site Administrator Explorer**: See and use Tableau Agent in Dashboards in authoring and viewing mode. Configure settings in authoring mode.
- **Explorer**: See and use Tableau Agent in Dashboards in viewing mode.
- **Viewer**: See and use Tableau Agent in Dashboards in viewing mode. AI Access and The Full Data Query workbook permission are required.

## Other articles in this section