---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3e1dc5404ee7670ad6c40b257ef790578ab1c890377440f96b92712e465aee6
title: Create an Integration Definition for the Cancel Insurance Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_std_cncl_ins_policy_create_integration_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_cncl_ins_policy_create_integration_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7372f79c5894f24c19162b473f8de150959bc959f145b8372681ba39f2504205
description: The Cancel Insurance Policy service process uses the FSCINS_PolicyCancellation integration definition. It calls the API to submit the client’s policy cancellation request to the insurance management system. You can use this integration definition, or create your own.
products:
  - Financial Services
release: "264"
---
# Create an Integration Definition for the Cancel Insurance Service Process

The Cancel Insurance Policy service process uses the FSCINS\_PolicyCancellation integration definition. It calls the API to submit the client’s policy cancellation request to the insurance management system. You can use this integration definition, or create your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44811e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44811e71 ">To create Apex Defined integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44811e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **\+ New**.
3. Create an integration definition.
    1. Select **Apex Defined** as the type.
    2. Enter FSCINS\_PolicyCancellation as the name and developer name.
    3. Find and select the `fscserviceprocess.PolicyCancellationIntegPrvd` Apex class.
    4. Confirm that the Attribute Value is FSC\_fsc\_integrations\_V1\_0\_0.
        
        The Attribute Name and Attribute Value fields are automatically populated. To point to a different Nnamed Credential, enter an attribute name and attribute value.
    5. Save and activate the definition.