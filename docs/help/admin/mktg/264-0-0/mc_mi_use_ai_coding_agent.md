---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e8636e2219d47a981ff91f33395b726d58a3703a30837b6ace6ba60cd24c795
title: Use Headless Marketing with Marketing Intelligence from an AI Coding Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_use_ai_coding_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_use_ai_coding_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd315db9f5b43734b1f3faf80d781cb6386259d12951859488426b20977dc76d
description: Use natural-language requests in a supported AI coding agent to connect advertising accounts, manage data pipelines, find and apply campaign-name patterns, analyze performance, and pause ads in Marketing Intelligence. Review the results and approve changes when prompted.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Use Headless Marketing with Marketing Intelligence from an AI Coding Agent

Use natural-language requests in a supported AI coding agent to connect advertising accounts, manage data pipelines, find and apply campaign-name patterns, analyze performance, and pause ads in Marketing Intelligence. Review the results and approve changes when prompted.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8986e51">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8986e51 ">To use Headless Marketing with Marketing Intelligence:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8986e51 ">Marketing Intelligence Admin</td>

        </tr>
      </tbody>
    </table>

**Before You Begin**

- Make sure Marketing Intelligence is set up in your Salesforce org. See [Set Up Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_setup.htm&release=264.0.0&type=5 "Set up Marketing Intelligence in Marketing Cloud Next to centralize your marketing data and generate AI-powered insights. Setup includes activating Data 360 and Tableau Next, deploying your semantic model, and installing the app.").
- Make sure you have the [Marketing Intelligence Admin](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_permissions.htm&release=264.0.0&type=5 "Before you set up Marketing Intelligence in Marketing Cloud Next, confirm that you have the necessary licenses, roles, and permissions to access the data and features. Marketing Intelligence uses permission set groups, which bundle the permissions for a specific role into one assignment. A Salesforce admin can assign a user one of three permission set groups based on their role: MI Admin, MI Data Specialist, or MI Marketing Manager.") permission set. The agent uses your existing permissions and can't grant additional access.
- Configure an [External Client App](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/create-external-client-app.html) with the `mcp_api` scope and [activate the `headless-360` MCP server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/activate-mcp-servers.html) in your org.
- Connect a compatible AI tool to the Headless 360 MCP Server, such as Claude Code or Agentforce Vibes. Agentforce Vibes doesn't require a separate installation. For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/salesforce-development-overview.html).

## Scenario

You're a marketing operations admin who wants to investigate missing Google Ads data in Marketing Intelligence. Instead of checking the pipeline manually, you ask your AI coding agent about the missing data. The agent identifies an expired connection and explains why the pipeline stopped running. After you reauthorize the connection, you can reprocess the entire pipeline or only specific dates. When the data is available, you ask the agent to identify underperforming ads. You review the recommendations, approve the ads that you want to pause, and verify the changes in Google Ads. With Headless Marketing, you can complete these workflows from your AI coding agent without opening Marketing Intelligence for every task.

Here are some examples of what you can do in a conversation with the Marketing Intelligence coding agent.

## Analyze Campaign Performance

Analyze existing marketing data to compare campaign performance, identify trends, and investigate results.

1. Ask the agent: How did our marketing campaigns perform last week? Which campaigns drove the most conversions, and which are furthest from their targets?
2. Review the results and ask follow-up questions to investigate specific campaigns, channels, audiences, or performance metrics.
3. Verify the results in your Marketing Intelligence dashboards.

Here are some examples of questions you can ask in a conversation with the Marketing Intelligence coding agent.

- How much have we spent this month, and how much budget remains?
- Which paid channel drove the most conversions last month?
- Which audience segments have the highest conversion rates?
- How much revenue was attributed to marketing this month?
- Are we on track to meet our quarterly conversion goals?

## Connect Advertising Accounts and Build Data Pipelines

Connect advertising accounts and create data pipelines to make their data available in Marketing Intelligence.

