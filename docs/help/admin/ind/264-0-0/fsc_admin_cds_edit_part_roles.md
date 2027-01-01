---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b37ad792e5bb2f31ae95c56cef28a9df97db93303e0d61552f0f662c06a7dd0
title: Review and Edit Participant Roles for Compliant Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_cds_edit_part_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_edit_part_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4da7907e611496a624ed8ff2aba5a741223a0e08242ffaad788b2ec3cff772c6
description: View, change, and delete participant roles from the Participant Roles page in Setup.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Review and Edit Participant Roles for Compliant Data Sharing

View, change, and delete participant roles from the Participant Roles page in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2558e105">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2558e105 ">To view, change, and delete participant roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2558e105 ">Configure Compliant Data Sharing System Permission</td>

          </tr>
        </tbody>
      </table>

You can rename, activate or deactivate, or change the default access level for a participant role on the Participant Roles Setup page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/images/icon_note.png)

Note You can’t delete or deactivate a participant role that has existing account participant or opportunity participant records. Delete the participant records first.

1. From Setup, in the Quick Find box, enter Compliant, and then select **Participant Roles**. If Participant Roles exist, a list of existing roles is shown.
2. To delete a participant role that hasn’t been used, click **Del** next to its name.
3. Click **Edit** next to a participant role to see its details.
4. You can change names, the default access level, and whether the role is active. You can’t change a role’s parent object.
5. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/images/icon_note.png)
    
    Note When the default access level is changed for a role, it triggers updates to share table entries for all records that have been assigned that role. The update process can take some time to complete. When the update completes, a notification email is sent and an entry is added to the Setup Audit Trail describing the changes.

#### See Also

- [Monitor Setup Changes with Setup Audit Trail](https://help.salesforce.com/articleView?id=admin_monitorsetup.htm&language=en_US)