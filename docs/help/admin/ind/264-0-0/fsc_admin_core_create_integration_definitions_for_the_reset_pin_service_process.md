---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f2ee987d1a5d9ab6b1aedfcd29619bcea1a051d98ad296fa5e9ba917315e3b8
title: Create Integration Definitions for the Reset PIN Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_integration_definitions_for_the_reset_pin_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definitions_for_the_reset_pin_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29c8a950df18b75ea9a6cf6a468c63f34a4acd44718c751aa638f05d4f77ba1b
description: The Reset PIN service process uses the FSCRtl_ResetPIN and FSCRtl_ValidateCardDetails integration definitions. It calls the API to submit the client’s PIN reset request to the card management system. You can use these integration definitions, or create your own.
products:
  - Financial Services
release: "264"
---
# Create Integration Definitions for the Reset PIN Service Process

The Reset PIN service process uses the FSCRtl\_ResetPIN and FSCRtl\_ValidateCardDetails integration definitions. It calls the API to submit the client’s PIN reset request to the card management system. You can use these integration definitions, or create your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d263039e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d263039e57 ">To create Apex Defined integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d263039e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Create an integration definition.
    1. Click **\+ New**.
    2. Select **Apex Defined** as the type.
    3. Enter FSCRtl\_ResetPIN as the name and developer name.
    4. Find and select the **fscserviceprocess.ResetPinIntegrationProvider** Apex class.
    5. Confirm that the attribute values are FSC\_retail\_credit\_integrations\_V1\_0\_0,FSC\_retail\_savings\_integrations\_V1\_0\_0, and FSC\_retail\_current\_integrations\_V1\_0\_0.
        
        The Attribute Name and Attribute Value fields are automatically populated. To point to a different Named Credential, enter an attribute name and attribute value.
    6. Save and activate the definition.
3. Similarly, create another integration definition with these values.
    1. Select **Apex Defined** as the type.
    2. Enter FSCRtl\_ValidateCardDetails as the name and developer name.
    3. Find and select the **fscserviceprocess.ResetPinSvcIntegPrvd** Apex class.
    4. Confirm that the attribute values are FSC\_retail\_credit\_integrations\_V1\_0\_0,FSC\_retail\_savings\_integrations\_V1\_0\_0, and FSC\_retail\_current\_integrations\_V1\_0\_0.
    5. Save and activate the definition.

#### See Also

- [Salesforce Help: Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US)
- [Salesforce Help: Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5&language=en_US)