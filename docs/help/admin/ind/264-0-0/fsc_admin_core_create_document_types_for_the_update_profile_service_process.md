---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75991c37e11cd39e5169a4e97f92044a79d094ae9d0f288ab9745b1c95c12109
title: Create Document Types for the Wealth Banking Update Profile Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_document_types_for_the_update_profile_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_document_types_for_the_update_profile_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fccfca7432bfd2b8efebf3ff5ce8b7a2a342e941ec118edfb0796ac204fba3d
description: Set up document types to help your users select a supporting documentation type that confirms the client’s profile details.
products:
  - Financial Services
release: "264"
---
# Create Document Types for the Wealth Banking Update Profile Service Process

Set up document types to help your users select a supporting documentation type that confirms the client’s profile details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d156901e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156901e57 ">To create document types for the Update Profile service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156901e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. Turn on Document Checklist.
    1. In Setup, in the Quick Find box, enter Document Checklist, then click **Document Checklist Settings**.
    2. Turn on Checklist Items with Attachments.
2. Create document types.
    1. In Setup, in the Quick Find box, enter Document Type, and then click **Document Type**.
    2. Click **New Document Type**.
    3. Create document types with these labels and names.
        
         
        | Label | Name |
        | --- | --- |
        | Driver's License | Drivers\_License |
        | Marriage Certificate | Marriage\_Certificate |
        | Social Security Card | Social\_Security\_Card |
        | Passport | Passport |
        | Government Issued ID | Government\_Issued\_ID |
3. Save your changes.