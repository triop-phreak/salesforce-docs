---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa6aa741cc2f048bfc68bd970aca88041d8296349e9c9cf0167c0b8074f666b8
title: Assign Address Update Service Process Permissions to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_processes_address_update_user_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_processes_address_update_user_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcb0739cf175cc552f12aacd7b2676bb7136cfa16dfbce5d327b419b23ac6cb6
description: To configure the Address Update Service Process, assign permissions.
products:
  - Financial Services
release: "264"
---
# Assign Address Update Service Process Permissions to Users

To configure the Address Update Service Process, assign permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d141266e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d141266e69 ">To set up Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d141266e69 ">
              <p>Industries Service Process, Industry Service Excellence, OmniStudio, Document
                Checklist, Business Rules Engine</p>
              <p>Case, Service Catalog Request, and Document
                Checklist Items objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>Decision Matrix, Decision Matrix Columns, Decision Matrix Rows,
                Decision Matrix Versions, Expression Set, Expression Set Object Aliases,
                Expression Set Step Relationships, Expression Set Versions objects Read, Create,
                Edit, Delete, View All Records</p>
              <p>AND</p>
              <p>Financial Services Cloud Extension
                OR FSC Sales</p>
              <p>OR</p>
              <p><span>Financial Services Cloud</span>
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d141266e69 ">To use Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d141266e69 ">
              <p>Industries Service Process, Industry Service Excellence, OmniStudio, Document
                Checklist, and Business Rules Engine</p>
              <p>Case, Service Catalog Request, and Document
                Checklist Items objects: Read, Create, Edit, Delete</p>
              <p>Decision Matrix,
                Decision Matrix Columns, Decision Matrix Rows, Decision Matrix Versions,
                Expression Set, Expression Set Object Aliases, Expression Set Step Relationships,
                Expression Set Versions objects: Read, View All Records</p>
              <p>AND</p>
              <p>Financial
                Services Cloud Extension</p>
              <p>OR</p>
              <p><span>Financial Services Cloud</span>
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Assign permission set licenses.
    1. In Setup, in the Quick Find box, enter Users, then click **Users**.
    2. Click a user.
    3. In Permission Set License Assignments, click **Edit Assignments**.
    4. Select **Industry Service Process**, **Industry Service Excellence**, **OmniStudio, Document Checklist**, **Rule Engine Runtime**, **and Financial Services Cloud Extension**, or **Financial Services Cloud Basic**, or **Financial Services Cloud Standard**.
    5. Save your changes.
        
        ![Permissions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_address_update/fsc_service_process_address_update_permissions.png)
2. Update field level security.
    1. In Setup, click **Object Manager**.
    2. In the Quick Find box, enter Case, then click **Case**.
    3. Click **Fields & Relationships**.
    4. Click **Account Name**.
    5. Click **Set Field-Level Security**.
    6. Select **Visible** for the profiles using Address Update Service Process.
    7. Deselect Read-Only for the profiles using Address Update Service Process.
    8. Save your changes.
        
        ![Account name field level security](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_address_update/fsc_service_process_address_update_object_perm.png)
    9. Similarly, update the field-level security for the **Case Source** field on the Case object. For the profiles using the Address Update Service Process, select **Visible** and deselect **Read-Only**.
3. Update object permissions.
    1. In Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click **Edit**.
    3. In Standard Object Permissions, select **Read**, **Create**, **Edit**, **Delete**, and **View All Records** for Document Checklist Items object.
    4. Save your changes.
        
        ![Document checklist items permissions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_address_update/fsc_service_process_address_update_document_perms.png)
    5. Complete these steps for Cases, Service Catalog Requests, Service Catalog Item Dependencies, Service Catalog Request Related Items, Expression Set, Expression Set Object Aliases, Expression Set Step Relationships, Expression Set Versions, Decision Matrix, Decision Matrix Columns, Decision Matrix Rows, and Decision Matrix Versions objects.