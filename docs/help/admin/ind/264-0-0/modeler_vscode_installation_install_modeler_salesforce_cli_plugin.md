---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11542c14ef0b4192acd9148e0d538ab6c55592f7b036868a16103754f5feec61
title: Install Modeler Salesforce CLI Plugin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_installation_install_modeler_salesforce_cli_plugin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_install_modeler_salesforce_cli_plugin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e1e72c00a890df16e9f864eed611ed51b73562a5f71ca707d8365b3737d5aee
description: After you install Salesforce CLI on your machine, install the Modeler Salesforce CLI plugin by using npm.
products:
  - Consumer Goods
release: "264"
---
# Install Modeler Salesforce CLI Plugin

After you install Salesforce CLI on your machine, install the Modeler Salesforce CLI plugin by using npm.

### Required Editions

Make sure that all the required setup and tool installations listed in [Prerequisites](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_prerequisites.htm&language=en_US) are complete.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17708e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17708e68 ">To install Modeler CLI plugin</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17708e68 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

Perform these steps to install the Modeler CLI plugin on your machine.

1. In the Terminal or at the command prompt, run `sf plugins install @ind-rcg/modeler-sfdx-cli-plugin`.
2. To verify that you installed your Modeler plugin correctly, run `sf modeler workspace --help`.
    
    The command returns a list of Modeler CLI commands.

Review these configurations and error-handling guidance in case the Modeler CLI plugin installation on Windows fails.

- Based on the version of Microsoft Build Tools that was installed during the Node.js installation, set the environment variable `VCTargetsPath`.
    
    Run this command for Microsoft Build Tools version 2019:
    
    `set VCTargetsPath=C:\Program Files (x86)\Microsoft Visual Studio\2019\BuildTools\MSBuild\Microsoft\VC\v160\`
    
    Include the backslash (`\`) at the end of the command to ensure that the environment variable is set correctly. If you are using a different version of Microsoft Build Tools, set the `VCTargets` path accordingly.
- Ensure that you have the necessary rights to run Windows PowerShell in FullLanguage mode. To verify, run the`$ExecutionContext.SessionState.LanguageMode` command in PowerShell. It returns FullLanguage if you have the appropriate rights. If the FullLanguage mode doesn’t exist, manually install Microsoft Build Tools 2015 and restart your Windows machine.
- If you get the "Unable to update lock within the stale threshold" error, we recommend that you retry the installation command a couple times. In each retry, use `--verbose` to see the progress.
- If you installed Visual Studio Build Tools 2017 and you get node-gyp errors during the CLI installation, install Windows 8.1 SDK by using Visual Studio Installer.
- If you installed multiple Microsoft Build Tools, make sure that node-gyp uses the correct versions. You can modify the .npmrc file to make node-gyp use the version of the build tools specified in `VCTargetsPath`. Here’s an example of the .npmrc file for Visual Studio 2019:
    
    `msvs_version=2019 msbuild_path=C:\Program Files (x86)\Microsoft Visual Studio\2019\Professional\MSBuild\Current\Bin\MSBuild.exe`