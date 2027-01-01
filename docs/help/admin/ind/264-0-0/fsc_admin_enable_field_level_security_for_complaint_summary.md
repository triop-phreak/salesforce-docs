---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5c6d4ad5c476c405cb874c8a02ad0e1bd06ab6df48473b9a03da9c23aff924c
title: Enable Field-Level Security for Complaint Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_enable_field_level_security_for_complaint_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_field_level_security_for_complaint_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af11d439a13635133b8dfd4d1dc450517a1e58767a4909035f9580b446c504ef
description: Field-level security determines the access level for each field in an object. Use the Object Manager to enable the Field-Level Security for Complaint Summary field on the Public Complaint object.
products:
  - Financial Services
release: "264"
---
# Enable Field-Level Security for Complaint Summary

Field-level security determines the access level for each field in an object. Use the Object Manager to enable the Field-Level Security for Complaint Summary field on the Public Complaint object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience.</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions where Financial Services
                Cloud and FSC Service Einstein Add-On are enabled.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d151012e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151012e66 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151012e66 ">
              <p>Manage Profiles and Permission Sets </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Use the Object Manager to specify field-level security settings for profiles. For more information, see [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&type=5&language=en_US).

Before you begin, assign the required permissions to your users to use the complaint intake process. See [Assign Complaint Management Permissions to Users](https://help.salesforce.com/s/articleView?id=ind.fsc_assign_permissions_to_users.htm&type=5&language=en_US).

1. From Setup, enter Object Manager in the Quick Find box, and then select **Object Manager**.
2. In the Quick Find box, enter Public Complaint, and select **Public Complaint**.
3. Select **Fields & Relationships**.
4. Select **Complaint Summary**.
5. Click **Set Field-Level Security**.
6. For the profiles that use the complaint intake process, select **Visible** and deselect **Read-Only**.
7. Save your changes.