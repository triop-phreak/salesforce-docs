---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23a655b3da08086be9ca32f8db23980153c4926c9735683887a95818e4575c4a
title: Prepare Your Org for Customer Acquisition Management Static Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_cam_prepare_the_target_org_for_static_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_cam_prepare_the_target_org_for_static_resources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 562b5b2a7b5b457ec3122224175a0b9e3af60b762797bd4cd29a3d59783f7cb7
description: Configure your org and install desktop utilities to prepare for the download and deployment of Customer Acquisition Management resources.
products:
  - Energy and Utilities
release: "264"
---
# Prepare Your Org for Customer Acquisition Management Static Resources

Configure your org and install desktop utilities to prepare for the download and deployment of Customer Acquisition Management resources.

In order to deploy the static resource components, you must configure Lightning Web Components, and download these desktop utilities:

- Salesforce CLI: A command-line interface for all Salesforce developer tools.
- Visual Code Studio (VS Code): A free, open-source code editor.
- Workbench IDX Alpha: A desktop application for deploying OmniStudio data packs and Salesforce metadata.

1. Add the necessary URLs for Lightning Web Components (LWCs).
    1. From the App Launcher, find and select **OmniStudio FlexCards**.
    2. Click the **Warnings** icon, and then copy the two URLs from the Warnings window.
        
        If no warnings appear, skip updating the remote site settings and move to the next step.
    3. From Setup, in the Quick Find box, enter Remote Site Settings, and then select **Remote Site Settings**.
    4. Click **New Remote Site** and individually create these LWC remote sites with the URLs that you copied:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29493e115">Remote Site Name</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29493e118">Remote Site URL</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Remote Site Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29493e115 ">LWC_1</td>

                    <td data-label="Remote Site URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d29493e118 ">
                      <p>
                        <code>https://my-domain-name--vlocity-cmt.visualforce.com</code>
                      </p>
                      <p style="margin-bottom:0;">Example: https://core-web-82002--vlocity-cmt.visualforce.com</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Remote Site Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d29493e115 ">LWC_2</td>

                    <td data-label="Remote Site URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d29493e118 ">
                      <p>
                        <code>https://my-domain-name.lightning.force.com</code>
                      </p>
                      <p style="margin-bottom:0;">Example: https://core-web-82002.lightning.force.com</p>
                    </td>

                  </tr>
                </tbody>
              </table>
    5. Save your changes.
2. Download and install Salesforce CLI. See [Salesforce CLI](https://developer.salesforce.com/tools/salesforcecli).
3. Download and install Visual Studio Code. See [Visual Studio Code](https://code.visualstudio.com/).
4. Install Salesforce Extension Pack in Visual Studio Code:
    1. Launch Visual Studio Code.
    2. Click the **Extensions** icon.
    3. Search for Salesforce Extension Pack and click **Install**.
5. Create a project in Visual Studio Code:
    1. Press Ctrl+Shift+P (Windows) or Cmd+Shift+P (macOS) to make the command palette appear.
    2. Type and select **SFDX: Create Project with Manifest**.
    3. Select **Standard**.
    4. Enter any project name, press enter.
    5. Select a location on your computer for the project files to go.
    6. Click **Create Project**.
6. Authenticate your target org:
    1. Press Ctrl+Shift+P (Windows) or Cmd+Shift+P (macOS).
        
        The command palette opens.
    2. Type SFDX: Authorize an Org, then select **SFDX: Authorize an Org**.
    3. To accept the default login URL, press **Enter**.
    4. Enter an alias.
        
        For example, you can enter Astro.
        
        A new Salesforce login window opens in a browser.
    5. Log in to your target org.
    6. When you are asked to grant access to the connected app, click **Allow**, then close the browser window.
        
        The command-line terminal window displays a message when the authentication is successful.
7. Install and configure IDX Workbench Alpha for deployment. See [Install IDX Workbench Alpha](https://help.salesforce.com/s/articleView?id=xcloud.os_install_idx_workbench.htm&type=5&language=en_US).