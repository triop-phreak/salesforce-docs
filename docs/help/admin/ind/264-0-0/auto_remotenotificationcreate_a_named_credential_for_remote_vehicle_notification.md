---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c59525f0084c6500fa702e38f95281740f754da425feedec1f890429e86f185
title: Create a Named Credential for Remote Vehicle Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_remotenotificationcreate_a_named_credential_for_remote_vehicle_notification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_remotenotificationcreate_a_named_credential_for_remote_vehicle_notification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90a3646a188f1cc6bec4311b4f57e3963118d42e5e18d6091cec5b22c6b87441
description: Turn on Automotive Cloud Integrations and use the predefined app and its named credential to connect your external telematics system to Salesforce. Use the app to send notifications related to Salesforce records to a driver remotely via MuleSoft.
products:
  - Automotive
release: "264"
---
# Create a Named Credential for Remote Vehicle Notification

Turn on Automotive Cloud Integrations and use the predefined app and its named credential to connect your external telematics system to Salesforce. Use the app to send notifications related to Salesforce records to a driver remotely via MuleSoft.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106411e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106411e63 ">To create a named credential:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106411e63 ">Manage Connected Apps</td>

          </tr>
        </tbody>
      </table>

If you use an integration layer other than MuleSoft, or a telematics provider other than Qualcomm Car-to-Cloud, contact your integration admin for help.

1. From Setup, in the Quick Find box, enter Integrations Setup, and then select **Integrations Setup**.
2. [Enable access to Industry Integrations](https://help.salesforce.com/s/articleView?id=ind.access_integrations.htm&type=5&language=en_US).
3. [Connect your Salesforce and MuleSoft instances.](https://help.salesforce.com/s/articleView?id=ind.connect_to_mulesoft_instance.htm&type=5&language=en_US)
4. Turn on Automotive Cloud Integrations.
5. For Automotive Cloud Integrations, select **I accept the terms and conditions**.
6. Click **Enable** for the Auto Send Notification asset.
7. Select a business group that you want to enable the integration for.
8. Select the environment where you want to enable the integration.
9. Select a deployment target where you want to deploy the integration.
10. Click **Next.**
11. Connect each dependent app to an external system.
    1. Enter a connection display name.
    2. Select the authentication protocol, and then enter the relevant details.
    3. Click **Done**.
12. Click **Proceed** and wait for the enablement process to complete.
13. From Setup, in the Quick Find box, enter Named Credential, and then select **Named Credential**.
14. Verify that a named credential is added for the connected MuleSoft instance.
    
    Note the API name of the named credential to use it later. If you modify the named credential name, make a note of the updated API name.