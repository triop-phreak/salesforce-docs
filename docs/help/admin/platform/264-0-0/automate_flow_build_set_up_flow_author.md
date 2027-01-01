---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f8ec6f3ea737dfc29e22ff92a454609729e3f667ae82f5cae1e5099b4b4d22d
title: Use Flow Author (Beta) to Build Flows in Visual Studio Code
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_set_up_flow_author.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_set_up_flow_author.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b36b4bb0d0693bcd331a9cb3000b85bd0bfd01b66b23c31d81a77dbbae9eec4
description: Build flows using plain English from Visual Studio Code. Install the Flow Author (beta) extension in VS Code, connect it to your org, and describe the flow you want to build.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Use Flow Author (Beta) to Build Flows in Visual Studio Code

Build flows using plain English from Visual Studio Code. Install the Flow Author (beta) extension in VS Code, connect it to your org, and describe the flow you want to build.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Data Cloud, and <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d337254e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d337254e68 ">To use Flow Author:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d337254e68 ">Agentforce Platform Developer and Admin permission set license (PSL) <strong>AND</strong> Agentforce Developer and Admin Tools permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Flow Author is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Before you set up Flow Author, make sure that you have these items.

- A Salesforce org with Agentforce enabled. A sandbox org is recommended. To enable Agentforce, see [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5&language=en_US).
- Visual Studio Code (VS Code) with the `code` command available on your system PATH. To confirm, run `code --version` in a terminal.
    
    - On macOS, to add the `code` command to your PATH, run `sudo ln -s "/Applications/Visual Studio Code.app/Contents/Resources/app/bin/code" /usr/local/bin/code`.
    - On Windows, the installer adds `code` to your PATH when you select the Add to PATH option. If the command isn’t available, rerun the installer and select that option.
- Salesforce CLI, available on your PATH and accessible from VS Code.
    
    - On macOS, run `brew install sf`. This command requires Homebrew.
    - On Windows, run `npm install --global @salesforce/cli`, or download and run the Windows installer from the Salesforce CLI download page.
- The Flow Author `.vsix` file. To obtain the extension, contact your Salesforce account executive.

Flow Author is a conversational flow-building tool for VS Code. You describe the flow that you want in plain English, and Flow Author generates it in your org. Flow Author supports autolaunched, record-triggered, schedule-triggered, and screen flows.

Flow Author acts within your user permissions and standard Flow Builder access, so you can do only what you're already allowed to do. Flow Author can't activate a flow by itself. Someone must review and approve activation.

1. Install the Flow Author extension.
    - To install from a terminal, run `code --install-extension vsix-file-name --force`, where vsix-file-name is the name of the Flow Author `.vsix` file. The command is the same on macOS and Windows.
    - To install from VS Code, open the Extensions panel (Cmd+Shift+X on macOS or Ctrl+Shift+X on Windows). Click the three-dot menu, select **Install from VSIX**, and select the `.vsix` file.
2. Open the Command Palette (Cmd+Shift+P on macOS or Ctrl+Shift+P on Windows), and run **Reload Window**.
3. Open the Command Palette, run **Preferences: Open User Settings (JSON)**, and add this line to the user settings file: `"salesforce.metadataVisualizer.advanced.payloadPlugins": ["flowintent"]`
4. In the VS Code activity bar, click the Flow Author icon to open the Flow Author sidebar.
5. Click the gear icon in the title bar of the sidebar. Or open the Command Palette and run **Flow Author: Configure Org Connection**.
6. Enter the instance URL of your sandbox org, for example `https://your-org.my.salesforce.com`, and click **Connect**.
    
    If a prompt to authorize the connection opens in your browser, approve it. Flow Author sets up the workspace and agent for you.
7. To open the chat panel, open the Command Palette and run **Flow Author: Open Chat**.
    
    The chat panel opens and displays a welcome message.
8. Describe the flow that you want to create.
    
    As Flow Author captures your intent, it displays a summary that confirms each requirement.
9. Review the summary, and click **Approve**.
    
    Flow Author generates your flow and displays it in VS Code so that you can review its structure before deployment.
10. Review the generated flow.
    
    Flow Author deploys the flow to your connected org.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example

In the chat panel, enter a prompt like “When a new account is created, send a welcome email to the primary contact.” Flow Author generates a flow in your org and shows it as a diagram.

If you run into problems during setup, try these solutions.

- **Provisioning fails with a 502 Bad Gateway error when you connect your org.** Try connecting again.
- **Flow Author doesn’t recognize your org alias after you log in.** Open a new terminal session, because the current session can have outdated authentication information. Then run `sf org login web --instance-url https://your-org-url --alias FLOW_AUTHOR_ORG`.
- **The extension doesn’t appear after you install it.** Quit VS Code completely (Cmd+Q on macOS, or close all windows on Windows), and reopen it.
- **You want to update to a newer version.** Download the latest `.vsix` file and reinstall it. The `--force` option overwrites the previous version.