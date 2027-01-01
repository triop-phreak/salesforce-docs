---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe3f75b66d8ae1849b2fb5df7f8b7e1594462ceca869e588a5782c38792a7134
title: Create Integration Definitions for the Transfer Funds to Own Account Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_integration_definitions_for_the_transfer_funds_to_own_account_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definitions_for_the_transfer_funds_to_own_account_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6415f031624d6d7b8991d2c9e3b0e76e80ceee689a89268b711c4ec3c6e57e43
description: The Transfer Funds to Own Account Service Process uses the fscserviceprocess.TransferFundsToOwnAccountIntegProvider and fscserviceprocess.AccountBalanceServiceIntegrationProvider integration definitions. It calls the API to submit the client’s fund transfer request in the core banking system. You can use these integration definitions, or create your own.
products:
  - Financial Services
release: "264"
---
# Create Integration Definitions for the Transfer Funds to Own Account Service Process

The Transfer Funds to Own Account Service Process uses the `fscserviceprocess.TransferFundsToOwnAccountIntegProvider` and `fscserviceprocess.AccountBalanceServiceIntegrationProvider` integration definitions. It calls the API to submit the client’s fund transfer request in the core banking system. You can use these integration definitions, or create your own. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d189855e44">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189855e44 ">To create Apex Defined integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189855e44 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you connect to MuleSoft and enable the integration, turn on the setting to retrieve real-time financial account information from your external core banking system. When this setting is turned off, account information is retrieved from Salesforce. See [Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The prebuilt configuration for the Transfer Funds to Own Account service process and its fulfillment flow requires the FundTransferRequest object. This object is available only in the FSC Standard objects. If you use the FSC Managed Package objects, the prebuilt template is not supported. Instead, define a custom object for fund transfer requests, and build custom fulfillment flows and Apex integrations. Then, configure a new service process that uses your custom object.

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Create an integration definition:
    1. Click **\+ New**.
    2. Select **Apex Defined** as the type.
    3. Enter FSC\_TransferFundsToOwnAccount as the name and developer name.
    4. Search for and select the `fscserviceprocess.TransferFundsToOwnAccountIntegProvider` Apex class.
    5. Confirm that the Attribute Value is FSC\_fsc\_integrations\_V1\_0\_0.
        
        The Attribute Name and Attribute Value fields are automatically populated. To point to a different Named Credential, enter an attribute name and attribute value.
    6. Save the definition and activate it.
3. Create another integration definition following the same process:
    1. Click **\+ New**.
    2. Select **Apex Defined** as the type.
    3. Enter FSC\_GetBalanceDetails as the name and developer name.
    4. Search for and select the `fscserviceprocess.AccountBalanceServiceIntegrationProvider` Apex class.
    5. Confirm that the Attribute Value is FSC\_fsc\_integrations\_V1\_0\_0.
    6. Save the definition and activate it.

#### See Also

- [Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US)
- [Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5&language=en_US)