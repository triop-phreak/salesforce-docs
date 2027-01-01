---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12552cd8008cd65782f9baf4da794bb509d1409303974b982e3a1455182538c4
title: Set Up Your Environment to Customize Omniscript Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_standard_set_up_your_environment_for_customizing_omniscript_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_standard_set_up_your_environment_for_customizing_omniscript_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef3fe33a3ed8adb3e37791c940050bd606d6ec944663b30026780df94a134613
description: Set up your developer environment by downloading the Omniscript elements that you want to customize and by deploying these elements in a Salesforce org.
products:
  - Omnistudio
release: "264"
---
# Set Up Your Environment to Customize Omniscript Elements

Set up your developer environment by downloading the Omniscript elements that you want to customize and by deploying these elements in a Salesforce org.

To customize Omniscript elements, use Salesforce CLI or Salesforce Extensions for Visual Studio Code.

- [Install Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm).
- [Set Up Visual Studio Code](https://trailhead.salesforce.com/content/learn/projects/quick-start-lightning-web-components/set-up-visual-studio-code).

1. Request an NPM repository access key from Salesforce Customer Support.
2. Create an `.npmrc` file in the directory where you want to install the Omniscript customization npm package, and set \_auth equal to your NPM repository access key.
    
    `always-auth=true  registry=https://repo.vlocity.com/repository/npm-public/ //repo.vlocity.com/repository/npm-public/:_auth="auth key"`
3. From the command-line interface, install the Omniscript customization npm package with the custom components.
    
    `npm install @omnistudio/omniscript_customization@254.0.0`
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_important.png)
    
    Important If you download a version below 254, some functionalities may fail. It is recommended that you download versions 254 or higher.
    
    See [npm documentation](https://docs.npmjs.com/cli/v10/commands/npm-install).
    
    After successful installation of the Omniscript customization npm package, verify the following:
    
    - These files exist in the directory you created in Step 2: `node_modules`, `package-lock.json`, `package.json`.
    - The `node_modules/@omnistudio/omniscript_customization` directory contains these files: `CHANGELOG.txt`, `LICENSE.txt`, `labels`, `lwc`, `messageChannels`, `package.json`, and `package.xml`.
4. Create a Salesforce DX Project.
    
    See [Set Up Visual Studio Code](https://trailhead.salesforce.com/content/learn/projects/quick-start-lightning-web-components/set-up-visual-studio-code) and [Create a Salesforce DX Project](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_ws_create_new.htm) .
5. Copy the `labels`, `lwc`, and `messageChannels` directories and the `package.xml` file from the Omniscript customization npm package to the DX project, matching the directories in the package.
    
    ![Directory structure for Omniscript component customization](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/actionutils_folder_structure.png)
6. Connect to your Salesforce org by using the CLI or Visual Studio Code.
    - To log in using CLI, run the `org login web` command.
        
        See [Authorize an Org Using a Browser](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_auth_web_flow.htm) .
    - In Visual Studio Code, type Command-Shift-P (Mac) or Ctrl-shift-P (Windows) to open the command palette, and then enter SFDX: Authorize an Org and the select **Custom**.
7. Deploy your DX project to your org:
    - To deploy the project by using CLI, run the `project deploy start` command.
    - To deploy the project by using Visual Studio Code, right-click each folder and select **Deploy This Source to Org**.
        
        Deploy the folders in this order: `/labels`, `/messageChannels`, and `/lwc`. The deploy order is important because only one folder is deployed at a time and each folder has dependencies on the other folders.
        
        See [Deploy Source to a Non-Source-Tracked Org](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_develop_any_org.htm) .