---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dfe5b5c31e07da0dd37171260c54f80955af850834e37ad1eb0e917ef554dfe7
title: Create Assignment Rules for Your Sales Prospecting Bot’s Prospect Queue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_setup_bot_queue_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_setup_bot_queue_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 811b46800c25622c218a4cfdfcad3be1a24995b19c2729c163c30424217b6477
description: Use lead assignment rules to add your sales prospecting bot’s leads to your prospect queue automatically.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Create Assignment Rules for Your Sales Prospecting Bot’s Prospect Queue

Use lead assignment rules to add your sales prospecting bot’s leads to your prospect queue automatically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84479e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84479e80 ">To view assignment rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84479e80 ">View Setup AND Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84479e80 ">To create or change assignment rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84479e80 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note The Prospecting Bot is in maintenance mode. Existing bots continue to be supported. However, no new features or enhancements will be added. Looking for information about Agentforce Prospecting instead? We recommend using that agent when implementing AI for your prospecting needs. See [Learn About Agentforce Prospecting](https://help.salesforce.com/s/articleView?id=sales.sales_agent_prospecting_learn_about.htm&type=5&language=en_US) to get started.

1. For the Lead object’s Lead Source field, add `Sales Bot` as a custom picklist value.
2. From Setup, in the Quick Find box, enter Lead Assignment Rules, select **Lead Assignment Rules**, and then click **New**.
3. For the Name field, enter Sales Prospecting Bot.
4. To activate the assignment rule, select **Active**. Then click **Save**.
5. Click your new assignment rule, then under Rule Entries, click **New**.
6. For the Sort Order field, enter 1.
7. For the rule criteria, select the **Lead: Lead Source** field and **equals** operator.
8. From the value picklist, select **Sales Bot**.
9. Assign the lead to your prospect queue and save your changes.

#### See Also

- [Add or Edit Picklist Value](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US)