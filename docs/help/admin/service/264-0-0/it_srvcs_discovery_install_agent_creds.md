---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4df6740de450c3058b6961c502e6bba483c473922ec086b11c8b0d0257ccac4
title: Install Discovery Agents Using Client Credentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_discovery_install_agent_creds.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_install_agent_creds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3ef55472663988964403b99cf9da1f455ea1910ae2d074c8d61bd190cdee587
description: Reduce manual setup when deploying discovery agents across Windows, macOS, and Linux hosts. Use client credentials and the Discovery Application certificate to install agents programmatically and collect inventory data for Configuration Management Database (CMDB), without copying a registration token for each installation.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Install Discovery Agents Using Client Credentials

Reduce manual setup when deploying discovery agents across Windows, macOS, and Linux hosts. Use client credentials and the Discovery Application certificate to install agents programmatically and collect inventory data for Configuration Management Database (CMDB), without copying a registration token for each installation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have Discovery enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58266e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58266e74 ">Manage Discovery Application</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58266e74 ">IT Service Asset Discovery</td>

          </tr>
        </tbody>
      </table>

Install the Discovery Application and verify that the application host and agent host can communicate over TCP ports 8190 and 8191. For more information on application installation, see [Discovery Application Installation](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_install_app.htm&release=264.0.0&type=5 "Keep Configuration Management Database (CMDB) current with asset data collected through agentless scans. Install the Discovery Application on a Windows host to identify systems and configurations across your network without installing software on each device. Choose client credentials or a registration token to register the application with Salesforce.").

Create and authorize an External Client App in your Salesforce org. Configure the OAuth client credentials flow, select the **Access CMDB discovery registration APIs** (`cmdb_discovery_api`) scope, and specify a Run As user. The scope provides access to registration tokens for the Discovery Application and discovery agents. Have the client ID, client secret, and Salesforce org instance URL ready. For more information on flow configuration and access policies, see [Configure a Client Credentials Flow](https://help.salesforce.com/s/articleView?id=configure_client_credentials_flow_for_external_client_apps.htm&language=en_US&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note We recommend programmatic installation using client credentials and the Discovery Application certificate. The inline-certificate option is recommended. Installation using a registration token is available as an alternative.

1. From the App Launcher, find and select **CMDB and Service Graph**.
2. In the left pane, select **Administration**, select **Discovery**, and then select **Applications**.
3. From the record actions for the Discovery Application that the agent connects to, select **View**.
4. Open the **Agents** tab.
5. Select the operating system of the agent host and click **Download Agent**.
6. In **Discovery App Certificate**, click **Copy Certificate**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)
    
    Note The certificate-file-path option is also available. To use that option, download the certificate from **Download Certificate (.crt)** and use the certificate file path in the required installation command.
7. Expand the recommended inline-certificate installation method for your operating system and copy the command.
    
    Use these values in the command provided by the product:
    
     
    | Installation Value | Description |
    | --- | --- |
    | Client ID | The client ID from your External Client App. |
    | Client secret | The client secret from your External Client App. Keep this value confidential. |
    | Salesforce org instance URL | The instance URL of the Salesforce org associated with the Discovery Application. Use the format shown in the installation command. |
    | Application endpoint | The address of the Discovery Application host that the agent connects to. |
    | Application certificate | The public certificate copied from the Discovery Application record. |
8. Prepare the downloaded package on the agent host for your operating system.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:75%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58266e299">Operating System</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58266e302">Package Preparation</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Operating System" class="slds-cell-wrap" style="vertical-align:top;" headers="d58266e299 ">Windows</td>

                <td data-label="Package Preparation" class="slds-cell-wrap" style="vertical-align:top;" headers="d58266e302 ">Open PowerShell as an administrator and go to the folder that contains the
                  downloaded installer.</td>

              </tr>
              <tr class="">
                <td data-label="Operating System" class="slds-cell-wrap" style="vertical-align:top;" headers="d58266e299 ">macOS</td>

                <td data-label="Package Preparation" class="slds-cell-wrap" style="vertical-align:top;" headers="d58266e302 ">
                  <p>Open Terminal and go to the folder that contains the downloaded compressed package
                    <samp class="filepath">SalesforceDiscoveryAgent-latest-macos.tar.gz</samp>.
                  </p>
                  <p>Extract the package.</p>
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>tar xzf SalesforceDiscoveryAgent-latest-macos.tar.gz</code></pre>
                  <p>Go to the extracted <samp class="filepath">SalesforceDiscoveryAgent</samp> folder.</p>
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>cd SalesforceDiscoveryAgent</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Operating System" class="slds-cell-wrap" style="vertical-align:top;" headers="d58266e299 ">Linux</td>

                <td data-label="Package Preparation" class="slds-cell-wrap" style="vertical-align:top;" headers="d58266e302 ">
                  <p>Open a terminal and go to the folder that contains the downloaded compressed package
                    <samp class="filepath">SalesforceDiscoveryAgent-latest-linux.tar.gz</samp>.
                  </p>
                  <p>Extract the package.</p>
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>tar xzf SalesforceDiscoveryAgent-latest-linux.tar.gz</code></pre>
                  <p>Go to the extracted <samp class="filepath">SalesforceDiscoveryAgent</samp> folder.</p>
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>cd SalesforceDiscoveryAgent</code></pre>
                </td>

              </tr>
            </tbody>
          </table>
9. Replace the placeholders with your client credentials, application endpoint, Salesforce org instance URL, and application certificate, and run the command for your operating system.
    
    **Windows**
    
    ```
    msiexec --% /i "SalesforceDiscoveryAgent-latest-windows.msi" /qn /l*v "%TEMP%\da-install.log" ENDPOINT="YOUR_APP_ENDPOINT" CLIENTID="YOUR_CLIENT_ID" CLIENTSECRET="YOUR_CLIENT_SECRET" CERT="YOUR_APP_CERTIFICATE" ORGINSTANCEURL="YOUR_ORG_INSTANCE_URL"
    ```
    
    **macOS**
    
    ```
    sudo ./install.sh --client-id "YOUR_CLIENT_ID" --client-secret "YOUR_CLIENT_SECRET" --cert "YOUR_APP_CERTIFICATE" --endpoint "YOUR_APP_ENDPOINT" --org-instance-url "YOUR_ORG_INSTANCE_URL"
    ```
    
    **Linux**
    
    ```
    sudo ./install.sh --client-id "YOUR_CLIENT_ID" --client-secret "YOUR_CLIENT_SECRET" --cert "YOUR_APP_CERTIFICATE" --endpoint "YOUR_APP_ENDPOINT" --org-instance-url "YOUR_ORG_INSTANCE_URL"
    ```
    
    Use the public certificate copied from the Discovery Application record for `YOUR_APP_CERTIFICATE`. Keep the certificate value inside the quotation marks.
    
    For troubleshooting a Windows installation, open %TEMP%\\da-install.log. The `/l*v` option in the command writes the installation log to this path.
10. In Salesforce, return to the application's **Agents** tab and confirm that the installed agent appears in the list.

The agent runs in the background and reports hardware and software inventory through the Discovery Application to CMDB at the configured scan frequency.

For more information on monitoring agents and configuring scan frequency, see [Manage Discovery Agents](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_manage_agents.htm&release=264.0.0&type=5 "Monitor and configure discovery agents from a single page to keep asset data current and your Configuration Management Database (CMDB) synchronized. Review installed agents, set how often they report, and uninstall agents that are no longer required.").