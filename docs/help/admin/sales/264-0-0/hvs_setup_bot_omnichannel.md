---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4669f3ed6e590fae14146ba1fed98febd6c079421b1680469307da16ab11decf
title: Set Up Omni-Channel for Your Sales Prospecting Bot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_setup_bot_omnichannel.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_setup_bot_omnichannel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61a1265eacf51d9bf933df6f66879be1b82cea3c30d0e69b3fead281f38ba90b
description: Set up Omni-Channel so your sales prospecting bot can intercept leads and pass them to your sales reps in real time. That way, your reps can assist your leads more effectively and close sales faster
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Omni-Channel for Your Sales Prospecting Bot

Set up Omni-Channel so your sales prospecting bot can intercept leads and pass them to your sales reps in real time. That way, your reps can assist your leads more effectively and close sales faster

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83279e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83279e80 ">To set up Omni-Channel:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83279e80 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note The Prospecting Bot is in maintenance mode. Existing bots continue to be supported. However, no new features or enhancements will be added. Looking for information about Agentforce Prospecting instead? We recommend using that agent when implementing AI for your prospecting needs. See [Learn About Agentforce Prospecting](https://help.salesforce.com/s/articleView?id=sales.sales_agent_prospecting_learn_about.htm&type=5&language=en_US) to get started.

With Omni-Channel, leads are automatically routed or “pushed” to sales reps assigned to the associated queue. After you create a service channel, routing configuration, presence statuses, and a presence configuration, you associate them with a queue that contains sales prospects.

- **[Create a Service Channel for Your Sales Prospecting Bot](https://help.salesforce.com/s/articleView?id=sales.hvs_setup_bot_service_channel.htm&release=264.0.0&type=5)**  
    Set up a service channel for your sales prospecting bot that turns your incoming prospects into Lead work records. That way, Omni-Channel can route your bot’s leads to sales reps.
- **[Create a Routing Configuration for Your Sales Prospecting Bot](https://help.salesforce.com/s/articleView?id=sales.hvs_setup_bot_routing_config.htm&release=264.0.0&type=5)**  
    Routing configurations let you determine how work items are routed to your reps. Create a routing configuration for your sales prospecting bot that prioritizes the relative importance and size of leads That way, leads are handled accordingly, and work is evenly distributed to your sales reps.
- **[Create a Presence Status for Your Sales Prospecting Bot](https://help.salesforce.com/s/articleView?id=sales.hvs_setup_bot_presence_status.htm&release=264.0.0&type=5)**  
    Presence statuses indicate if a sales rep is online and available to receive prospects. Create a presence status for your sales prospecting bot that includes your service channel. That way, reps that are assigned to this presence status can receive your bot’s incoming leads.
- **[Create a Presence Configuration for Your Sales Prospecting Bot](https://help.salesforce.com/s/articleView?id=sales.hvs_setup_bot_presence_config.htm&release=264.0.0&type=5)**  
    Use a presence configuration to limit how much work a sales rep can take on. That way, incoming leads from your sales prospecting bot’s are evenly distributed to your reps. You can set up multiple configurations for different groups of reps.

#### See Also

- [Omni-Channel for Administrators](https://help.salesforce.com/s/articleView?id=service.service_presence_intro.htm&type=5&language=en_US)