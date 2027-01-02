---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6baa2ae42ee2fe5eeb23c6ca03d1af039576deacf355fda5be3d98bf650fa12b
title: Build Views and Explore Data with Tableau Agent
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/desktop_einstein.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/desktop_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c242f47c99f8607e3dd0d89767c422e634691de2da44b8cec34846bedf6262d
description: Build views and explore data using the generative AI Tableau Agent in Tableau Desktop.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Build Views and Explore Data with Tableau Agent

> [!WARNING]
> 
> As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

_Supported in Tableau Desktop version 2025.1 and later._

> [!TIP]
> 
> **Note**: This topic describes Tableau Agent in Tableau Desktop dashboard authoring, where you open the agent from the toolbar or Calculation editor while you author. If you’re using **Tableau Studio in Tableau Desktop**, which adds a chat-first start page, and Tableau Skills, see [Use Tableau Agent for Tableau Studio](https://help.tableau.com/current/pro/desktop/en-us/tableau-studio-agent.htm) instead.

Tableau Agent is a generative AI feature available in Tableau Desktop, Tableau Cloud, and Tableau Server (version 2025.3 and later) that can help you uncover insights with the help of a conversational assistant.

With Tableau Agent, you can:

- Explore your data
- Create visualizations
- Create and explain calculations
- Configure Tableau Agent in Dashboards settings.

Connect to a workbook or data source and use natural language to perform visual analysis. Use Tableau Agent and the Tableau UI together to get to insights faster. With Tableau Agent, staring at a blank canvas becomes a thing of the past.

![Tableau Desktop worksheet showing Tableau Agent welcome screen.](/tableau/current/en-us/pro/desktop/en-us/Img/tab_gai_desktop_welcome.png "tab")

Tableau Agent can help with tasks like:

- **Jumpstart your analysis**: Tableau Agent can suggest analytical questions based on your data
- **Build a viz**: "How many action movies did each director make?"
- **Choose the best chart type for an analysis**: "Show me the distribution of student's grades"
- **Perform time series analysis**: "What month had the largest growth in number of donors compared to the previous month?"
- **Create calculated fields**: "Create a field that calculates the difference between case open and closed dates and round up to weeks"
- **Explain calculations**: "Explain the "Days to Ship Actual" calculation"
- **Filter and sort data**: "Only look at Saltwater and show me the fish with the smallest tank options"

## Tableau Agent in Dashboards

Tableau Agent in Dashboards enables dashboard users to get a summary about the dashboard or quickly find insights. They can also ask deep dive questions about their data using natural language.

**Note**: Starting in version 2026.3, in Tableau Desktop, you can only configure Tableau Agent in Dashboard settings. To access this capability, you’ll need to be connected to a Tableau Cloud site with Tableau Cloud+, or Tableau+ (or a Tableau Cloud trial site) with Tableau Agent in Dashboards turned on. Tableau Agent in Dashboards isn’t available when connected to a Tableau Server site. To use the full Tableau Agent in Dashboard capabilities, open your dashboard on the web. For more information see [Tableau Agent in Dashboards](https://help.tableau.com/current/pro/desktop/en-us/dashboard_narratives_overview.htm).

### Configure Tableau Agent in Dashboards

To allow your dashboard users to access the Dashboard Overview, Dashboard Insights, and Dashboard Q&A capabilities, you can toggle each capability on or off.

**Note**: You must also grant them AI Access and Full Data Query permissions. By granting these permissions to your users, all capabilities are turned on by default and available on the dashboard. Starting in version 2026.3.1, users can also request permissions directly in Tableau Agent. For more information, see [Permissions](https://help.tableau.com/current/online/en-us/permissions.htm#DashboardAgent).

Tableau Agent in Dashboards supports the following capabilities:

- **Dashboard Q&A**: Lets users ask “What" and "Why" questions using natural language. For example "What California facilities classified as urgent care have an average wait time of > 90 minutes?". "Why does "Customer A" have a large negative profit? This capability enables users to dive deeper into the data in the dashboard as well as the underlying data source if granted the Full Data Query permissions.
- **Dashboard Overview**: Scans the visualizations in a dashboard and returns a summary to tell the viewer what the dashboard is about. This helps them quickly get context about the dashboard and know it's for them.
- **Dashboard Insights**: Creates a set of summary insights based on the vizzes in the dashboard. With Dashboard Insights, dashboard consumers can quickly focus on the insights that matter most, viz by viz
    
    ![Tableau Agent Configure Setttings pane.](/tableau/current/en-us/pro/desktop/en-us/Img/tab_gai_dashboard_config_desktop_264.png)

As a dashboard author you can also modify the insight settings to only include vizzes that you want the Dashboard Insights capability to consider.

![Tableau Agent Configuration Settings pane showing the options to include or exclude visualizations.](/tableau/current/en-us/pro/desktop/en-us/Img/tab_gai_dashboard_config_desktop_included_viz_264.png)

For more information, see Explore our Dashboards with Tableau Agent (Beta)

## Tableau Agent and Trust

Tableau Agent (in Tableau Cloud) is built on top of the [Einstein Trust Layer](https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust_layer.htm) and inherits all of its security, governance, and Trust capabilities. As you interact with Tableau Agent, data and conversations sent to the Large Language Model (LLM) aren't saved to the LLM. No customer data is ever used to train the model. For more information about AI in Tableau, the Einstein Trust Layer, see [AI in Tableau](https://help.tableau.com/current/tableau/en-us/about_tableau_gai.htm).

Tableau Agent in Tableau Server (version 2025.3 and later) doesn't use the Einstein Trust Layer. Instead you connect directly to your Large Language Model provider. For more information, see [AI in Tableau and Trust](https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust.htm) and [Turn on AI in Your Tableau Server Site](https://help.tableau.com/current/server/en-us/sites_gai_server.htm).

## Tableau Agent billing considerations

When you turn on and use AI in Tableau features, this usage is unmetered, meaning that AI in Tableau features no longer consume credits. This is a change from previous releases.

- Starting in October 2025, AI in Tableau no longer consumes Einstein Request credits for AI usage.
- Starting in October 2026, Audit and Feedback no longer consumes Flex or Data 360 Data Services credits.

When connecting to Tableau Agent in Tableau Server, you’ll use your own LLM provider instance. Any AI tokens will be billed depending on your agreement with your LLM provider, not by Salesforce.

For more information, see [Billing and Consumption for AI in Tableau](https://help.tableau.com/current/tableau/en-us/tableau_gai_usage.htm).

## Get started with Tableau Agent

You can open Tableau Agent by selecting the Agent icon ![Tableau Agent icon](/tableau/current/en-us/pro/desktop/en-us/Img/tab_gai_desktop_agent_icon.png) in the toolbar next to Show Me or from the top bar in the Calculation editor.

The icon will only show or be active if the following conditions are met:

- **Tableau Cloud**: You have an active internet connection, and are [signed in](https://help.tableau.com/current/pro/desktop/en-us/sign_in_server.htm#tableau-cloud) to a Tableau Cloud site with Tableau Cloud+ or Tableau+ and AI in Tableau turned on for web authoring. You must also have permissions to access Tableau Agent. For more information, see [Turn on AI in Tableau for Your Site](https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm).
    
    - If you don't have a Tableau Cloud site with Tableau Cloud+ or Tableau+, but want to try Tableau Agent features, you can sign up for a Tableau Cloud free trial, which includes Tableau Agent features. To start your trial, fill out this [form](https://www.tableau.com/products/trial), or contact your Account Executive.
- **Tableau Server** (version 2025.3 and later) You're signed into a Tableau Server site with AI in Tableau configured and turned on for web authoring. For more information, see [Turn On AI in Your Tableau Server Site](https://help.tableau.com/current/server/en-us/sites_gai_server.htm).
- You are on a worksheet tab and connected to a data source.
- Tableau Agent isn't available for stories. Starting in version 2026.3, if you connect to Tableau Cloud, you can configure Tableau Agent in Dashboards settings, but no other capabilities are available. Tableau Agent in Dashboards isn’t available when connected to a Tableau Server site. For more information, see [Tableau Agent in Dashboards](https://help.tableau.com/current/pro/desktop/en-us/dashboard_narratives_overview.htm).

Tableau Agent is recommended for use on data extract or file-based data for improved performance. Tableau Agent for viz authoring also works with live connections, or uploaded files with .hyper, .csv, .txt, and .xlsx file types. Cubes aren't currently supported.

To learn more about what Tableau Agent can do and how to get the best results, see [Explore Your Data with Tableau Agent](https://help.tableau.com/current/online/en-us/web_author_einstein.htm) and [Tableau Agent FAQ](https://help.tableau.com/current/online/en-us/web_author_einstein_faq.htm).