---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d71c6df79f6ae59974d9c8cd56be4716440cf3808e4e0b0f2db42957c170da17
title: Install Discovery Agents Using a Registration Token
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_discovery_install_agent_token.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_install_agent_token.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea732fc4952a2d6a0013e17ac075ef957e8418e09c8e57a6d42a441bb51f5640
description: Keep Configuration Management Database (CMDB) current with inventory from individual hosts. Use a registration token to connect discovery agents to the Discovery Application during installation on Windows, macOS, or Linux. This alternative supports small-scale or one-off deployments.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Install Discovery Agents Using a Registration Token

Keep Configuration Management Database (CMDB) current with inventory from individual hosts. Use a registration token to connect discovery agents to the Discovery Application during installation on Windows, macOS, or Linux. This alternative supports small-scale or one-off deployments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have Discovery enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83335e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83335e74 ">Manage Discovery Application</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83335e74 ">IT Service Asset Discovery</td>

          </tr>
        </tbody>
      </table>

Install the Discovery Application and verify that the application host and agent host can communicate over TCP ports 8190 and 8191. The connection uses mutual TLS (mTLS), with both hosts presenting certificates. For more information on application installation, see [Discovery Application Installation](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_install_app.htm&release=264.0.0&type=5 "Keep Configuration Management Database (CMDB) current with asset data collected through agentless scans. Install the Discovery Application on a Windows host to identify systems and configurations across your network without installing software on each device. Choose client credentials or a registration token to register the application with Salesforce.").

The registration token expires in 24 hours. Use a current token when you install the agent.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note We recommend programmatic installation using client credentials and the Discovery Application certificate. The inline-certificate option is recommended. Installation using a registration token is available as an alternative.

1. From the App Launcher, find and select **CMDB and Service Graph**.
2. In the left pane, select **Administration**, select **Discovery**, and then select **Applications**.
3. From the record actions for the Discovery Application that the agent connects to, select **View**.
4. Open the **Agents** tab and copy the registration token.
5. Select the operating system of the agent host and click **Download Agent**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)
    
    Note Command-line installation is also available for Windows. The installation page provides the command under **Install via command line with Registration token**.
6. Install the downloaded agent package on the host for its operating system.
    
     
    | Operating System | Installation Instructions |
    | --- | --- |
    | Windows | Open the installer and accept the terms and conditions. Enter the registration token when prompted, and complete the installation wizard. |
    | macOS | Extract the downloaded archive. In Terminal, run the registration-token installation command shown on the Agents tab from the extracted directory. Use the administrative privileges specified in the command. |
    | Linux | Extract the downloaded archive. In a terminal, run the registration-token installation command shown on the Agents tab from the extracted directory. Use the administrative privileges specified in the command. |
7. In Salesforce, return to the application's **Agents** tab and confirm that the installed agent appears in the list.

The agent runs in the background and reports hardware and software inventory through the Discovery Application to CMDB at the configured scan frequency.

For more information on monitoring agents and configuring scan frequency, see [Manage Discovery Agents](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_manage_agents.htm&release=264.0.0&type=5 "Monitor and configure discovery agents from a single page to keep asset data current and your Configuration Management Database (CMDB) synchronized. Review installed agents, set how often they report, and uninstall agents that are no longer required.").