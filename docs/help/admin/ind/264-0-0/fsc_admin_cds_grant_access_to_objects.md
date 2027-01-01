---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fbf2d2114e1edaa573041a2adc91fad827b6daac220b0740bc3a428ce6b7e15
title: Grant User Access to Objects and Participant Objects and Fields in Compliant Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_cds_grant_access_to_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_grant_access_to_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4d7b6fc21cd2baf18caf404e19a93ad0a9e1f6c322449301f5fe2d997f80458
description: To create and edit participant records, users need access to the parent objects and to the participant object’s Active field.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Grant User Access to Objects and Participant Objects and Fields in Compliant Data Sharing

To create and edit participant records, users need access to the parent objects and to the participant object’s Active field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3861e105">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3861e105 ">To configure participant groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3861e105 ">Configure Compliant Data Sharing System Permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3861e105 ">To be a member of a participant group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3861e105 ">Use Compliant Data Sharing System Permission</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

For example, Account and Account Participant objects share a master-detail relationship, as do the Opportunity and Opportunity Participant objects. As such, participant record level access derives from the parent Account or Opportunity object.

A user’s profile must allow read, create, edit, and delete access to the parent object for a user to create, edit, and delete related participant records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/images/icon_note.png)

Note To view records, enable read access to the Active field on the participant object.

To mark participants as active, enable edit access to the Active field on the participant object.

Validate a user’s access levels for the parent objects and related participant fields.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click **Edit** next to the profile that you want to change.
3. In Standard Object Permissions, validate that the profile has Read, Create, Edit, and Delete permissions to the parent object, such as Account. If not, grant the permissions and click **Save**.
4. In Field-Level Security, Standard Field-Level Security, click **View** next to Account Participant.
    
    If you can’t find the Field-Level Security section, make sure that you’re not editing the profile. Use CTRL+f to find the section.
5. Validate that the profile has Read and Edit access to the Active field on the Participant object. If not, grant the permissions and click Save.
    
    ![Account Participant Field Level Security](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/compliant_data_sharing/images/fsc_admin_active_checkbox.PNG)
6. Repeat steps 3 through 5 for other objects and user profiles.

#### See Also

- [Edit Object Permissions in Profiles](https://help.salesforce.com/articleView?id=perm_sets_object_perms_edit.htm&language=en_US)
- [Field Level Security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US)