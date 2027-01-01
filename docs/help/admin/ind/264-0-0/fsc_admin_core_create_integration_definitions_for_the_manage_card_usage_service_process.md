---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c1647107de3aabcdf371be5e11daa1db04b32611b3eeb21940bcde6d78ee8b2
title: Create Integration Definitions for the Manage Card Usage Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_integration_definitions_for_the_manage_card_usage_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definitions_for_the_manage_card_usage_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7429c327e615f7e12d7401bb261e64844ca4dafe90ea1537a6c375b46ba505f
description: The Manage Card Usage Service Process uses the FSCRtl_ManageCardUsage, FSCRtl_FetchCardLimits, and FSCRtl_FetchCardControls integration definitions. The service process calls the API to submit the client’s Manage Card Usage request to the card management system. You can use these integration definitions, or create your own.
products:
  - Financial Services
release: "264"
---
# Create Integration Definitions for the Manage Card Usage Service Process

The Manage Card Usage Service Process uses the FSCRtl\_ManageCardUsage, FSCRtl\_FetchCardLimits, and FSCRtl\_FetchCardControls integration definitions. The service process calls the API to submit the client’s Manage Card Usage request to the card management system. You can use these integration definitions, or create your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d198828e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d198828e57 ">To create Apex Defined integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d198828e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. Select **Apex Defined** as the integration definition type.
4. Enter FSCRtl\_ManageCardUsage as the name and developer name of the integration definition.
5. Find and select the `fscserviceprocess.FSCRtlMngCardUseIntegPrvd` Apex class.
6. Confirm that the attribute values are FSC\_retail\_credit\_integrations\_V1\_0\_0, FSC\_retail\_savings\_integrations\_V1\_0\_0, and FSC\_retail\_current\_integrations\_V1\_0\_0.
    
    The Attribute Name and Attribute Value fields are automatically populated. To point to a different Named Credential, enter an attribute name and attribute value.
7. Save and activate the definition.
8. Similarly, create another integration definition with these values.
    1. Select **Apex Defined** as the type.
    2. Enter FSCRtl\_FetchCardLimits as the name and developer name.
    3. Find and select the `fscserviceprocess.FSCRtlFetchCardLimits` Apex class.
    4. Confirm that the attribute values are FSC\_retail\_credit\_integrations\_V1\_0\_0, FSC\_retail\_savings\_integrations\_V1\_0\_0, and FSC\_retail\_current\_integrations\_V1\_0\_0.
9. Save and activate the definition.
10. Similarly, create another integration definition with these values.
    1. Select **Apex Defined** as the type.
    2. Enter FSCRtl\_FetchCardControls as the name and developer name.
    3. Find and select the `fscserviceprocess.FSCRtlFetchCardControls` Apex class.
    4. Confirm that the attribute values are FSC\_retail\_credit\_integrations\_V1\_0\_0, FSC\_retail\_savings\_integrations\_V1\_0\_0, and FSC\_retail\_current\_integrations\_V1\_0\_0.
11. Save and activate the definition.

#### See Also

- [Salesforce Help: Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US)
- [Salesforce Help: Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5&language=en_US)