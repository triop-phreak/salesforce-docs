---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03c338e1f63665dcc15cba6eb8c7f62b1308bc6abd523bd75b2181f6cdc3d650
title: Authorize Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_authorize_your_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_authorize_your_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cd25a3e17e4ed4e3078bbf088972f5cef82d912cd705b059fb95bb828e5b06c
description: The extension uses Salesforce CLI for authentication. You must authorize an org before using extension features.
products:
  - Data 360
release: "264"
---
# Authorize Your Org

The extension uses Salesforce CLI for authentication. You must authorize an org before using extension features.

1. If you haven't installed the Salesforce CLI, run this command to install it:
    
    ```
    npm install -g @salesforce/cli
    ```
    
    Alternatively, see [Install the Salesforce CLI](https://developer.salesforce.com/tools/salesforcecli) for other installation options.
2. Create a Salesforce DX project.
    1. In VS Code, open the **View** menu and choose **Command Palette**. (Type Cmd+Shift+P (Mac) or Ctrl+Shift+P (Windows/Linux) to quickly open the Command Palette.)
    2. Type **SFDX: Create Project** in the palette and select it from the list.
    3. Choose a directory on your computer to store the files for the project, and click **Create Project**.
        
        VS Code refreshes and your project appears in the Explorer panel. For more information on creating a Salesforce DX project, see [Create a Salesforce DX Project](https://developer.salesforce.com/tools/vscode/en/user-guide/development-models).
3. Authorize your org.
    1. In VS Code, open the command palette.
    2. Type **SFDX: Authorize an Org** and select it from the list.
    3. Choose **Custom** (Custom org) as the org type.
    4. Enter your org's login URL.
        
        For production: [https://login.salesforce.com](https://login.salesforce.com). For sandbox: [https://test.salesforce.com](https://test.salesforce.com). For My Domain: https://your-domain.my.salesforce.com
    5. Log in with your Salesforce credentials and allow access when prompted.
    6. (Optional) Set an alias for your org, especially if you work with multiple orgs.
    7. Complete the OAuth flow in your browser.
        
        Use your org's login page URL, not a URL from an already logged-in session
4. Verify the connection.
    
    Open a terminal in VS Code and run `sf org display`. You should see your org's Instance URL, Username, and Access Token. After it is authorized, the extension automatically uses Salesforce CLI credentials for all operations.