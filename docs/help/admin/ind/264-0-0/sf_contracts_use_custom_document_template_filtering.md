---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68067e94b34dc48ff73d39c7b184039e820027a678ec7970120e71cd5fb5df61
title: Use Custom Document Template Filtering for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_use_custom_document_template_filtering.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_use_custom_document_template_filtering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21edbae50c9654af662241b188b3a43ccb3e047333c739a9314c02ebd114ab2f
description: Using custom logic, you can filter the templates you want to display for a contract. You can configure a filtering class for each contract type. Only the set of templates that match the custom logic displays in the templates dropdown under the generate action in the Documents tab of a contract.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Use Custom Document Template Filtering for Salesforce Contracts

Using custom logic, you can filter the templates you want to display for a contract. You can configure a filtering class for each contract type. Only the set of templates that match the custom logic displays in the templates dropdown under the generate action in the Documents tab of a contract.

1. Create an apex class that implements an open interface.
    1. From the **Setup** menu, choose **Developer Console**.
    2. From the Developer Console, click **File** | **New** | **Apex Class**.
    3. Enter a name and click **OK**.
    4. Paste the sample code into the dialog box. For more information, see [Sample Apex Code for Document Template Filtering](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_use_custom_document_template_filtering.htm&release=264.0.0&type=5 "Enables you to choose a template to attach to a contract document in run-time. The template list varies based on the interface implementation. The sample implementation includes all active document templates that are applicable to the contract for the user to select.") .
        
        You can modify the sample code (template select logic) to suit your requirements
2. Add Document Template Filter Class by mapping the custom apex class with a contract type.
    
    All active templates display in the Template dropdown if a custom logic is not applied or can't be applied.
    
    1. From **Setup**, enter Contract Type Config in the **Quick Find** box.
    2. Click **Contract Type Config**.
    3. Click **New**.
    4. Enter these details:
        
        - **Contract Type**: Select an option.
            
            ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
            
            Note You can only map one type of config value (custom class name) for each contract type.
        - **Config Type** - Document Template Filter Class
        - **Usage Type** - Document Settings
        - **Config Value** - Select the custom apex class name that you previously added to filter the document templates.
    5. Click **Create**.

## Sample Apex Code for Salesforce Contracts Document Template Filtering

Enables you to choose a template to attach to a contract document in run-time. The template list varies based on the interface implementation. The sample implementation includes all active document templates that are applicable to the contract for the user to select.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:35%">
              <col style="width:65%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5886e175">Parameter</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5886e178">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d5886e175 ">Interface to implement</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5886e178 ">
                  <p>OpenInterface</p>
                  <p style="margin-bottom:0;">Gets a list of templates including active document templates that are applicable to a contract.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d5886e175 ">Input</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5886e178 ">
                  <p>Request map includes these keys:</p>
                  <p>• isActive - true</p>
                  <p>• usageType - Contract_Lifecycle_Management</p>
                  <p>• type - {document type}</p>
                  <p style="margin-bottom:0;">• contractId - {Id of the contract}</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d5886e175 ">Output</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5886e178 ">Output list that contains the document list must be added to outMap with key documentTemplateList.</td>

              </tr>
            </tbody>
          </table>

### Method Signature

```java
global class DocumentTemplateFilter implements industries_clm.OpenInterface {
    public Boolean invokeMethod(String methodName, Map<String, Object> request, Map<String, Object> outMap) {
        system.debug(request);
        List<DocumentTemplate> dTList = [SELECT Id, IsActive, Name, Type, VersionNumber from DocumentTemplate WHERE IsActive = true AND UsageType = 'Contract_Lifecycle_Management' AND Type = 'MicrosoftWord' LIMIT 2];
        system.debug(dTList);
        outMap.put('documentTemplateList', dtList);
        return true;
    }
}
```