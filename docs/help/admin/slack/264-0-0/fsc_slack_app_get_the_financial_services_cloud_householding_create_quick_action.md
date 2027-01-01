---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c6ed1853a691a463e9b6b0b6dab357c7680ce5e516de5b7ce7e5103ca51fa6d
title: Create a Quick Action for the Flow for Householding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/fsc_slack_app_get_the_financial_services_cloud_householding_create_quick_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.fsc_slack_app_get_the_financial_services_cloud_householding_create_quick_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 551f83cee2ea40c26a46cbdac4b6bd5e132681a17b61be90993f72484844b165
description: Allow users to easily access a flow by creating a quick action. When you add the quick action to the Account - Household page layout, users can launch the flow from account - household record pages.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Create a Quick Action for the Flow for Householding

Allow users to easily access a flow by creating a quick action. When you add the quick action to the Account - Household page layout, users can launch the flow from account - household record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions that have Financial Services Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5575e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5575e43 ">To create a quick action:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5575e43 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, open **Object Manager**.
2. Click **Account**.
3. Click **Buttons, Links, and Actions**, and then click **New Action**.
4. In the Action Type list, select **Flow**.
5. In the Flow list, select the flow that you created.
6. Don’t change the Standard Label Type field.
7. Enter a label for the action. Users see this label as the name of the action.
    
    ![Create new quick action for slack channel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/fsc_slack_flow_add_button.PNG)
8. Save your changes.