---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d4e68c874ef59e298718f9488f4ff6b02532c28d47d3cc3e5620704d93fe8fe
title: Create an Integration Definition for the Estate Planning Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_estate_planning_create_integration_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_estate_planning_create_integration_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8046a4ada33e35371f4204b63d247eba7618ed4edd9e697a8c813f8d2a9d134
description: The Estate Planning service process uses the FSCRtl_EstatePlanning integration definition. It calls the API to submit the client’s estate planning request in the core banking system. You can use this integration definition, or create your own.
products:
  - Financial Services
release: "264"
---
# Create an Integration Definition for the Estate Planning Service Process

The Estate Planning service process uses the FSCRtl\_EstatePlanning integration definition. It calls the API to submit the client’s estate planning request in the core banking system. You can use this integration definition, or create your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d314513e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d314513e57 ">To create Apex Defined integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d314513e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. Select **Apex Defined** as the integration definition type.
4. Enter FSCRtl\_EstatePlanning as the name and developer name of the definition.
5. Find and select the **fscserviceprocess.FSCRtlEstatePlanningIntegrationProvider** Apex class.
6. Confirm that the attribute value is FSC\_fsc\_integrations\_V1\_0\_0.
    
    The Attribute Name and Attribute Value fields are automatically populated. To point to a different Named Credential, enter an attribute name and attribute value.
7. Save and activate the definition.