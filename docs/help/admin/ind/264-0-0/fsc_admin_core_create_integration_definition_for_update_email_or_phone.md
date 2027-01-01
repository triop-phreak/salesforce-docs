---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1e0907c026e8393e2e805885c2de5c5e844ba2eefbc6ead90abaf7ab375d4b0
title: Create an Integration Definition for the Update Email or Phone Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_integration_definition_for_update_email_or_phone.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definition_for_update_email_or_phone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56df3a8ba292e922851dda1a886bcb3a150d02045d980136d5279565a5c59002
description: The Update Email or Phone Service Process uses the serviceprocess.UpdateEmailorPhoneIntegrationProvider integration definition. It calls the API to update the client’s email or phone and the financial accounts in the core banking system. You can use this integration definition, or create your own.
products:
  - Financial Services
release: "264"
---
# Create an Integration Definition for the Update Email or Phone Service Process

The Update Email or Phone Service Process uses the `serviceprocess.UpdateEmailorPhoneIntegrationProvider` integration definition. It calls the API to update the client’s email or phone and the financial accounts in the core banking system. You can use this integration definition, or create your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49046e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49046e41 ">To create Apex Defined integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49046e41 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you connect to MuleSoft and enable the integration, turn on the setting to retrieve real-time financial account information from your external core banking system. When this setting is turned off, account information is retrieved from Salesforce. See [Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Create an integration definition.
    1. Click **\+ New**.
    2. Select **Apex Defined** as the type.
    3. Enter FSC\_UpdateEmailOrPhone as the name and developer name.
    4. Search for and select the `fscserviceprocess.UpdateEmailorPhoneIntegrationProvider` Apex class.
    5. For Attribute Value, select the new named credential that you create.
        
        See [Connect to MuleSoft and Create a Named Credential](https://help.salesforce.com/s/articleView?id=ind.fsc_service_processes_named_credential.htm&type=5&language=en_US).
    6. Save the definition and activate it.

#### See Also

- [Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US)
- [Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5&language=en_US)