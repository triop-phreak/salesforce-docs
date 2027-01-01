---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b7506f60e8524a2c2539b603ee8aaeecc4a302137397fa05cad6bf28af0afc6
title: Connect to MuleSoft and Enable Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_connect_to_mulesoft_and_enable_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_connect_to_mulesoft_and_enable_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4abe7bb6d6d72ced8124b61080c270c4046724b613f100ad226ff084b323389
description: To get financial transactions from a core banking system in the dispute intake form, connect your Salesforce and MuleSoft instances and enable integration between Salesforce and the core banking system.
products:
  - Financial Services
release: "264"
---
# Connect to MuleSoft and Enable Integration

To get financial transactions from a core banking system in the dispute intake form, connect your Salesforce and MuleSoft instances and enable integration between Salesforce and the core banking system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73153e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73153e69 ">To turn on MuleSoft Integration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73153e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you connect to MuleSoft and enable integration, turn on the setting to retrieve real-time financial account and transaction information from your external core banking system. When this setting is off, account information is retrieved from Salesforce. For more information, see [Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US).

1. Connect your Salesforce and MuleSoft instances.
    1. From Setup, in the Quick Find box, enter Integrations Setup, and then select **Integrations Setup**.
    2. In Financial Services Cloud Integrations, click **I accept the terms and conditions**.
    3. Turn on **Financial Services Cloud Integrations**.
    4. Click **Connect to MuleSoft Instance**.
    5. Select a service and click **Next**.
    6. Enter your MuleSoft username and password and sign in.
    7. Grant access to your MuleSoft account.
        
        It takes a few minutes for Salesforce to connect to MuleSoft.
        
        Your Salesforce and MuleSoft instances are now connected. You can view connection details and available integrations.
2. Enable Integration between Salesforce and the core banking system.
    1. On the Integrations Setup page, in the Available Integrations area, from the list of available integrations, go to the integration to enable, and then click **Enable**.
    2. Select a business group for which you want to enable the integration.
    3. Select the environment where you want to enable the integration.
    4. Enter the app name.
        
        Ensure that the app name is unique for your MuleSoft instance.
    5. Click **Next**.
    6. To connect to the core banking system, select the authentication protocol for the integration and its dependent apps, and then enter the relevant details.
    7. Enable the integration and wait for the process to complete.
        
        A named credential is created for the enabled integration.
    8. From Setup, in the Quick Find box, enter Named Credential, and then select **Named Credential**.
    9. Verify that a named credential was added for the connected MuleSoft instance.
    10. From the quick actions menu of the named credential, select **Edit**.
    11. For Label, enter FSC\_fsc\_integrations\_V1\_0\_0.
    12. Save your changes.

#### See Also

- [Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US)
- [Set Up MuleSoft for Integration](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_mulesoft_integration.htm&type=5&language=en_US)