---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0825926b8f8b5654952e7ce08001ea1f3831c8b242633e60bcf464b3046ed3c
title: Install the Discovery Application Using Client Credentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_discovery_install_app_creds.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_install_app_creds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 019d5b51ed7e77794a45f9d716dbb170257b914ea6eaf0beb64cc4018e3e4833
description: Reduce manual setup when deploying the Discovery Application on a Windows host. Use client credentials to automate installation and registration with Salesforce, so you can collect asset data through agentless scans without entering a registration token in the installation wizard.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Install the Discovery Application Using Client Credentials

Reduce manual setup when deploying the Discovery Application on a Windows host. Use client credentials to automate installation and registration with Salesforce, so you can collect asset data through agentless scans without entering a registration token in the installation wizard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have Discovery enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64316e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64316e74 ">Manage Discovery Application</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64316e74 ">IT Service Asset Discovery</td>

          </tr>
        </tbody>
      </table>

Prepare the Windows host and verify connectivity to Salesforce and the target systems. For more information on the host requirements and preparation steps, see [Prepare the Discovery Application Host for Agentless Scans](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_prepare_app_host.htm&release=264.0.0&type=5 "Run reliable agentless scans and keep asset data in CMDB current by preparing a Windows host for the Discovery Application. Provide outbound access to Salesforce, protocol-specific access to target systems, and a service account with local administrator access. Verify connectivity so the application can run scan jobs and return results for processing.").

Create and authorize an External Client App in your Salesforce org with this configuration:

- Turn on the OAuth client credentials flow.
- Select the **Access CMDB discovery registration APIs** (`cmdb_discovery_api`) OAuth scope to fetch registration tokens for the Discovery Application and discovery agents.
- Specify a Run As user for the client credentials flow.

For more information on standard flow configuration and access policies, see [Configure a Client Credentials Flow](https://help.salesforce.com/s/articleView?id=configure_client_credentials_flow_for_external_client_apps.htm&language=en_US&type=5).

Have the External Client App client ID (consumer key), client secret (consumer secret), and Salesforce org instance URL ready. Keep the client secret confidential.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note We recommend programmatic installation using client credentials. Installation using a registration token is available as an alternative.

1. From the App Launcher, find and select **CMDB and Service Graph**.
2. In the left pane, select **Administration**, and then select **Discovery**.
3. Click **Download Application**.
4. Click **Download** and save the Windows installer on the host.
    
    The host contains discovery-app-latest.msi.
5. Open PowerShell as an administrator on the Windows host.
6. Go to the folder that contains the downloaded installer.
    
    For example, to use your Downloads folder, run:
    
    ```
    cd "$env:USERPROFILE\Downloads"
    ```
7. Replace the placeholders in this command with your client credentials and Salesforce org instance URL, and run the command.
    
    ```
    msiexec --% /i "discovery-app-latest.msi" /qn /l*v "%USERPROFILE%\Desktop\sf-install.log" CLIENT_ID="YOUR_CLIENT_ID" CLIENT_SECRET="YOUR_CLIENT_SECRET" ORG_INSTANCE_URL="YOUR_ORG_INSTANCE_URL"
    ```
    
    Set these installation parameters in the command:
    
     
    | Parameter | Description |
    | --- | --- |
    | `CLIENT_ID` | The client ID from your External Client App. Replace `YOUR_CLIENT_ID` with this value. |
    | `CLIENT_SECRET` | The client secret from your External Client App. Replace `YOUR_CLIENT_SECRET` with this value. |
    | `ORG_INSTANCE_URL` | The instance URL of your Salesforce org. Use the host-name format shown in the command, such as `your-domain.my.salesforce.com`. Replace `YOUR_ORG_INSTANCE_URL` with this value. |
    
    The command runs the installer without an installation wizard. The installer writes sf-install.log to your desktop. If installation fails, open %USERPROFILE%\\Desktop\\sf-install.log for troubleshooting.
8. In Salesforce, open **Administration**, select **Discovery**, and then select **Applications**.
    
    Confirm that the installed application appears in the list.

The Discovery Application is registered with your Salesforce org and runs in the background for agentless scanning.

From the Applications list, view application details or disable the application if needed. Installed applications are enabled by default.