---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1bd00fcdd70b5e8cfe1d86e63895de47396ba2a734c59d8e0c8e0e8e4468c68
title: Create a Quick Action for a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/fsc_slack_app_create_a_quick_action_for_a_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.fsc_slack_app_create_a_quick_action_for_a_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e2404887e56b1a9008f198ad123c17fb949a4a94f4997965af5029e201267a4
description: Allow users to easily access a flow by creating a quick action. When you add the quick action to the Financial Deal page layout, users can launch the flow from financial deal record pages.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Create a Quick Action for a Flow

Allow users to easily access a flow by creating a quick action. When you add the quick action to the Financial Deal page layout, users can launch the flow from financial deal record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions that have Financial Services Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19160e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19160e43 ">To create a quick action:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19160e43 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, open **Object Manager**.
2. Click **Financial Deal**.
3. Click **Buttons, Links, and Actions**, and then click **New Action**.
4. In the Action Type list, select **Flow**.
5. In the Flow list, select the flow that you created.
6. Make no changes in the Standard Label Type field.
7. Enter a label for the action. Users see this label as the name of the action.
8. Save your changes.

Add the quick action to the Financial Deal page layout.