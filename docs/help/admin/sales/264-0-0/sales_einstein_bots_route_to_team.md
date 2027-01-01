---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 397814a8e0f56ed43db51e3cc028e1d5edf88037630082b5d14b53253f8a003a
title: Route Customers to Your Sales Team
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_einstein_bots_route_to_team.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_einstein_bots_route_to_team.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a62378a19aeff8afd657e27ae7ccf55ecbb8d0cde0ec286d8b92b6319af4ec6
description: Distribute incoming messages among available sales team members using a conversation queue, let your Buyer Assistant bot route conversations to team members, and add an Omni-Channel flow to your bot’s actions.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Route Customers to Your Sales Team

Distribute incoming messages among available sales team members using a conversation queue, let your Buyer Assistant bot route conversations to team members, and add an Omni-Channel flow to your bot’s actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93550e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93550e84 ">To assign a custom chatbot user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93550e84 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93550e84 ">To create or edit queues:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93550e84 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Public List Views</p>
            </td>

          </tr>
        </tbody>
      </table>

Let your buyer assistant access Salesforce objects and perform actions that require additional permissions. Select a user for your Buyer Assistant bot and assign them the Buyer Assistant permission set. Then go to the Bots Overview page, select **Custom User**, and assign that user to the bot. When you’re done making changes, activate the bot.

To let your sales team members use queues and other routing features, assign them the Messaging for In-App and Web User permission set.

1. To distribute conversations among available sales team members, add queue members to the conversation queue. Queue members can be individuals, roles, public groups, territories, connections, or partner users. Depending on your sharing settings, only queue members and users above them in the role hierarchy can own records in the queue.
2. By default, your buyer assistant routes conversations to the record owner associated with the customer. Review the Send to Record Owner flow and start customizing how conversations route to your team. For example, add powerful routing rules to route conversations based on specified criteria.
3. To trigger routing, add the Send to Record Owner flow to your bot’s Route Chat to Omni dialog.
    1. To launch Bot Builder, click your Buyer Assistant bot’s name. Then deactivate your bot so you can make edits.
    2. On the Dialogs page, click the **Route Chat to Omni** dialog under Routing.
    3. In the Step Properties panel for the Rules step, add a Set Routing Type rule action. Set the routing type to **Omni-Channel Flow** and the route destination to **Buyer Assistant - Send to Record Owner**. Then select **Route Destination Id (Id)** as the destination variable.
    4. Add a Transfer Rule action. Select **Route Destination Id (Id)** as the destination variable. The side panel now has three rule actions: Call Dialog, Set Routing Type, and Transfer.
    5. Delete the Message dialog step and then save your changes.

Next, fine-tune your bot’s routing and add it to your website.

#### See Also

- [Create Queues](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&type=5&language=en_US)
- [Configure Your Routing Rules](https://help.salesforce.com/s/articleView?id=service.omnichannel_routing_methods.htm&type=5&language=en_US)
- [Assignment Rules](https://help.salesforce.com/s/articleView?language=en_US&id=sf.customize_leadrules.htm&type=5)
- [Transfer Conversations with the Set Routing Type Dialog Step](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_route_transfer.htm&type=5&language=en_US)