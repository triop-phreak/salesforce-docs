---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 198306d6cef077388820000d651f53655f096e9d5019f50aacd58b62aac8b5e2
title: Create Integration Definitions for the Manage Credit Limit Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_integration_definitions_for_the_manage_credit_limit_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definitions_for_the_manage_credit_limit_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6156f09ecef0d06b97c8514bf20e5128cc3524a4dc803a776c36bfc49f0f6334
description: ​​The Manage Credit Limit service process uses the FSCRtl_ManageCreditLimit and FSCRtl_FetchCardLimits integration definitions. It calls the API to submit the client’s Manage Credit Limit request to the card management system. You can use these integration definitions, or create your own.
products:
  - Financial Services
release: "264"
---
# Create Integration Definitions for the Manage Credit Limit Service Process

​​The Manage Credit Limit service process uses the FSCRtl\_ManageCreditLimit and FSCRtl\_FetchCardLimits integration definitions. It calls the API to submit the client’s Manage Credit Limit request to the card management system. You can use these integration definitions, or create your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d297217e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d297217e57 ">To create Apex Defined integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d297217e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. Create an integration definition.
    1. Select **Apex Defined** as the type.
    2. Enter FSCRtl\_ManageCreditLimit as the name and developer name.
    3. Find and select the `fscserviceprocess.FSCRtlMngCrLmtIntegProvider` Apex class.
    4. Confirm that the Attribute Value is FSC\_retail\_credit\_integrations\_V1\_0\_0.
        
        The Attribute Name and Attribute Value fields are automatically populated. To point to a different Named Credential, enter an attribute name and attribute value.
    5. Save and activate the definition.
4. Create another integration definition following the same process.
    1. Select **Apex Defined** as the type.
    2. Enter FSCRtl\_FetchCardLimits as the name and developer name.
    3. Find and select the `fscserviceprocess.FSCRtlFetchCardLimits` Apex class.
    4. Confirm that the Attribute Value is FSC\_retail\_credit\_integrations\_V1\_0\_0.
    5. Save and activate the definition.

#### See Also

- [Salesforce Help: Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US)
- [Salesforce Help: Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5&language=en_US)