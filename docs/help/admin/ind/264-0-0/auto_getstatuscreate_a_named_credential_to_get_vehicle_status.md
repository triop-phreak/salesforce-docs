---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83a092c12db2d60c022d6f05a3720b2032614fe2356afba9fd5ceed7f7c6e24f
title: Create a Named Credential To Get Vehicle Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_getstatuscreate_a_named_credential_to_get_vehicle_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_getstatuscreate_a_named_credential_to_get_vehicle_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75ce4845dbe5dcf6982fb131b6610b77faad7b3941ffc062e139d680a78af424
description: Turn on Automotive Cloud Integrations and use the predefined app and its named credential to connect your external telematics system to Salesforce. Use the app to get vehicle metrics and status in real time from the telematics provider via MuleSoft.
products:
  - Automotive
release: "264"
---
# Create a Named Credential To Get Vehicle Status

Turn on Automotive Cloud Integrations and use the predefined app and its named credential to connect your external telematics system to Salesforce. Use the app to get vehicle metrics and status in real time from the telematics provider via MuleSoft.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79457e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79457e63 ">To create a named credential:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79457e63 ">Manage Connected Apps</td>

          </tr>
        </tbody>
      </table>

If you use an integration layer other than MuleSoft, or a telematics provider other than Qualcomm Car-to-Cloud, contact your integration admin for help.

1. From Setup, in the Quick Find box, enter Integrations Setup, and then select **Integrations Setup**.
2. [Enable access to Industry Integrations](https://help.salesforce.com/s/articleView?id=ind.access_integrations.htm&type=5&language=en_US).
3. [Connect your Salesforce and MuleSoft instances.](https://help.salesforce.com/s/articleView?id=ind.connect_to_mulesoft_instance.htm&type=5&language=en_US)
4. Turn on Automotive Cloud Integrations.
5. For Automotive Cloud Integrations, select **I accept the terms and conditions**.
6. Click **Enable** for the Auto Digital Twin asset.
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