1. Ask the agent: Set up data pipelines for Google Ads, Meta Ads, and TikTok Ads. Run them and tell me when harmonized data is available.
2. Sign in to each advertising platform when prompted. The default semantic model mappings are applied automatically.
3. In Marketing Intelligence, confirm that harmonized data is available and that the cross-channel dashboard includes all three advertising accounts.

## Monitor and Troubleshoot Data Pipelines

Check the health of your existing data pipelines to identify failures, missing date ranges, and other issues that can affect data availability.

1. Ask the agent: Check the health of my data pipelines. Identify any failures or missing date ranges, explain the causes, and wait for my approval before making changes.
2. Review the pipeline status, identified issues, and missing date ranges.
3. If needed, reauthorize advertising accounts. Approve a reprocess for the whole pipeline, or for specific dates only.
4. After the pipelines run, verify that the data is available in Marketing Intelligence.

## Find Patterns in Campaign Names

A pattern splits a campaign name into the dimensions you report on, such as region, audience, funnel stage, and product line.

1. Ask the agent: Find the patterns in my campaign names. Split each name into its dimensions, such as region, audience, funnel stage, and product line. Show me the names that didn't match, then apply the pattern after I approve it.
2. Review the identified patterns, extracted dimensions, and unmatched campaign names. Approve the pattern you want to apply.
3. Confirm the new dimensions in Marketing Intelligence before you use them in reports.

For example, the campaign name `US_Prospects_Awareness_Shoes` splits into these dimensions:

- US = region
- Prospects = audience
- Awareness = funnel stage
- Shoes = product line

## Optimize Paid Media Performance

Identify underperforming ads and approve recommended actions. From the same conversation, you can set or change cost-per-acquisition and return-on-ad-spend thresholds, then use the Paid Media Optimization Agent (Beta) to pause ads.

1. Ask the agent: Set cost-per-acquisition and return-on-ad-spend thresholds for Google Ads, Meta Ads, and LinkedIn Ads. Show me the ads that don't meet the thresholds and wait for my approval before pausing them.
2. Review the recommended ads and their performance. Approve the ones you want to pause. You can approve more than one ad at a time.
3. In each advertising platform, confirm that the approved ads are paused.

#### See Also

- [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/headless-360-mcp.html)
- [Connect Your Data to Marketing Intelligence with Data Pipelines](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_concept_pipeline.htm&release=264.0.0&type=5 "Data pipelines automate the collection, transformation, and organization of marketing data to prepare it for analysis in Marketing Intelligence in Marketing Cloud Next. By using a predefined API connector or TotalConnect, pipelines structure data with entities like data streams and transforms. This process ensures accuracy, consistency, and alignment with the Marketing Intelligence data model, delivering faster insights and more reliable campaign optimization.")
- [Third-Party API Connectors for Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_api_list.htm&release=264.0.0&type=5 "Marketing Intelligence provides third-party API connectors that help you bring data from ad networks, analytics tools, and social media platforms into a unified view. By connecting these sources, you can analyze performance across channels and see how fields are mapped.")
- [Monitor Data Pipeline Health](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pipeline_metadata_logs.htm&release=264.0.0&type=5 "Identify pipelines that need attention, investigate failed runs, and determine whether to reprocess or retransform data.")
- [Patterns in Marketing Intelligence (Beta)](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_patterns.htm&release=264.0.0&type=5 "Make data more structured and easier to analyze by creating naming conventions in fields like campaign names, ad names, and ad group names. By defining these patterns, you can extract key attributes, such as a product type, region, or business unit, from lengthy text strings. Using patterns improves data consistency, reduces errors, saves time, and ensures uniform classification across marketing campaigns.")
- [Set Up the Paid Media Optimization Agent (Beta)](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_set_up_paid_media_optimization_agent.htm&release=264.0.0&type=5 "Use the Paid Media Optimization Agent to review low-performing ads, see pause recommendations, and pause ads directly from Marketing Intelligence in supported channels. The agent helps you optimize campaigns and manage budgets without switching between reports or dashboards.")