---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9990373ac301854a70e171394ec0954248ebf18dc1600b8df3d5a2410167dfd
title: Create a Routing Configuration for Your Sales Prospecting Bot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_setup_bot_routing_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_setup_bot_routing_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0c9643853e1e86fa614852e1950fa45df434ac38d75c5b94b2e90578db8d7ac
description: Routing configurations let you determine how work items are routed to your reps. Create a routing configuration for your sales prospecting bot that prioritizes the relative importance and size of leads That way, leads are handled accordingly, and work is evenly distributed to your sales reps.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Create a Routing Configuration for Your Sales Prospecting Bot

Routing configurations let you determine how work items are routed to your reps. Create a routing configuration for your sales prospecting bot that prioritizes the relative importance and size of leads That way, leads are handled accordingly, and work is evenly distributed to your sales reps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25896e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25896e80 ">To set up Omni-Channel:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25896e80 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note The Prospecting Bot is in maintenance mode. Existing bots continue to be supported. However, no new features or enhancements will be added. Looking for information about Agentforce Prospecting instead? We recommend using that agent when implementing AI for your prospecting needs. See [Learn About Agentforce Prospecting](https://help.salesforce.com/s/articleView?id=sales.sales_agent_prospecting_learn_about.htm&type=5&language=en_US) to get started.

1. From Setup, in the Quick Find box, enter Routing Configurations, select **Routing Configurations**, and then click **New**.
2. For the Routing Configuration Name field, enter Sales Routing — Leads.
3. For the Units of Capacity field, enter 1.
4. Specify the remaining settings for your routing configuration and save your changes.

#### See Also

- [Routing Configuration Settings](https://help.salesforce.com/s/articleView?id=service.service_presence_routing_configuration_settings.htm&type=5&language=en_US)
- [Omni-Channel Routing Model Options](https://help.salesforce.com/s/articleView?id=service.service_presence_routing_options.htm&type=5&language=en_US)