---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30f71b758312019d10bfa792413ae1db0cd2c18aee76318a576e60546fd543e1
title: Create Integration Definitions for the Manage Standing Instructions Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_an_integration_definition_for_the_manage_standing_instructions_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_an_integration_definition_for_the_manage_standing_instructions_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad719bce45ce1371bc91cfa936f45d568ed1cbf022a69513469aab7c8c02cd56
description: The Manage Standing Instructions Service Process uses the fscserviceprocess.ManageStandingInstructionsIntegPrvd and fscserviceprocess.RecurringTransactionsServiceIntegPrvd integration definitions. It calls the API to submit the client’s standing instructions request in the core banking system. You can use these integration definitions, or create your own.
products:
  - Financial Services
release: "264"
---
# Create Integration Definitions for the Manage Standing Instructions Service Process

The Manage Standing Instructions Service Process uses the `fscserviceprocess.ManageStandingInstructionsIntegPrvd` and `fscserviceprocess.RecurringTransactionsServiceIntegPrvd` integration definitions. It calls the API to submit the client’s standing instructions request in the core banking system. You can use these integration definitions, or create your own. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32571e44">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32571e44 ">To create Apex Defined integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32571e44 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you connect to MuleSoft and enable the integration, turn on the setting to retrieve real-time financial account information from your external core banking system. When this setting is turned off, account information is retrieved from Salesforce. See [Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Create an integration definition:
    1. Click **\+ New**.
    2. Select **Apex Defined** as the type.
    3. Enter FSC\_ManageStandingInstructions as the name and developer name.
    4. Search for and select the `fscserviceprocess.UpdateEmailorPhoneIntegrationProvider` Apex class.
    5. Confirm that the Attribute Value is FSC\_fsc\_integrations\_V1\_0\_0.
        
        The Attribute Name and Attribute Value fields are automatically populated. To point to a different Named Credential, enter an attribute name and attribute value.
    6. Save the definition and activate it.
3. Create another integration definition following the same process:
    1. Click **\+ New**.
    2. Select **Apex Defined** as the type.
    3. Enter FSC\_GetRecurringTransactions as the name and developer name.
    4. Search for and select the `fscserviceprocess.RecurringTransactionsServiceIntegPrvd` Apex class.
    5. Confirm that the Attribute Value is FSC\_fsc\_integrations\_V1\_0\_0.
    6. Save the definition and activate it.

#### See Also

- [Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US)
- [Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5&language=en_US)