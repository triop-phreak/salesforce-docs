---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44ca39ec9994e04583d166f78d21e06c302549daf252f853ef6a429aaf0009c6
title: Create a Presence Configuration for Your Sales Prospecting Bot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_setup_bot_presence_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_setup_bot_presence_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88f74b66cc670dba5e103b1224792ce820571f7f7aa0ad0f242652f811725e31
description: Use a presence configuration to limit how much work a sales rep can take on. That way, incoming leads from your sales prospecting bot’s are evenly distributed to your reps. You can set up multiple configurations for different groups of reps.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Create a Presence Configuration for Your Sales Prospecting Bot

Use a presence configuration to limit how much work a sales rep can take on. That way, incoming leads from your sales prospecting bot’s are evenly distributed to your reps. You can set up multiple configurations for different groups of reps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35810e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35810e80 ">To set up Omni-Channel:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35810e80 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note The Prospecting Bot is in maintenance mode. Existing bots continue to be supported. However, no new features or enhancements will be added. Looking for information about Agentforce Prospecting instead? We recommend using that agent when implementing AI for your prospecting needs. See [Learn About Agentforce Prospecting](https://help.salesforce.com/s/articleView?id=sales.sales_agent_prospecting_learn_about.htm&type=5&language=en_US) to get started.

1. From Setup, in the Quick Find box, enter Presence Configurations, select **Presence Configurations**, and then click **New**.
2. For the Presence Configuration Name field, enter Leads.
3. Indicate the maximum units of work a sales rep can take on. If you set the Units of Capacity field to 1 in your routing configuration, each work item is 1 unit.
4. To automatically accept work assignments that are pushed to a sales rep, select **Automatically Accept Requests**.
5. Specify the remaining settings for your presence configuration.
6. Save your changes. To add more presence configurations, repeat the steps.

#### See Also

- [Presence Configuration Settings](https://help.salesforce.com/s/articleView?id=service.service_presence_configuration_settings.htm&type=5&language=en_US)