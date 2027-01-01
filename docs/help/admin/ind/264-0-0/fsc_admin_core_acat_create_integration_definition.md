---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e975c58f510a443fdfe45da54181c3633c875be227399bcc07817a92327a4b1b
title: Create an Integration Definition for the Initiate Automated Customer Account Transfer Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_acat_create_integration_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_create_integration_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5107ddff6e6f1d4b64358be30b2bea00974360840e80bd5c2acfd830c5ae402a
description: The Initiate Automated Customer Account Transfer service process uses the FSC_InitiateAutomatedAccountTransfer integration definition. It calls the API to submit the client’s Initiate Automated Account Transfer request to the core banking system. Use this integration definition, or create your own.
products:
  - Financial Services
release: "264"
---
# Create an Integration Definition for the Initiate Automated Customer Account Transfer Service Process

The Initiate Automated Customer Account Transfer service process uses the FSC\_InitiateAutomatedAccountTransfer integration definition. It calls the API to submit the client’s Initiate Automated Account Transfer request to the core banking system. Use this integration definition, or create your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d280272e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d280272e57 ">To create Apex Defined integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d280272e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. Select **Apex Defined** as the integration definition type.
4. Enter FSC\_InitiateAutomatedAccountTransfer as the name and developer name of the definition.
5. Find and select the **fscserviceprocess.FSCWlthInitAutomatedAcctTrfrIntegPrvd** Apex class.
6. Confirm that the attribute value is FSC\_fsc\_integrations\_V1\_0\_0.
    
    The Attribute Name and Attribute Value fields are automatically populated. To point to a different Named Credential, enter an attribute name and attribute value.
7. Save and activate the definition.