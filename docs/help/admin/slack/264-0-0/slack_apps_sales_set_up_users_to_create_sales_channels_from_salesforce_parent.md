---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dec9a76851af4d7ceffeed30349303c56a8668eb46e934d15b4648e10029f001
title: Set Up Users to Create Sales Channels from Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_sales_set_up_users_to_create_sales_channels_from_salesforce_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_set_up_users_to_create_sales_channels_from_salesforce_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd58545c34dd5e1db32def20e67886412d63ecbbf5ca81d42189f490e45ac601
description: To let users create sales channels from Salesforce, assign the Run Flows permission to your users’ permission set. Also, make sure the Link a Slack Channel action is added to opportunity and account record pages.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Set Up Users to Create Sales Channels from Salesforce

To let users create sales channels from Salesforce, assign the Run Flows permission to your users’ permission set. Also, make sure the Link a Slack Channel action is added to opportunity and account record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4479e27">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4479e27 ">To create permission sets:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4479e27 ">Manage Profiles and Permission Sets</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4479e27 ">To assign permission sets to users</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4479e27 ">Assign Permission Sets</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4479e27 ">To edit an object’s page layout</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4479e27 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Before users can create sales channels in Salesforce, you must enable sales channels in Salesforce Setup and give users Read and Create access to the Swarm object. See [Enable Sales Channels and Set Up Users to Create Sales Channels in Slack](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_give_users_access_to_swarms_parent.htm&release=264.0.0&type=5 "To set up users to create sales channels, first set the level of record access that you want sales channel creators to have. Next, give users the required permissions for the Swarms object. The Swarms object controls access to sales channels.").

1. Assign the Run Flows permission to a permission set or profile that includes the users who you want to create sales channels.
2. Make sure that the Link a Slack Channel action is available from opportunity and account records, see [Add an Action to an Object’s Page Layout](https://trailhead.salesforce.com/content/learn/modules/salesforce1_mobile_app/salesforce1_mobile_app_actions_objectspecific).

#### See Also

- [Create Sales Channels from Salesforce](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_create_sales_channels_from_salesforce.htm&release=264.0.0&type=5 "You can create sales channels directly from opportunity or account records. Send invitations to team members while you’re creating the channel, or opt to invite members later from Slack.")