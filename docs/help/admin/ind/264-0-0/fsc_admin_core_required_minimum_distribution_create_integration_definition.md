---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 829180c4a86008292cd7e723062c456e6a6e867ab918023ee2a9f24e16e773f2
title: Create Integration Definitions for the Set Up Required Minimum Distribution Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_required_minimum_distribution_create_integration_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_create_integration_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d71d0a3e54c122669ed0f0cb4130e52a434ce609f20866931099812d0014026
description: The Set Up Required Minimum Distribution Service Process uses the FSCWlth_SetupRequiredMinimumDistribution and FSCWlth_RqrMinDstrGetBankAccountDetails integration definitions. It calls the API to submit the client’s Set Up Required Minimum Distribution request to the core banking system. You can use these integration definitions, or create your own.
products:
  - Financial Services
release: "264"
---
# Create Integration Definitions for the Set Up Required Minimum Distribution Service Process

The Set Up Required Minimum Distribution Service Process uses the FSCWlth\_SetupRequiredMinimumDistribution and FSCWlth\_RqrMinDstrGetBankAccountDetails integration definitions. It calls the API to submit the client’s Set Up Required Minimum Distribution request to the core banking system. You can use these integration definitions, or create your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d158576e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158576e57 ">To create Apex Defined integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158576e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. Create an integration definition.
    1. Select **Apex Defined** as the type.
    2. Enter FSCWlth\_SetupRequiredMinimumDistribution as the name and developer name.
    3. Find and select the **fscserviceprocess.FSCWlthSetupRequiredMinDstrIntegPrvd** Apex class.
    4. Confirm that the Attribute Value is FSC\_wealth\_integrations\_V1\_0\_0.
        
        The Attribute Name and Attribute Value fields are automatically populated. To point to a different Nnamed Credential, enter an attribute name and attribute value.
    5. Save and activate the definition.
4. Create another integration definition following the same process.
    1. For Type, select **Apex Defined**.
    2. For Name and Developer name, enter FSCWlth\_RqrMinDstrGetBankAccountDetails.
    3. Search for and select the **fscserviceprocess.FSCWlthRqrMinDstrGetBankAcctDtlIntegPrvd** Apex class.
    4. Confirm that the Attribute Value is FSC\_wealth\_integrations\_V1\_0\_0.
    5. Save and activate the definition.