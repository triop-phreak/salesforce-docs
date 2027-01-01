---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38bfde49c185524796a4544fe7a8cef15b1b751c90cdca8b585be77bfde044a6
title: Create an Expression Set for Address Update Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_address_update_expression_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_expression_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be3c8491541d5904470a87b1e9d606466004beb9d079c3c55876f313615db225
description: Create an expression set to read the values in the decision matrix and populate the values in the document type.
products:
  - Financial Services
release: "264"
---
# Create an Expression Set for Address Update Service Process

Create an expression set to read the values in the decision matrix and populate the values in the document type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d254149e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254149e69 ">To set up Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254149e69 ">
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
              <p>Financial Services Cloud
                Extension</p>
              <p>OR</p>
              <p>Financial Services Cloud Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial
                Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254149e69 ">To use Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254149e69 ">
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
                Services Cloud Extension OR FSC Service</p>
              <p>OR</p>
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Business Rules Engine**.
2. In the OmniStudio app, from the navigation bar, select **Expression Sets**.
3. Click **New**.
4. Enter Name GetAllDocumentTypes and select Usage Type Default.
5. Click **Save**.
    
    ![New expression set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_address_update/fsc_service_process_address_update_new_expression_set.png)
6. In the Expression Set Versions, click the version name.
7. To add the decision matrix, click **Open in Expression Set Builder**.
    1. Click **Elements** icon.
    2. Drag the **Lookup Table** element onto the expression set canvas.
    3. In the Search Lookup Table box, select GetAllRequiredDocumentType.
        
        ![Save the expression set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_address_update/fsc_service_process_address_update_expression_set_elements.png)
8. Set the properties for the expression set.
    1. Click the cog icon.
    2. Enter a start date time and an end date time for the expression set.
    3. Enter a rank number.
9. Set the element details for the expression set.
    1. Click the element details icon.
    2. Select **Include in Output**.
10. Save and activate the expression set.

#### See Also

- [_Salesforce Help_: Expression Sets](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&type=5&language=en_US)