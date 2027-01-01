---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1381b4f12f32a7d65b88966e264f32b8e9bc788e2c3b612f75bbff5fd027d73b
title: Configure a Participant Role for an Account Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_key_account_management_configure_participant_role.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_configure_participant_role.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abd6cff0c52a781426aee1f1e56ba45b893a506e2f1394ba286afefe9a59ded2
description: Help account managers implement an account plan by adding participant users.
products:
  - Life Sciences
release: "264"
---
# Configure a Participant Role for an Account Plan

Help account managers implement an account plan by adding participant users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103943e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103943e66 ">To create a participant role:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103943e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter and select **Participant Roles**.
2. Click **New**.
3. Enter a name for the participant role.
    
    The API name is automatically populated.
4. For the parent object, select **Account Plan**.
5. Select **Read/Write** as the default access level, and then select **Active**.
6. Save your changes.