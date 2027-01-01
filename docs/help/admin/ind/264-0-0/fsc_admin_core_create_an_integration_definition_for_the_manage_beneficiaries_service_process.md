---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8af2ecbde74f4dde0e487f83ada1b49ff80d6ce1a29aa9c81ce030b2120247a
title: Create Integration Definitions for the Manage Beneficiaries Retail Banking Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_an_integration_definition_for_the_manage_beneficiaries_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_an_integration_definition_for_the_manage_beneficiaries_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e486d3876a2035f6b1833de1c62f9019aa0ce7a5da402009f1e199931aba1683
description: The Manage Beneficiaries Service Process uses the FSC_ManageBeneficiaries integration definition. It calls the API to submit the client’s Manage Beneficiaries request to the core banking system. Use this integration definition, or create your own.
products:
  - Financial Services
release: "264"
---
# Create Integration Definitions for the Manage Beneficiaries Retail Banking Service Process

The Manage Beneficiaries Service Process uses the FSC\_ManageBeneficiaries integration definition. It calls the API to submit the client’s Manage Beneficiaries request to the core banking system. Use this integration definition, or create your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d188876e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d188876e69 ">To create Apex Defined integration definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d188876e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. Select **Apex Defined** as the type.
4. Enter FSC\_ManageBeneficiaries as the name and developer name.
5. Find and select the `fscserviceprocess.ManageBeneficiariesIntegrationProvider` Apex class.
6. Confirm that the attribute value is FSC\_fsc\_integrations\_V1\_0\_0 .
    
    The Attribute Name and Attribute Value fields are automatically populated. To point to a different Named Credential, enter an attribute name and attribute value.
7. Save and activate the definition.

#### See Also

- [Salesforce Help: Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US)
- [Salesforce Help: Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5&language=en_US)