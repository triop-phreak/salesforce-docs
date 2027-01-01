---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abc78ffe9a99706e14d92f87f9ac1ec8dd1f585dc3e5099e2d4006ec0d506c77
title: Install and Set Up Visual Studio Code Based Modeler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_installation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02d4afdfbc94c7e914ee25c51ed18198001be040af4e0e0637e34a9bc99f19be
description: To work with contracts and to customize the Consumer Goods Cloud offline mobile app, install the Visual Studio Code based Modeler for Consumer Goods Cloud on a local machine .
products:
  - Consumer Goods
release: "264"
---
# Install and Set Up Visual Studio Code Based Modeler

To work with contracts and to customize the Consumer Goods Cloud offline mobile app, install the Visual Studio Code based Modeler for Consumer Goods Cloud on a local machine .

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

## Overview

The Visual Studio Code based Modeler command line interface (CLI) plugin is fully integrated into the Salesforce CLI. The Modeler CLI plugin helps you perform various Modeler operations such as validating contracts, building your custom app, running the simulation of your custom CG Cloud offline mobile app directly on your machine, and creating deployment packages.

- **[Prerequisites](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_prerequisites.htm&release=264.0.0&type=5)**  
    Review the system requirements to get the most out of Visual Studio Code based Modeler for Consumer Goods Cloud and developer tools.
- **[Install Modeler Salesforce CLI Plugin](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_install_modeler_salesforce_cli_plugin.htm&release=264.0.0&type=5)**  
    After you install Salesforce CLI on your machine, install the Modeler Salesforce CLI plugin by using npm.
- **[Update Modeler CLI Plugin](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_update_modeler_salesforce_cli_plugin.htm&release=264.0.0&type=5)**  
    Update your Modeler CLI plugin to take advantage of the new and enhanced capabilities in the product. When a new version of the Modeler CLI plugin is available, a notification appears as a log message in the CLI console and you can run a command and update the plugin.
- **[Set Up Git for Easy Integration of Releases](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_setup_git_parent.htm&release=264.0.0&type=5)**  
    To update customized contracts from a newly-released version and to create a customized contract based on a specific version, we recommend that you set up your Git repository and branches as shown in this workflow.
- **[Download Modeler Design Contracts](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_model_app_designcontract_download.htm&release=264.0.0&type=5)**  
    Download Visual Studio Code Based Modeler Modeler design contracts from the Custom - Managed section in Lightning App Builder.
- **[CLI Command to Import Contracts to a Modeler Workspace](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_import_contracts.htm&release=264.0.0&type=5)**  
    After you’ve created your Modeler workspace, clone the contracts to your Modeler workspace by using the importContracts CLI command.
- **[Enable External Browser Login](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_external_browser_login.htm&release=264.0.0&type=5)**  
    Enable External Browser Login (EBL) to allow Consumer Goods Cloud mobile app users to authenticate through their device’s system browser instead of an embedded WebView. EBL supports advanced enterprise security features including Microsoft Intune Conditional Access SSO, FIDO2/passkeys, and biometric authentication.
- **[Create a Connected App](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_create_connected_app.htm&release=264.0.0&type=5)**  
    To enable Visual Studio Code based Modeler to integrate with Salesforce via APIs, create a connected app.
- **[Start the Simulator App for the First Time](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_start_the_simulator_app_for_the_first_time.htm&release=264.0.0&type=5)**  
    After you create the Modeler workspace and generate a successful build in VS Code based Modeler, launch the simulator UI of the mobile app. Test the Consumer Goods Cloud offline mobile app as it appears on one of the available target platforms on a tablet or mobile phone.
- **[Explore the Modeler Workspace](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_explore_the_workspace.htm&release=264.0.0&type=5)**  
    Your Modeler workspace contains a structure built by the Modeler CLI that holds the contracts and other artifacts. The workspace also contains other local configuration data that are required for the workspace or for generating output of the VS Code based Modeler build processes.
- **[Create a Deployment Package](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_create_a_deployment_package.htm&release=264.0.0&type=5)**  
    The Modeler deployment package contains the runtime artifacts (RTAs) required to deploy the CG Cloud offline mobile app.
- **[Helpful Commands](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_helpful_commands.htm&release=264.0.0&type=5)**  
    Here’s a quick reference list of the Visual Studio (VS) Code Based Modeler CLI commands.
- **[Accelerate Mobile App Customizations with AI](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ai_wiki.htm&release=264.0.0&type=5)**  
    The ai-wiki/ directory gives you contextual guidance right inside your workspace. It speeds up customization, troubleshoots issues, and builds Consumer Goods Cloud mobile app features faster. When you install or update the Modeler Salesforce CLI plugin, the system automatically distributes and manages ai-wiki/ across your workspaces.
- **[CLI Modeler Plugin Authentication Limitations](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cli_auth_limitation.htm&release=264.0.0&type=5)**  
    When you authenticate or open the browser simulator using the Visual Studio Code-based Salesforce CLI Modeler plugin, two login limitations can cause the Proof Key for Code Exchange (PKCE) authorization-code flow to fail. Configure your org and workspace settings as described here to ensure successful authentication.

#### See Also

- [Prerequisites](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_prerequisites.htm&release=264.0.0&type=5 "Review the system requirements to get the most out of Visual Studio Code based Modeler for Consumer Goods Cloud and developer tools.")
- [Scan Prefixes and Suffixes](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_scan_prefixandsuffix.htm&release=264.0.0&type=5 "The scanner event sends all the data that’s included in a prefix-suffix bracket. The prefix and suffix are registered with the Bluetooth scanner and are added to each scanned result automatically. The event only contains the scanned code. For example, if you set ! as the prefix and carriage return as the suffix, scan a barcode representation of 123456 results in !123456\r sent to the device. The bar code event contains only 123456. You can change the prefix and suffix by calling the Facade.updateBTPrefixSuffixAsync() function.")
- [Update Modeler CLI Plugin](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_update_modeler_salesforce_cli_plugin.htm&release=264.0.0&type=5 "Update your Modeler CLI plugin to take advantage of the new and enhanced capabilities in the product. When a new version of the Modeler CLI plugin is available, a notification appears as a log message in the CLI console and you can run a command and update the plugin.")
- [Start the Simulator App for the First Time](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_start_the_simulator_app_for_the_first_time.htm&release=264.0.0&type=5 "After you create the Modeler workspace and generate a successful build in VS Code based Modeler, launch the simulator UI of the mobile app. Test the Consumer Goods Cloud offline mobile app as it appears on one of the available target platforms on a tablet or mobile phone.")
- [Explore the Modeler Workspace](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_explore_the_workspace.htm&release=264.0.0&type=5 "Your Modeler workspace contains a structure built by the Modeler CLI that holds the contracts and other artifacts. The workspace also contains other local configuration data that are required for the workspace or for generating output of the VS Code based Modeler build processes.")
- [Create a Deployment Package](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_create_a_deployment_package.htm&release=264.0.0&type=5 "The Modeler deployment package contains the runtime artifacts (RTAs) required to deploy the CG Cloud offline mobile app.")
- [Helpful Commands](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_helpful_commands.htm&release=264.0.0&type=5 "Here’s a quick reference list of the Visual Studio (VS) Code Based Modeler CLI commands.")