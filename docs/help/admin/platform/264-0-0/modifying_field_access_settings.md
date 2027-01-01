---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b3c3431169e5418cd0cbd9ccbdb80e0ebc31e70326ff305482b40ea17487895
title: Modify Field Access Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/modifying_field_access_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.modifying_field_access_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39cb671d154cac48224e016f56e46a15af6dc223259eec6ed2adff327cc7be0f
description: From the field accessibility grid, you can change a field’s accessibility in the page layout or in field-level security.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Modify Field Access Settings

From the field accessibility grid, you can change a field’s accessibility in the page layout or in field-level security.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34990e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34990e79 ">To view field accessibility:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34990e79 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34990e79 ">To change field accessibility:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34990e79 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Profiles and Permission
                Sets</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Object Manager, select an object, and then click **Fields & Relationships**.
2. Select a field and click **View Field Accessibility**.
3. Select a field from the dropdown, and then click a cell in the table to change the field's accessibility.
4. In the Field-Level Security section of the page, specify the field's access level for the profile.
    
    - If you want users to be able to read and edit the field, select **Visible**.
    - If you want users to be able to read but not edit the field, select **Visible** and **Read-Only**.
    - If you don’t want users to be able to read or edit the field, make sure both options are deselected.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note We recommend that you use field-level security to control users’ access to fields rather than creating multiple page layouts to control field access.
5. In the Page Layout section:
    - Select the Remove or change editability radio button and then change the field access properties for the page layout. These changes will affect all profile and record type combinations that currently use this page layout.
    - Alternatively, you can select the Choose a different page layout radio button to assign a different page layout to the profile and record type combination.

#### See Also

- [What Determines Field Access?](https://help.salesforce.com/s/articleView?id=platform.customize_fieldaccess.htm&release=264.0.0&type=5 "Several factors control whether users can view and edit specific fields in Salesforce. You can control users’ access to fields at the record type, user, or field level.")