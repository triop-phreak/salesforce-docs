---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 981abbf021236084da4a5c26328cdbf5fcaa59b1bfad8c7d349713916929dec0
title: Create an Integration Definition for the Transaction Dispute Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_an_integration_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_an_integration_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccb85d65769ed73da02e13c60bf538d5b999873b31f98eee65b7d345824c6494
description: Transaction Dispute Management uses fscserviceprocess.TransactionServiceIntegrationProvider integration definition. It calls the API to get the client’s financial transactions from the core banking system.
products:
  - Financial Services
release: "264"
---
# Create an Integration Definition for the Transaction Dispute Service Process

Transaction Dispute Management uses fscserviceprocess.TransactionServiceIntegrationProvider integration definition. It calls the API to get the client’s financial transactions from the core banking system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d174452e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174452e69 ">To create Apex Defined integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174452e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you connect to MuleSoft and enable integration, turn on the setting to retrieve real-time financial account and transaction information from your external core banking system. When this setting is off, account information is retrieved from Salesforce. For more information, see [Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&language=en_US).

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integrations Definition**.
2. Click **\+ New**.
3. Create an Integration Definition with these settings.
    1. For Type, select **Apex Defined**.
    2. For Name and Developer name, enter FSC\_GetTransaction.
    3. Click **Next**.
    4. Search for and select the **fscserviceprocess.TransactionServiceIntegrationProvider** Apex class.
    5. Confirm that the Attribute Value is **FSC\_fsc\_integrations\_V1\_0\_0**.
        
        The Attribute Name and Attribute Value fields are auto-populated. To point to a different named credential, enter an attribute name and attribute value.
    6. Save and activate the definition.

#### See Also

- [Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US)
- [Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5&language=en_US)