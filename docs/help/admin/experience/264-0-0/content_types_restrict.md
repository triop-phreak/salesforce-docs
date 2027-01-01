---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81e6c8acdda900c4eecf26e6cb8d0546cc72d575aa375c9b9107d9fd6d3e719d
title: Restrict Record Types in a Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/content_types_restrict.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.content_types_restrict.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ad8c8c716e1ea07404615e4e7a1e39044795ede84c504754d241cbac98bdda7
description: Library administrators can choose which record types are available in a library. They can also set the default record type for publishing content to the library.
products:
  - Experiences
release: "264"
---
# Restrict Record Types in a Library

Library administrators can choose which record types are available in a library. They can also set the default record type for publishing content to the library.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Record types available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Record types available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26586e111">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26586e111 ">To restrict record types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26586e111 ">
              <p>Manage record types and layouts for Files</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Salesforce CRM
                Content</p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the Libraries tab, select a library from the **My Libraries** area.
2. Click **Record Types**.
3. Optionally, change the default record type for the library.
4. Select the Restrict the record types available in the library checkbox.
5. Select one or both of the following options:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d26586e175-option" id="d26586e179">Allow content with any record type to be linked to this library</th><td style="vertical-align:top;" headers="d26586e175-desc d26586e179">Select this option if you want to enable content published in other libraries to be shared to the library where you have restricted record types. The content in other libraries can be shared regardless of the record types used.</td></tr><tr class=""><th style="vertical-align:top;" headers="d26586e175-option" id="d26586e188">Do not apply record type restrictions to existing content</th><td style="vertical-align:top;" headers="d26586e175-desc d26586e188">Select this option if you don’t want to receive warnings regarding existing content in the library. You won’t be alerted if existing content uses record types that you exclude from the library. This option refers to notifications only; existing content is not affected by restricted record types.</td></tr></tbody></table>
6. For each record type that you want to allow in the library, move it from the Available Record Types list to the Selected Record Types list, and click **Save**.

- If the library already contains published content, selecting the Restrict the record types available in the library option automatically moves all the record types used by the published content to the Selected Record Types list.
- Deselecting the Restrict the record types available in the library option automatically moves any record types in the Selected Record Types list to the Available record Types list.
- When changing a file's managing library, the file's record type must be permitted in the new managing library.
- When sharing a file with a library, the file's record type must be permitted in the shared library unless the Allow content with any record type to be linked to this library option is selected for the shared library.
- When the default record type for a user's profile differs from the default record type for a library, the user profile default takes priority when a user with that profile shares a file with the library. _General_ is used as the default record type when no default is set for the user profile.
- When there are no record types in common between a user profile and a library, the default record type for a library is available to users with that user profile who are sharing files with the library.