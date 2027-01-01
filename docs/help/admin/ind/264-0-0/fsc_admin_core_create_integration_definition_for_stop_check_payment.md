---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1457d3e7fd1ee305354d1d39d7b0d622eee41af61fd0733409db68933777708c
title: Create an Integration Definition for the Stop Check Payment Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_integration_definition_for_stop_check_payment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definition_for_stop_check_payment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a57bbb41331d22fb5880359839ba84d79a93a15c291e6921f0727468c9db96d6
description: The Stop Check Payment Service Process uses the fscserviceprocess.StopCheckPaymentIntegrationProvider integration definition. It calls the API to submit the client’s stop check payment request in the core banking system. You can use this integration definition, or create your own.
products:
  - Financial Services
release: "264"
---
# Create an Integration Definition for the Stop Check Payment Service Process

The Stop Check Payment Service Process uses the `fscserviceprocess.StopCheckPaymentIntegrationProvider` integration definition. It calls the API to submit the client’s stop check payment request in the core banking system. You can use this integration definition, or create your own. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d165630e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165630e41 ">To create Apex Defined integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165630e41 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you connect to MuleSoft and enable the integration, turn on the setting to retrieve real-time financial account information from your external core banking system. When this setting is turned off, account information is retrieved from Salesforce. See [Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Create an integration definition:
    1. Click **\+ New**.
    2. Select **Apex Defined** as the type.
    3. Enter FSC\_StopCheckPayment as the name and developer name.
    4. Search for and select the `fscserviceprocess.StopCheckPaymentIntegrationProvider` Apex class.
    5. Confirm that the Attribute Value is FSC\_fsc\_integrations\_V1\_0\_0.
        
        The Attribute Name and Attribute Value fields are automatically populated. To point to a different Named Credential, enter an attribute name and attribute value.
    6. Save the definition and activate it.

#### See Also

- [Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US)
- [Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5&language=en_US)