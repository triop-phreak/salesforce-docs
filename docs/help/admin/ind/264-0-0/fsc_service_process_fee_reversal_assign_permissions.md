---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee14c12c4b04b058ad068ecc1459499cc6f258ebe7b390fe551f57b5f1e616cc
title: Assign Fee Reversal Service Process Permissions to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_fee_reversal_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cccb8b450533c6f06886035e69ff93d93f5a15a12aaaddb3bd4cd81301a5c8af
description: To configure the Fee Reversal service process, assign permissions.
products:
  - Financial Services
release: "264"
---
# Assign Fee Reversal Service Process Permissions to Users

To configure the Fee Reversal service process, assign permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d306241e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d306241e38 ">To set up Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d306241e38 ">
              <p>Industries Service Process, Industry Service Excellence, and OmniStudio</p>
              <p>Case
                and Service Catalog Request objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>AND</p>
              <p>Financial Services Cloud Extension</p>
              <p>OR</p>
              <p>Financial Services Cloud Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial
                Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d306241e38 ">To use Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d306241e38 ">
              <p>Industries Service Process, Industry Service Excellence, and OmniStudio</p>
              <p>Case, and
                Service Catalog Request Items objects: Read, Create, Edit, Delete</p>
              <p>AND</p>
              <p>Financial
                Services Cloud Extension</p>
              <p>OR</p>
              <p>Financial Services Cloud Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Configure your OmniStudio permissions for users.

1. Assign permission set licenses.
    1. In Setup, in the Quick Find box, enter Users, then click **Users**.
    2. Click a user.
    3. In Permission Set License Assignments, click **Edit Assignments**.
    4. Select **Industry Service Process**, **Industry Service Excellence**, and **OmniStudio**, and **Financial Services Cloud Extension**, or **Financial Services Cloud Basic**, or **Financial Services Cloud Standard**.
    5. Save your changes.
        
        ![Fee reversal permissions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_fee_reversal/fsc_service_process_fee_reversal_perms.png)
2. Update field level security.
    1. In Setup, in the Quick Find box, enter Profiles, then click **Profiles**.
    2. Click a profile.
    3. In Field-Level Security, click **View** for the Case object.
    4. Click **Edit**.
    5. Select **Read Access** and **Edit Access** for Account Name.
    6. Save your changes.
        
        ![Account name field access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_fee_reversal/fsc_service_process_fee_reversal_field_account_name.png)
    7. Similarly, update the field-level security for the **Case Source** field on the Case object. For the profiles using the Fee Reversal Service Process, select **Visible** and deselect **Read-Only**.
3. Update object permissions.
    1. In Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click **Edit** for a profile.
    3. In Standard Object Permissions, select **Read**, **Create**, and **Edit** for Case object.
    4. Save your changes.
    5. Complete these steps for Service Catalog Requests, Service Catalog Item Dependencies, and Service Catalog Request Related Items objects.

#### See Also

- [_Salesforce Help_: Setup OmniStudio Standard User Permission Sets](https://help.salesforce.com/s/articleView?id=xcloud.os_setup_omnistudio_standard_user_permission_sets_6542.htm&type=5&language=en_US)