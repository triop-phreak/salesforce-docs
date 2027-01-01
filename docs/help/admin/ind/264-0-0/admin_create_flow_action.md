---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0dc71a0b45f9b664a4fddd9be2e1253bbcd0220f812400d7b03e3483cd1a1046
title: Create a Quick Action to Launch the Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_create_flow_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_create_flow_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35c885594eb3b2d36b9cb13ba04648c60e52a40a6d2754e601228ac1198057a3
description: Help users launch and navigate through workflows using quick actions. Quick actions enable you to perform a series of actions with just a few clicks. You can also create customized quick actions based on the specific needs of your users. Add a quick action to your interface so that users can easily launch your flows.
products:
  - Health
release: "264"
---
# Create a Quick Action to Launch the Flow

Help users launch and navigate through workflows using quick actions. Quick actions enable you to perform a series of actions with just a few clicks. You can also create customized quick actions based on the specific needs of your users. Add a quick action to your interface so that users can easily launch your flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for Accounts, go to **Buttons, Links, and Actions**, and click **New Action**.
    1. For **Action Type**, select Flow.
    2. Select a flow that you already created to use as a quick action. For example, New Appeal.
    3. Select **None** in the **Standard Label Type** picklist.
    4. Enter your label in the Label field. For example, Start an Appeal.
    5. The Name field is autopopulated. Keep it as is.
    6. (Optional) You can enter a description and select an icon for your action.
2. Save your work.