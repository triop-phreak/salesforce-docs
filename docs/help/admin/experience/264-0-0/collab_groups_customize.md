---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb9931de61c6bdfda7f5cdb00916d391f51c8f43c4ba10b01acc4ea2e020e9b8
title: Customize Chatter Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_groups_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_groups_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d837011533b1c53be401b4cf00c2efe6a472917bbb01262f5d9cb80d5faf92b4
description: Use record types to create group types with the layout and branding that you want. Then you can create custom groups.
products:
  - Experiences
release: "264"
---
# Customize Chatter Groups

Use record types to create group types with the layout and branding that you want. Then you can create custom groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55951e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55951e54 ">To create record types for groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55951e54 ">“Create and Edit Record Types for Groups”</td>

          </tr>
        </tbody>
      </table>

Creating a group record type creates a group type that users can choose when they create Chatter groups.

1. From Setup, enter Groups in the Quick Find box, then select **Record Type**.
2. Click **New**.
3. Choose an existing record type as the basis for the new group type.
4. Enter a label and the name of the new record type.
    
    The label appears when users select a group type. The name is the unique API name.
5. Enter a description, which is visible to users.
6. To activate the record type, select **Active**.
7. To make the record type available to users with a particular profile, select **Make Available** next to that profile. To enable it for the group type for all profiles, select the checkbox in the header row.
8. Click **Next**.
9. Choose a page layout option for records of this type.
10. Save the record type.