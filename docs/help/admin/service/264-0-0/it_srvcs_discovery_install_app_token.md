---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7887fea83522f81e0408b23ea8306d333de2799c8b88bb35f87c09514cab0c53
title: Install the Discovery Application Using a Registration Token
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_discovery_install_app_token.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_install_app_token.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ecb75ca791d1cfadff7b481fa875b5f3663f35e12be0d3ef7a5a49196ced062
description: Keep Configuration Management Database (CMDB) current with asset data from agentless scans. Use a registration token to link the Discovery Application on a Windows host to your Salesforce org during installation. This method provides an alternative to programmatic installation using client credentials.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Install the Discovery Application Using a Registration Token

Keep Configuration Management Database (CMDB) current with asset data from agentless scans. Use a registration token to link the Discovery Application on a Windows host to your Salesforce org during installation. This method provides an alternative to programmatic installation using client credentials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have Discovery enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51895e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51895e74 ">Manage Discovery Application</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51895e74 ">IT Service Asset Discovery</td>

          </tr>
        </tbody>
      </table>

Prepare the Windows host and verify connectivity to Salesforce and the target systems. For more information on the host requirements and preparation steps, see [Prepare the Discovery Application Host for Agentless Scans](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_prepare_app_host.htm&release=264.0.0&type=5 "Run reliable agentless scans and keep asset data in CMDB current by preparing a Windows host for the Discovery Application. Provide outbound access to Salesforce, protocol-specific access to target systems, and a service account with local administrator access. Verify connectivity so the application can run scan jobs and return results for processing.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note We recommend programmatic installation using client credentials. Installation using a registration token is available as an alternative.

1. From the App Launcher, find and select **CMDB and Service Graph**.
2. In the left pane, select **Administration**, and then select **Discovery**.
3. Click **Download Application**.
4. On the Download Discovery Application page, copy the registration token.
5. Click **Download** to download the Windows installer.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)
    
    Note Command-line installation is also available. The Download Discovery Application page provides the command in **Install via command line with Registration token**.
    
    The Discovery Application setup file is ready to install on the Windows host.
6. Run the downloaded installer on the Windows host to start the installation wizard.
7. Accept the license terms and conditions.
8. Paste the registration token that you copied from Salesforce and complete the installation.
9. In Salesforce, open **Administration**, select **Discovery**, and then select **Applications**. Confirm that the installed application appears in the list.

The Discovery Application is registered with your Salesforce org and runs in the background for agentless scanning.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_important.png)

Important The Discovery Application uses a client secret to authenticate with Salesforce. The client secret remains unchanged after installation. If your security policy requires a new client secret, uninstall and reinstall the Discovery Application. Reinstalling the application registers it again and generates a new client secret.

From the Applications list, view application details or disable the application if needed. Installed applications are enabled by default.