---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b76dda5f9d2ab4d5503220e113400bb35578abbe6c81f68a96448c50f7ace9ad
title: Add Members to Participant Groups in Compliant Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_cds_add_participant_group_member.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_add_participant_group_member.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee58330cc4a5fc27486e9273220147b2b6d5e1426f2417ca0b2b688c54f8c7fb
description: Add users or participant groups to a participant group when they play the same role in record interactions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add Members to Participant Groups in Compliant Data Sharing

Add users or participant groups to a participant group when they play the same role in record interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1731e105">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1731e105 ">To configure participants groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1731e105 ">Configure Compliant Data Sharing System Permission</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Participant, and then select **Participant Groups**.
2. On the Participant Groups setup page, select the desired group.
3. On the Participant Groups setup page for the group you created, click **Add Member**.
4. To add a user, select **People** from the dropdown list.
5. To add a participant group, select **Group** from the dropdown list.
6. Enter the name of the user or participant group to add, and select it from the dropdown list.
7. Click **Save**.

Assign the participant group as a participant on a record.