---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9137942535e5ca088016cf1d95995920a5f9c194b7948bc54ad930fbdf2a4bd
title: Create an Integration Definition for the Update Billing Frequency Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_std_updt_bill_freq_create_integration_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_updt_bill_freq_create_integration_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9898eacf742de2431236da627b00cdff9faa18272dbec057e2a848df6613d5a
description: The Update Billing Frequency service process uses the FSCINS_UpdateBillingFrequency integration definition. It calls the API to submit the client’s update billing frequency request to the insurance management system. You can use this integration definition, or create your own.
products:
  - Financial Services
release: "264"
---
# Create an Integration Definition for the Update Billing Frequency Service Process

The Update Billing Frequency service process uses the FSCINS\_UpdateBillingFrequency integration definition. It calls the API to submit the client’s update billing frequency request to the insurance management system. You can use this integration definition, or create your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d139435e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139435e71 ">To create Apex Defined integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139435e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. Create an integration definition.
    1. Select **Apex Defined** as the type.
    2. Enter FSCINS\_UpdateBillingFrequency as the name and developer name.
    3. Find and select the `fscserviceprocess.UpdateBillingFrequencyIntegPrvd` Apex class.
    4. Confirm that the Attribute Value is FSC\_fsc\_integrations\_V1\_0\_0.
        
        The Attribute Name and Attribute Value fields are automatically populated. To point to a different Nnamed Credential, enter an attribute name and attribute value.
    5. Save and activate the definition.