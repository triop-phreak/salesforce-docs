---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acf943e0478140a8275885977ac89a0a756a4082e99f59ce92c2bd4e744494ad
title: Use Visual Studio (VS) Code and the Salesforce Extensions for CRM Analytics Template Development
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_templatesdev_vs_code_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_templatesdev_vs_code_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb533ead39d2c0a778681a5137ded9d0a8083ca45c00dd4966ca84dfa305e3ee
description: Microsoft Visual Studio (VS) Code provides the fastest, most efficient way to work with CRM Analytics templates. Here’s how to install and set up the tool.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Use Visual Studio (VS) Code and the Salesforce Extensions for CRM Analytics Template Development

Microsoft Visual Studio (VS) Code provides the fastest, most efficient way to work with CRM Analytics templates. Here’s how to install and set up the tool.

The VS Code Salesforce Analytics Extension Pack lets you work iteratively with templates using Salesforce DX (SFDX) and Salesforce CLI Analytics commands. Manage the lifecycle of a templated app from VS Code. Create a template from a CRM Analytics app. Edit the template JSON files to make the app customizable with a configuration wizard. Deploy the app to a scratch org to test it. And store the files in your source code control system of choice to enable collaborative template development.

Install VS Code and Salesforce Extensions

Prerequisites: Install Salesforce CLI and the Analytics CLI plugin, and create a development org before you install Visual Studio (VS) Code. See [Install the Analytics CLI plugin](https://help.salesforce.com/s/articleView?id=analytics.bi_cli_analytics_plugin_install.htm&release=264.0.0&type=5 "Follow these steps to set up the Analytics plugin for Salesforce command-line interface (CLI) for your CRM Analytics development project.").

Install VS Code, and get it set up for template development with the Salesforce Extension Pack and Salesforce Analytics Extension Pack.

1. Go to [https://code.visualstudio.com/](https://code.visualstudio.com/), and follow the instructions for downloading and installing VS Code.
2. Open VS Code.
3. Click the **Extensions** button, or open the **View** menu, and select **Extensions**.
4. In the **Search Extensions…** field, enter Salesforce Extension Pack.
5. Select **Salesforce Extension Pack**, and click **Install**.
6. Search for the **Salesforce Analytics Extension Pack**, and install it.

Create a VS Code Project

1. Open VS Code, open the **View** menu, and select **Command Palette**.
2. Type SFDX: Create Project with Manifest in the palette, and select **SFDX: Create Project with Manifest** from the options that appear.
3. Select **Analytics**, and enter a project name that’s easy for you to remember.
4. Choose a directory on your computer to store the files for the project, then click **Create Project**. The VS Code refreshes and your project appears in the **Explorer** panel on the left.

Connect VS Code to Your Development Org

1. In VS Code, open the command palette again, type Auth, and select **SFDX: Authorize an Org**.
2. Select **Project Default**, then enter an alias for your org. Again, enter an alias you can easily remember. Press the **Enter** key.
3. VS Code opens a browser to the Salesforce login page. Enter the credentials you used when you created your development org.

That opens the Home screen for your org. Any time you want to go right to your development org, enter the Auth command in the VS Code palette.

Issue Salesforce CLI commands for creating and managing Analytics templates from the VS Code Command Palette. See the [Salesforce Analytics CLI Plugin Command Reference](https://developer.salesforce.com/docs/analytics/bi-dev-guide-cli-reference/guide/bi-cli-reference.html).