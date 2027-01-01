---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f44460eaadd9839bd96c1a62d013bc43313cbe65075ded7d04550e4143355b14
title: Assign Permission Sets to Use Invocable Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_assign_permission_sets_to_use_invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_assign_permission_sets_to_use_invocable_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2810e0d39c2d4e6c7722b0d17082a079fca117cbe2583fc1be850f1cbde97cc5
description: Assign permission sets to the user to access the invocable actions in the Communications, Media, and Energy managed package. To use invocable actions, migrate your org from the managed package licenses to the permission set licenses, before assigning the CME Agentforce permission set.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Assign Permission Sets to Use Invocable Actions

Assign permission sets to the user to access the invocable actions in the Communications, Media, and Energy managed package. To use invocable actions, migrate your org from the managed package licenses to the permission set licenses, before assigning the CME Agentforce permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d400172e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d400172e69 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d400172e69 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Open the user's record.
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. Move these permission sets to the Enabled Permission Sets list.
    
    - CME Agentforce
    - CME Agentforce Custom Permission
5. Save your changes.

#### See Also

- [Invocable Actions in Communications, Media, and Energy & Utilities Managed Package](https://help.salesforce.com/s/articleView?id=ind.comms_invocable_actions_in_cme_managed_package.htm&language=en_US)
- [Access Salesforce Industries CME Features and Functionality](https://help.salesforce.com/s/articleView?id=ind.comms_t_access_salesforce_industries_cme_features_and_functionality_243125.htm&language=en_US)