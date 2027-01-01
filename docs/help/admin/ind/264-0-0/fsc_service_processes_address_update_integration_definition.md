---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 388b0002ef98661414f6b005bdb6facf80e12eb3ca2b3d049f1547cf15430057
title: Create an Integration Definition for Address Update Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_processes_address_update_integration_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_processes_address_update_integration_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98131f0545b7e868263d877fecd619fd09c611c0687c3cf237d528a378107481
description: The Address Update Service Process uses address_update_integration_definition integration definition. It calls the API to update the client’s address and the financial accounts in the core banking system. You can use this integration definition, or create your own.
products:
  - Financial Services
release: "264"
---
# Create an Integration Definition for Address Update Service Process

The Address Update Service Process uses address\_update\_integration\_definition integration definition. It calls the API to update the client’s address and the financial accounts in the core banking system. You can use this integration definition, or create your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d258081e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d258081e69 ">To set up Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d258081e69 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d258081e69 ">To use Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d258081e69 ">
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

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important You must use the API name address\_update\_integration\_definition for the integration definition. This exact API name is referenced in the Address Update flow. If you use a different name, the flow fails during execution. If you've already created the integration definition with a different name, update the IntegrationDefinition variable in the Address Update flow to match your integration definition's Developer name.

1. In Setup, in the Quick Find box, enter Integrations Definitions, and then select **Integrations Definitions**.
2. Click **\+ New**.
3. Create an Integration Definition with these settings:
    1. For Type, select **Apex Defined**.
    2. For Name and Developer name, enter address\_update\_integration\_definition.
        
        ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_warning.png)
        
        Warning The Developer name must be exactly address\_update\_integration\_definition. This name is referenced by the Address Update Salesforce Flow and is required for the Install from Template process to work correctly.
    3. Click **Next**.
    4. For Apex Class, select **auto\_fsc\_common\_service\_processes.AddressUpdateProcessBaseIntegrationProvider**.
    5. For Attribute Value, select the new named credential that you create.
        
        ![Apex class integration definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_address_update/fsc_service_process_address_update_apex_class.png)
        
        See [Connect to MuleSoft and Create a Named Credential](https://help.salesforce.com/s/articleView?id=ind.fsc_service_processes_named_credential.htm&type=5&language=en_US).
    6. Save the definition and then click **Activate**.