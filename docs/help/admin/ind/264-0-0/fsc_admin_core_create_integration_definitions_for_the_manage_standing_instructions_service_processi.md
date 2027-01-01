---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5a7f092ce031865971e5c8227836328ff7beb878d5c134038f2454daa4986c1
title: Create Integration Definitions for the Manage Standing Instructions Service ProcessI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_integration_definitions_for_the_manage_standing_instructions_service_processi.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definitions_for_the_manage_standing_instructions_service_processi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72d5e6a56b7422f650358aa73769482468997c3edb07ba50e3e215940f1971ab
description: ​​The Manage Standing Instructions service process uses the FSCWlth_ManageStandingInstructions and FSCWlth_GetStandingInstructionDetails integration definitions. It calls the API to submit the client’s Manage Standing Instructions request to the core banking system. You can use these integration definitions, or create your own.
products:
  - Financial Services
release: "264"
---
# Create Integration Definitions for the Manage Standing Instructions Service ProcessI

​​The Manage Standing Instructions service process uses the `FSCWlth_ManageStandingInstructions` and `FSCWlth_GetStandingInstructionDetails` integration definitions. It calls the API to submit the client’s Manage Standing Instructions request to the core banking system. You can use these integration definitions, or create your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177653e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177653e63 ">To create Apex Defined integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177653e63 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. Create an integration definition.
    1. Select **Apex Defined** as the type.
    2. Enter FSCWlth\_ManageStandingInstructions as the name and developer name.
    3. Find and select the `fscserviceprocess.FSCWlthManageStndInstrIntegProvider` Apex class.
    4. Confirm that the Attribute Value is FSC\_wealth\_integrations\_V1\_0\_0.
        
        The Attribute Name and Attribute Value fields are automatically populated. To point to a different Named Credential, enter an attribute name and attribute value.
    5. Save and activate the definition.
4. Create another integration definition following the same process.
    1. Select **Apex Defined** as the type.
    2. Enter FSCWlth\_GetStandingInstructionDetails as the name and developer name.
    3. Find and select the `fscserviceprocess.FSCWlthManageStndInstrSvcIntegProvider` Apex class.
    4. Confirm that the Attribute Value is FSC\_wealth\_integrations\_V1\_0\_0.
    5. Save and activate the definition.

#### See Also

- [Salesforce Help: Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US)
- [Salesforce Help: Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5&language=en_US)