---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a938f32aa62f1e9248274ee939ca1a2a82704948eabb102fd96e61d61c32f2f0
title: Assign Icons to Collection Plan Milestone Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_assign_milestone_icons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_assign_milestone_icons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf64d98b2c1febd58e5a649aa77d66d5f4074802bc6608c276887c4715a37071
description: Assign an icon to each Collection Plan milestone type so notice milestones are recognizable on the collection plan.
products:
  - Automotive
release: "264"
---
# Assign Icons to Collection Plan Milestone Types

Assign an icon to each Collection Plan milestone type so notice milestones are recognizable on the collection plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56459e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56459e63 ">To assign milestone icons:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56459e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Collection Plan Milestone ships with no Milestone Type values, so complete [Add Milestone Type Values for Collection Plan Milestones](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_milestone_type_values.htm&type=5&language=en_US) before you start this task. Add any milestone types beyond the notice types you configured there directly on the Milestone Type field.

1. From **Setup**, in the Quick Find box, enter **Events and Milestones**, and then select **Events and Milestones**.
2. Select the **Collection Plan Milestone** object type.
3. For each milestone type, click **Change Icon** and assign an icon.
4. Save your changes.

Each Collection Plan milestone type has an icon. Next, add the Milestone component to the Collection Plan record page. See [Add the Milestone Component to the Collection Plan Record Page](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_milestone_component.htm&type=5&language=en_US).