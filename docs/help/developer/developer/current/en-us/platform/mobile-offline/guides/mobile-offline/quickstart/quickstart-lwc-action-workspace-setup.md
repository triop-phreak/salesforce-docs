---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b934e0a93a05ccb0150ee14b8aee8a340b1159bba0f62c8bfd6218d4cbe0cff4
title: Workspace Setup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/quickstart/quickstart-lwc-action-workspace-setup.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/quickstart-lwc-action-workspace-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6e80148a07842006c2a20dc471a2f906567a227c43beee9819b58e9f914571e
products:
  - Mobile App
---

# Workspace Setup

Set up your development environment, create a project to develop your LWC in, and connect your project to Salesforce.

1.  Launch VS Code.

2.  Select **File** | **Open** and open a project to use with your org.

    **note:** If you don’t have a project created, you can open the VS Code Command Palette by clicking **View** | **Command Palette**, enter `SFDX`, and select **SFDX: Create a Project**. Then follow the prompts.

3.  In the menu bar, select **View** | **Terminal** to open VS Code’s integrated terminal if it’s not already visible.

4.  Run the following command to install the Salesforce Extension Plugins for mobile.

    ```javascript
    sf plugins install @salesforce/lwc-dev-mobile
    ```

5.  In the menu bar, select **View** | **Command Palette** to open the VS Code Command Palette.

6.  Enter `SFDX` and select **SFDX: Authorize an Org**.

7.  Select the org you want to use and press **Enter**.

    A web page opens for the org login.

8.  Verify your org authorization by checking the bottom left in VS Code.

    You should see your username in the VS Code status bar.

    ![VS Code status bar showing org authentication status](https://developer.salesforce.com/media/mobile-offline/qs_action_vscode_auth.png)

    If you have difficulty authorizing SFDX for access to your org, see [SFDX Authorization](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_auth.htm).
