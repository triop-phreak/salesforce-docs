---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d02cb19af507c55b03ef900268e5f5a34b76ff792516e540be636963f98d203f
title: Add a Cadence for Your Sales Prospecting Bot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_setup_bot_cadence.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_setup_bot_cadence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46736d9850cf4f44f8d732ead8c39703fa2ae913083b78ae1afe15ac1522f697
description: Create a cadence for your sales prospecting bot called Sales Bot Cadence. That way, you can guide sales reps that are assigned to bot-generated leads through a scheduled sequence of prospect outreach activities.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Add a Cadence for Your Sales Prospecting Bot

Create a cadence for your sales prospecting bot called Sales Bot Cadence. That way, you can guide sales reps that are assigned to bot-generated leads through a scheduled sequence of prospect outreach activities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153310e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153310e80 ">To create cadences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153310e80 ">
              <p>Sales Engagement Cadence Creator</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Sales Engagement Cadence Creator
                Included</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note The Prospecting Bot is in maintenance mode. Existing bots continue to be supported. However, no new features or enhancements will be added. Looking for information about Agentforce Prospecting instead? We recommend using that agent when implementing AI for your prospecting needs. See [Learn About Agentforce Prospecting](https://help.salesforce.com/s/articleView?id=sales.sales_agent_prospecting_learn_about.htm&type=5&language=en_US) to get started.

1. In the Sales Engagement app, select **Cadences** from the Navigation menu. Then click **New Cadence**.
2. For the Name field, enter Sales Bot Cadence. Your bot’s cadence must be named Sales Bot Cadence.
3. Select the **Public Cadences** folder, then click **Save**.
4. Add steps to your cadence. To send prospects to another cadence when they finish this one, click the **End** step. Turn on **Exit to linked cadence**, and then choose an active cadence.
5. When you’re finished adding steps and ready to start assigning prospects to the cadence, click **Activate**.

#### See Also

- [Streamline Prospect Outreach with Cadences](https://help.salesforce.com/s/articleView?id=sales.high_velocity_sales_cadences.htm&type=5&language=en_US)