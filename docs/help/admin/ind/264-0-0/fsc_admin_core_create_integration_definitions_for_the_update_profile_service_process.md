---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2d0729ee6ed33e086ab5672ceac4e3aa5eaf08f4737357268a4daf77f6a1fd1
title: Create Integration Definitions for the Update Profile Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_integration_definitions_for_the_update_profile_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definitions_for_the_update_profile_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f1ef8eef27bb006ee186e316e910348eb5eef551544e8badd5827ea154925f3
description: The Update Profile Service Process uses the FSCWlth_UpdateProfileCustomer and FSCWlth_UpdateProfileFinancialAccount integration definitions. It calls the API to submit the client’s Update Profile request to the core banking system. You can use these integration definitions, or create your own.
products:
  - Financial Services
release: "264"
---
# Create Integration Definitions for the Update Profile Service Process

The Update Profile Service Process uses the FSCWlth\_UpdateProfileCustomer and FSCWlth\_UpdateProfileFinancialAccount integration definitions. It calls the API to submit the client’s Update Profile request to the core banking system. You can use these integration definitions, or create your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d255002e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d255002e57 ">To create Apex Defined integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d255002e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. Select **Apex Defined** as the integration definition type.
4. Enter FSCWlth\_UpdateProfileCustomer as the name and developer name of the definition.
5. Find and select the `fscserviceprocess.FSCWlthUpdateProfileCustomerIntegPrvd` Apex class.
6. Confirm that the attribute value is FSC\_wealth\_integrations\_V1\_0\_0.
    
    The Attribute Name and Attribute Value fields are automatically populated. To point to a different Named Credential, enter an attribute name and attribute value.
7. Save and activate the definition.
8. Similarly, create another integration definition with these values.
    1. Select **Apex Defined** as the type.
    2. Enter FSCWlth\_UpdateProfileFinancialAccount as the name and developer name.
    3. Find and select the `fscserviceprocess.FSCWlthUpdateProfileFinAccIntegPrvd` Apex class.
    4. Confirm that the attribute value is FSC\_wealth\_integrations\_V1\_0\_0.
9. Save and activate the definition.

#### See Also

- [Salesforce Help: Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US)
- [Salesforce Help: Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5&language=en_US)