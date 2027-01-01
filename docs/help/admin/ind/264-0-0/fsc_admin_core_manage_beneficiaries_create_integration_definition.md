---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b2313bc17237da64c0bda5559a25e9b4129a86375ae478bd2dde33419aa4a5d
title: Create Integration Definitions for the Manage Beneficiaries Wealth Banking Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_manage_beneficiaries_create_integration_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_manage_beneficiaries_create_integration_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c87fe805be95335c0cc20dc3debbefcce7bc86cafbff19c7f3526b7c11c6c4df
description: The Manage Beneficiaries Service Process uses the FSCWlth_ManageBeneficiaries and FSCWlth_GetBeneficiaryDetails integration definitions. It calls the API to submit the client’s Manage Beneficiaries request to the core banking system. You can use these integration definitions, or create your own.
products:
  - Financial Services
release: "264"
---
# Create Integration Definitions for the Manage Beneficiaries Wealth Banking Service Process

The Manage Beneficiaries Service Process uses the FSCWlth\_ManageBeneficiaries and FSCWlth\_GetBeneficiaryDetails integration definitions. It calls the API to submit the client’s Manage Beneficiaries request to the core banking system. You can use these integration definitions, or create your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d279738e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d279738e57 ">To create Apex Defined integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d279738e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. Select **Apex Defined** as the integration definition type.
4. Enter FSCWlth\_ManageBeneficiaries as the name and developer name of the definition.
5. Find and select the **fscserviceprocess.FSCWlthManageBeneficiariesIntegProvider** Apex class.
6. Confirm that the attribute value is FSC\_wealth\_integrations\_V1\_0\_0.
    
    The Attribute Name and Attribute Value fields are automatically populated. To point to a different Nnamed Credential, enter an attribute name and attribute value.
7. Save and activate the definition.
8. Similarly, create another integration definition with these values.
    1. Select **Apex Defined** as the type.
    2. Enter FSCWlth\_GetBeneficiaryDetails as the name and developer name.
    3. Find and select the **fscserviceprocess.FSCWlthBeneficiaryDetailsSrvcIntegPrvd** Apex class.
    4. Confirm that the attribute value is FSC\_wealth\_integrations\_V1\_0\_0.
9. Save and activate the definition.