---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6dec04e448ec43f8ba5885f0b3c9348821d6e468c8429906422a796f5a4876f
title: Connect to MuleSoft and Create a Named Credential for the Transfer Funds to Own Account Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_connect_to_mulesoft_and_create_a_named_credential_for_the_transfer_funds_to_own_account_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_to_mulesoft_and_create_a_named_credential_for_the_transfer_funds_to_own_account_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17624b900448ba8c1a15d127ce7d17beadeef703fb6e04bee98d68c41c780020
description: Turn on Financial Services Cloud Integrations and create a MuleSoft named credential to connect your external banking system to Salesforce.
products:
  - Financial Services
release: "264"
---
# Connect to MuleSoft and Create a Named Credential for the Transfer Funds to Own Account Service Process

Turn on Financial Services Cloud Integrations and create a MuleSoft named credential to connect your external banking system to Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d334294e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d334294e41 ">To turn on MuleSoft Integration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d334294e41 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you connect to MuleSoft and enable the integration, turn on the setting to retrieve real-time financial account information from your external core banking system. When this setting is turned off, account information is retrieved from Salesforce. See [Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US).

1. Connect your Salesforce and MuleSoft instances.
    1. From Setup, in the Quick Find box, enter Integrations Setup, and then select **Integrations Setup**.
    2. In Financial Services Cloud Integrations, click **I accept the terms and conditions**.
    3. Turn on Financial Services Cloud Integrations.
    4. Click **Connect to MuleSoft Instance**.
    5. Select a server and click **Next**.
    6. Enter your MuleSoft username and password and sign in.
    7. Grant access to your MuleSoft account.
        
        It takes a few minutes for Salesforce to connect to MuleSoft.
        
        Your Salesforce and MuleSoft instances are now connected. You can view the connection details and available integrations.
2. Enable the integration between Salesforce and the core banking system.
    1. On the Integrations Setup page, in the Available Integrations section, from the list of available integrations, select the integration that you want to enable, and then click **Enable**.
    2. Select the business group that you want to enable the integration for.
    3. Select the environment where you want to enable the integration.
    4. Enter the app name.
        
        Make sure that the app name is unique for your MuleSoft instance.
    5. Click **Next**.
    6. To connect to the core banking system, select the authentication protocol for the integration and its dependent apps, and then enter the relevant details.
    7. Enable the integration and wait for the process to be completed.
        
        A named credential is created for the enabled integration.
    8. From Setup, enter Named Credential in the Quick Find box, and then select **Named Credentials**.
    9. Verify that a named credential was added for the connected MuleSoft instance.

#### See Also

- [Enable Real-Time Financial Account Information](https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_real_time_fa_information.htm&type=5&language=en_US)
- [Set Up MuleSoft for Integration](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_mulesoft_integration.htm&type=5&language=en_US)
- [FSC Integrations API](https://developer.salesforce.com/docs/industries/fsc/guide/fsc-integrations.html)