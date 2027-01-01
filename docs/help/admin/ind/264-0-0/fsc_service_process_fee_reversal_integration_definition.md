---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c92e1580692283c905cae52edd8e0c0b4d3fef6f3d06246cc8fe307a68895a38
title: Create Integration Definitions for Fee Reversal Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_fee_reversal_integration_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_integration_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a3093c95a7f87eacb47ca95af89c373b47997066e0712b53382eb67b77f3870
description: The Fee Reversal service process uses two integration definitions, fee_reversal_integration_definition and FSC_GetTransaction.
products:
  - Financial Services
release: "264"
---
# Create Integration Definitions for Fee Reversal Service Process

The Fee Reversal service process uses two integration definitions, fee\_reversal\_integration\_definition and FSC\_GetTransaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d324854e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d324854e38 ">To set up Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d324854e38 ">
              <p>Industries Service Process, Industry Service Excellence, and OmniStudio</p>
              <p>Case
                and Service Catalog Request objects Read, Create, Edit, Delete, View All
                Records</p>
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d324854e38 ">To use Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d324854e38 ">
              <p>Industries Service Process, Industry Service Excellence, and OmniStudio</p>
              <p>Case, and
                Service Catalog Request Items objects: Read, Create, Edit, Delete</p>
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

The fee\_reversal\_integration\_defintion integration definition stores these two values:

- Named credential: The external endpoint where fee reversal API is implemented (example MuleSoft).
- Apex provider: It handles the logic of calling the endpoint and updating the SvcCatalogReqExtdAttrVal records for the Fee Reversal response attributes with the API response.

The FSC\_GetTransaction integration definition calls the API to get the Financial Account Transactions from the MuleSoft endpoint where the external banking systems have been deployed.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important You must use the exact API names specified in this topic for both integration definitions. The names fee\_reversal\_integration\_definition and FSC\_GetTransaction are referenced in the Fee Reversal flow. If you use different names, the flow fails during execution.

1. In Setup, in the Quick Find box, enter Integrations Definitions, and then select **Integrations Definitions**.
2. Click **\+ New**.
3. Create an Integration Definition with these settings:
    1. For Type, select **Apex Defined**.
    2. For Name and Developer Name, enter fee\_reversal\_integration\_definition.
        
        ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_warning.png)
        
        Warning The Developer Name must be exactly fee\_reversal\_integration\_definition. This name is referenced by the Fee Reversal Salesforce Flow and is required for the Install from Template process to work correctly.
    3. Click **Next**.
    4. For Apex Class, select **auto\_fsc\_common\_service\_processes.FeeReversalProcessBaseIntegrationProvider**.
    5. For Attribute Value, select the new named credential that you create.
        
        ![Apex class fee reversal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_fee_reversal/fsc_service_process_fee_reversal_integration_definition.png)
        
        See [Connect to MuleSoft and Create a Named Credential](https://help.salesforce.com/s/articleView?id=ind.fsc_service_processes_named_credential.htm&type=5&language=en_US).
    6. Save the definition and then click **Activate**.
4. Create a second Integration Definition with these settings:
    1. For Type, select **Apex Defined**.
    2. For Name and Developer Name, enter FSC\_GetTransaction.
    3. Click **Next**.
    4. For Apex Class, select **auto\_fsc\_common\_service\_processes.TransactionServiceBaseIntegrationProvider**.
    5. Save the definition and click **Activate**.