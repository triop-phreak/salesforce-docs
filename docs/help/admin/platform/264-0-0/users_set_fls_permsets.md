---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e674c2776d73538d14b53e65a1b480452242f3101b36fdf6727ef7e79ee9d9c8
title: Enable Field-Level Security for Permission Sets during Field Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_set_fls_permsets.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_set_fls_permsets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9fa3f1527d8d51cbad52ce836d990c8880fe2b8edccb2b6f57b13a65c2c234e
description: Set field-level security for a field on permission sets instead of profiles.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Enable Field-Level Security for Permission Sets during Field Creation

Set field-level security for a field on permission sets instead of profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59270e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59270e54 ">To enable setting field-level security for permission sets instead of profiles during
              field creation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59270e54 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter User Management Settings, and then select **User Management Settings**.
2. Enable **Field-Level Security for Permission Sets during Field Creation**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_example.png)

Example

To follow best practices for user access control, you plan to assign permissions through permission sets and permission set groups. For easier permission set management, turn on **Field-Level Security for Permission Sets during Field Creation**. When you create a field, you can then set field-level security on your permission sets as part of the workflow.

Now when you create a field on an object, set field-level security on a field, or change a field’s type, you assign field-level security for permission sets instead of profiles.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note The View Field Accessibility page doesn’t currently support permission sets.

#### See Also

- [Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US)
- [Set Field-Level Security for a Field on All Permission Sets](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls_permsets.htm&release=264.0.0&type=5 "Set field-level security for a field on permission sets. This option is an alternative to setting field-level security for a field on profiles.")