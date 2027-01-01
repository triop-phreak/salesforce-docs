---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13828afe6151404be8af03943549fb038c26c7c0190dfd183467dbe01e01fc57
title: Create a Decision Matrix Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_address_update_decision_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_decision_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3521b640e6a18d30dc1f6d1fc953ba3efbff23c2d42e888ee47445a5adf9d065
description: Create a decision matrix and add your address update service process name and document types. The Address Update Service process uses the Business Rules Engine to create rules using decision matrices and expression sets to show a list of valid document types that a user can select. Document types are a list of supporting documentation that a user can request from a client to validate the client’s new address.
products:
  - Financial Services
release: "264"
---
# Create a Decision Matrix Set

Create a decision matrix and add your address update service process name and document types. The Address Update Service process uses the Business Rules Engine to create rules using decision matrices and expression sets to show a list of valid document types that a user can select. Document types are a list of supporting documentation that a user can request from a client to validate the client’s new address.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104135e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104135e69 ">To set up Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104135e69 ">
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
                OR FSC Service</p>
              <p>OR</p>
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104135e69 ">To use Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104135e69 ">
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
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
        </tbody>
      </table>

A decision matrix matches the input values to a table row and returns the row's output values. The GetAllDocuemntTypesIP Integration Procedure in the FSCAddressUpdate/CreateRequest OmniScript reads the table values. It shows users as picklist values in the Document Type field on the FSCCaseDetailsServiceCatalogRequest FlexCard on the Person Account record page.

1. From the App Launcher, find and select **Business Rules Engine**.
2. In the OmniStudio app, from the navigation bar, select **Lookup Tables**.
3. Click **New**.
4. Click **Decision Matrix**, and then click **Next**.
5. Enter the Name GetAllRequiredDocumentTypes. For Type, select **Standard**. Then click **Save**.
    
    ![New decision matrix](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_address_update/fsc_service_process_address_update_decision_matrix.png)
6. Click the **Related** tab.
7. In the Decision Matrix Versions, click the name of the decision matrix.
8. Click **Add Column**.
    1. In the Column Header enter ProcessName.
    2. For Header Type, select **Input**.
    3. For Data Type select **Text**.
    4. Click **Done**.
9. Click **Add Column**.
    1. In the Column Header enter DocumentTypes.
    2. For Header Type select **Output**.
    3. For Data Type, select **Text**.
    4. Click **Done**.
10. Click **Add Row**.
11. Click the edit icon in the ProcessName box.
    1. Enter the value of your Service Process Definition API Name from the Create an Address Update service process. Press Enter to confirm the name.
12. Click the edit icon in the DocumentTypes box.
    1. In a comma-separated list, enter the document types you created in Create Document Types. Press Enter to confirm the list.
        
        ![Banking decision matrix](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_address_update/fsc_service_process_address_update_decision_matrix_values.png)
13. Click **Save**.
14. To activate the decision matrix, click **Activate**.

#### See Also

- [_Salesforce Help_: Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.decision_matrices.htm&type=5&language=en_US)