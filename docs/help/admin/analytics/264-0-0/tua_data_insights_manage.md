---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 893de5472b81c3056c6914eec12203bd15b778cac48fe93263b881b74352a5b0
title: Manage Your Autonomous Insights in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_insights_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_insights_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e9488eb2d200282be8855e83973c4b4c47f5416dbe4894371b319ef3a65cd91
description: After an analyst has enabled autonomous insights, you get insights about your data delivered directly to you in the Salesforce app for Slack. With autonomous insights, you can spend less time checking dashboards and spend more time taking informed action. At any time, you can give the agent additional instructions, change the schedule for when your insights are sent, or turn off insights.
products:
  - Tableau Next
release: "264"
---
# Manage Your Autonomous Insights in Tableau Next

After an analyst has enabled autonomous insights, you get insights about your data delivered directly to you in the Salesforce app for Slack. With autonomous insights, you can spend less time checking dashboards and spend more time taking informed action. At any time, you can give the agent additional instructions, change the schedule for when your insights are sent, or turn off insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33522e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33522e56 ">To receive and modify autonomous insights: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33522e56 "><span>Tableau Unmetered Consumer or Tableau Next Consumer</span> or <span>Tableau Unmetered Self-Service Consumer or Tableau Next Self-Service Consumer</span>
              permission set</td>

          </tr>
        </tbody>
      </table>

![An autonomous insight from Tableau Next in Slack that shows Q3 revenue trends with bullet points that explain the trends. The message includes a line chart with a forecasted value for the quarter's revenue.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_autonomous_insight.png)

1. From your **Following** page in Tableau Next, click **Automate Insights**.
2. Schedule how often and when you want to receive insights.
3. Optionally, expand the **Additional Instructions** section and write a prompt about the types of insights you want the agent to look out for or what outcomes you’re held accountable to.
4. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_example.png)

Example

Use additional instructions to customize your insights. For example, type “I’m an account executive for the Northeast territory. I’m accountable for quota attainment, pipeline coverage (3x remaining quota), forecast accuracy, and deal hygiene. I want my insights to lead with the bottom line and dollar impact, then give me ranked recommended actions for each item. Use short bullets, and if data is missing or stale, say so. I want you to investigate deeper for the following:

- Renewals: accounts renewing in the next 90 days and their risks
- Expansion: usage overages and edition-upgrade signals
- Competitive deals: named competitors and where my deals aren’t beating competitors
- Stakeholders: champion and executive sponsor coverage on key accounts
- Pipeline generation: unrealized revenue in my territory and stalled leads
- Partners: co-sell and partner-sourced deals
- Customer health: support escalations, adoption, and sentiment before a renewal or upsell call

After you receive insights in Slack, you can reply to Slackbot with feedback about the type of insights you received. Tableau Agent learns from your feedback and usage over time, so your insights become more personalized.