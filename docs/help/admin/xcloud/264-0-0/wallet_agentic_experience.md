---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a753b138b5c3f0a10c10737262a3ba3a27a9eecf3f275fbb27c1f89280e36f1
title: Explore Consumption Data with Conversational Insights via Tableau Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_agentic_experience.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_agentic_experience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff6892777bf7169420943bad98c8562abd65a998299262b9446471fbc924f479
description: Use conversational AI to explore credit consumption, investigate usage spikes, and analyze trends directly within the Digital Wallet app or from Agentforce Coworker.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Explore Consumption Data with Conversational Insights via Tableau Agent

Use conversational AI to explore credit consumption, investigate usage spikes, and analyze trends directly within the Digital Wallet app or from Agentforce Coworker.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: Sandboxes</td></tr></tbody></table>

The Tableau Next Analytics and Visualization V2 agent natively understands your Digital Wallet consumption data. Instead of manually navigating multiple dashboards, cross-referencing consumption cards, or filtering complex spreadsheets, you can ask questions in plain English. The answers include instant, contextual summaries along with inline interactive visualizations (such as bar charts, line graphs, and data tables).

By using natural-language prompts, you can interact with the agent to uncover key consumption insights and trends across your organization:

- Consumption summaries and trends: Get immediate org-wide overviews of your active consumption cards, compare time periods (week-over-week, month-over-month, quarter-over-quarter), and identify seasonal patterns.
- Root-cause and driver analysis: Diagnose why consumption increased or spiked by drilling down into specific cards, business environments (production or sandbox), usage types, and standard or custom consumption tags.
- Granular feature tracking: Track credit burn for specific agents, standard vs. custom agent actions, Data 360 data streams, or segmentation.
- Visualization directly in chat: View dynamically generated line charts, bar charts, and data tables directly within the chat stream.

## What the Agent Can’t Answer

The agent can answer questions about consumption patterns and trends, but isn’t aware of purchased credit amounts. It can’t modify or optimize any Digital Wallet features, and it doesn’t have access to product limits or license utilization information. Specifically, the agent can’t provide information about:

- Entitlement balances, allowances, and rate cards
- Contract modifications or purchases
- Billing or invoice information

## Required Permissions for Setup and Configuration

To set up and configure the agent, you require the Tableau Next Standard Creator license and Setup access.

 
| Setup Task | License, Permission, or Permission Set |
| --- | --- |
| To install the Consumption Tagging app: | “Access to manage the template framework templates” permission |
| To turn on Agentforce and Einstein: | “Customize Application” permission |
| To turn on Tableau Next and Tableau Next AI features: | Tableau Next Admin or Tableau Next Unmetered Admin permission set |

For more information, see:

- Salesforce Help: [Tableau Next Permission Sets and Licenses](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&language=en_US)
- Salesforce Help: [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.")

## Required Permissions to Access and Use the Agent in the Digital Wallet App

To use the agent in the Digital Wallet app, you require access to the data space in which the Consumption Tagging app is installed. The agent uses the data models included with the Consumption Tagging app to translate natural-language questions into accurate credit calculations and charts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d10470e190">Task</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d10470e193">License or Permission Set</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d10470e190 ">To provide unlimited access to AI-powered insights about your consumption
              data:</td>

            <td data-label="License or Permission Set" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d10470e193 ">
              <p>Tableau Next Consumer or Tableau Next Creator license</p>
              <p style="margin-bottom:0;">See Salesforce Help:
                <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&amp;language=en_US" target="_blank">Tableau Next Permission Sets and Licenses</a>
                for a list of licenses and associated permission sets.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d10470e190 ">To access the Analytics and Visualization V2 agent:</td>

            <td data-label="License or Permission Set" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d10470e193 ">See Salesforce Help: <a href="https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&amp;language=en_US" target="_blank">Manage Employee Agent Access</a>.</td>

          </tr>
        </tbody>
      </table>

For information on permissions required to set up and use the agent with Agentforce Coworker, see [Intergration with Agentforce Coworker](https://help.salesforce.com/s/articleView?id=xcloud.wallet_agentic_experience.htm&release=264.0.0&type=5).

## Setup and Configuration for the Tableau Agent

1. [Install the Consumption Tagging app](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tagging_app_install.htm&release=264.0.0&type=5 "The Consumption Tagging app contains the required metadata and objects (data lake objects and semantic data models) for consumption tags and the Tableau Next assets for the Consumption Analytics dashboard. This Tableau Next dashboard uses billing data and standard consumption tags to provide you with granular insights, interactive visualizations, and usage forecasts.").
2. Set up Einstein Generative AI and Agentforce.
    
    See Salesforce Help: [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US) for details.
3. Turn on Tableau Next.
    
    From Setup, find and select **Tableau Next Setup**, then select **Enable Tableau Next** (1).
    
    ![Tableau Next setup page in Salesforce Setup with toggles to turn on Tableau Next and AI features, and options to manage user access.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-tab-next-setup.png)
4. Turn on Tableau Next AI Features (2).
5. Select **Assign** or **Manage** to assign the “Agent Access - Analytics and Visualization V2” permission set to users (3).

## Access and Use the Tableau Agent

From the App Launcher, select Digital Wallet, click Agentforce ![Agentforce icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/agent_astro_60.png), then confirm that Analytics and Visualization V2 is the selected agent. Ask a consumption-based question. See [Sample Prompts](https://help.salesforce.com/s/articleView?id=xcloud.wallet_agentic_experience.htm&release=264.0.0&type=5) to get started.

![Digital Wallet Home page featuring the Agentforce side panel that shows the results and a bar graph for the question: Show our Flex Credits consumption for the last 30 days.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-tab-agent-results.png)

Here’s some information about how the agent works so you can craft your prompts for best results.

- Launch from inside the Digital Wallet App: Tableau Agent uses the Consumption Insights semantic data model (SDM) and Consumption Insights Extended SDM to provide semantic data analysis. When you’re viewing a page in the Track and Monitor or Analyze sections of the Digital Wallet app, the agent automatically knows to use these data sources.
- Launch from outside of the Digital Wallet app: To access the agent from outside of the Digital Wallet pages, add the two SDMs to the agent’s scope for best results. See Salesforce Help: [Set Up Agent Scoping for Tableau Agent in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agent_scoping.htm&language=en_US) for more details.
- Defaults to your Home org: The agent evaluates credit consumption for the organization where your contracts and entitlements live.
- Sandbox vs. production breakdown: The agent captures activity across all business environments. You can ask the agent to compare production and sandbox consumption, for example, “Compare our Flex Credits consumption in production and sandbox over the last 30 days.”

See [What the Agent Can’t Answer](https://help.salesforce.com/s/articleView?id=xcloud.wallet_agentic_experience.htm&release=264.0.0&type=5) for a list of what types of queries are out-of-scope.

## Sample Prompts

Get started quickly by using or adapting these example prompts to analyze your org’s usage and drivers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d10470e363">Category</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d10470e366">Sample Questions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d10470e363 ">Consumption Overview and Trends</td>

            <td data-label="Sample Questions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d10470e366 ">
              <ul>
                <li>Summarize our current consumption and usage trends.</li>

                <li>Show our Flex Credits consumption for the last 30 days.</li>

                <li>Compare our weekly credit consumption over the past six months.</li>

                <li>Compare this quarter's consumption with last quarter's.</li>

                <li>Show me month-over-month trends for Flex Credits with a chart.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d10470e363 ">Investigating Usage Drivers and Spikes</td>

            <td data-label="Sample Questions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d10470e366 ">
              <ul>
                <li>Why was Flex Credits consumption higher last month than the month before?</li>

                <li>What led to our largest Flex Credits spike in the last 90 days?</li>

                <li>Break down our Flex Credits consumption by usage type.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d10470e363 ">Granular and Service-Level Tracking</td>

            <td data-label="Sample Questions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d10470e366 ">
              <ul>
                <li>Compare Flex Credits used by standard versus custom agent actions.</li>

                <li>Compare our consumption in production versus sandbox environments.</li>

                <li>Show our Flex Credits consumption grouped by cost center. (Substitute “cost
                  center” with any custom consumption tag.)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Integration with Agentforce Coworker

When you work outside of the Digital Wallet app, Agentforce Coworker can use the Analytics and Visualization V2 agent to interpret consumption queries, and return summaries, driver breakdowns, and inline charts.

Before you begin:

- Complete [Setup and Configuration for the Tableau Agent](https://help.salesforce.com/s/articleView?id=xcloud.wallet_agentic_experience.htm&release=264.0.0&type=5) for the Tableau Agent.
- Turn on Agentforce Coworker and complete any necessary configuration steps. See Developer Guide: [Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-a-home.html) for details.

For best results, be sure that Coworker knows how to find the appropriate data source:

- Add or edit the description for the Analytics and Visualization V2 agent. To have Coworker automatically route Digital Wallet questions to this agent, add a line such as:
    
    ```
    Use as the default agent for questions regarding Digital Wallet credits consumption, including Flex Credits, Agentforce, and Data Cloud consumption.
    ```
- If Coworker responds with incomplete or ambiguous answers, add the Consumption Insights SDM and Consumption Insights Extended SDM to the agent’s scope for best results. See Salesforce Help: [Set Up Agent Scoping for Tableau Agent in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agent_scoping.htm&language=en_US) for more details.