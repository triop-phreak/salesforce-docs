---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3bd61e6b9fc15d68adbdc55b0739f64c280e7c20d4d5294f577122fadb51417
title: Deploy Flexcards by Using Omnistudio Build Tool
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_deploy_flexcards_by_using_omnistudio_build_tool.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_deploy_flexcards_by_using_omnistudio_build_tool.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 039eb52791654a1caf93ab4ea9ff71a187e53420259e12f9bd7054c6d2987192
description: The Omnistudio Build Tool (formerly Vlocity Build Tool or VBT) is a node.js command-line automation tool that packages and deploys Salesforce data packs in a source-control-friendly format. If Omnistudio is enabled in your Salesforce org, you can use this tool to deploy the Flexcards.
products:
  - Media
release: "264"
---
# Deploy Flexcards by Using Omnistudio Build Tool

The Omnistudio Build Tool (formerly Vlocity Build Tool or VBT) is a node.js command-line automation tool that packages and deploys Salesforce data packs in a source-control-friendly format. If Omnistudio is enabled in your Salesforce org, you can use this tool to deploy the Flexcards.

Before You Begin

- [Install and Update the Omnistudio Build Tool](https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_install_upgrade.htm&type=5&language=en_US).

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |
| To create, read, update, and delete Flexcards: | Omnistudio Admin |

These are the benefits of deploying the Flexcards by using the Omnistudio Build Tool:

- Flexcards are activated automatically after ‌deployment.
- To avoid any potential overrides, the Flexcards are versioned as 252 for the Winter ‘25 release.
- The order of Flexcard attributes is maintained.

1. Authenticate your org by entering this command in Salesforce DX CLI.
    
    ```
    sfdx force:auth:web:login --instanceurl https://<your_org_url>
    ```
    
    See [Authentication Methods for the Omnistudio Build Tool](https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_auth.htm&type=5&language=en_US).
2. To set up the local compile, request a username and password for the private Node Package Manager (NPM) repository.
    
    If you have previously used OmniOut, use the same credentials.
    
    If you don’t have credentials, go to https://repo.vlocity.com/repository/vlocity-public/, and request an NPM repository access key from your customer representative by filing a support case for using OmniOut with the subject: Request for Access Key to Vlocity's Private NPM Repository.
3. To add the credentials to the .npmrc file in the user’s home directory, run this command:
    
    ```
    npm config set @omnistudio:registry https://repo.vlocity.com/repository/vlocity-public/
    ```
4. To log in, run this command, and enter your NPM repository credentials.
    
    ```
    npm login --registry=https://repo.vlocity.com/repository/vlocity-public/
    ```
5. To install the Flexcard compiler, run this command:
    
    ```
    npm install @omnistudio/flexcard-compiler
    ```
6. In your local system, create a folder for Omnistudio Build Tool deployment.
7. Create a YAML file by using this script:
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note This is a sample script. To update the card names in the manifest, use the YAML provided for IDX.
    
    ```
    projectPath: vlocity
    
    autoRetryErrors: true
    
    manifest:
    - FlexCard/sfiAdsDigitalGrid
    - FlexCard/sfiAdsGeneratePrintIssueButton
    -<Similarly_add_all_required_Flexcards_name>
    
    npmAuthKey: <PLACE_YOUR_NPM_AUTH_KEY_HERE>
    npmRepository: 'https://repo.vlocity.com/repository/vlocity-public/'
    ```
8. Move the YAML file to your root folder.
9. Download the [Omnistudio-enabled Flexcards](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000001p1Sv/IXqDSosbkIfZtdhNVc_ZWjyx2bU.apdR_9wJNp7MeK0).
10. Extract the ZIP file's contents, and move the FlexCard folder to the vlocity folder under your root folder.
11. To deploy Flexcards, open a command line interface from your root folder path, and run this command:
    
    ```
    vlocity -sfdx.username <ORG_USERNAME> -job <YAML_FILE_NAME> packDeploy
    ```

See Also:

- [Omnistudio Build Tool](https://help.salesforce.com/s/articleView?id=xcloud.os_data_deployment_with_build_tool.htm&type=5&language=en_US)
- [Supported Datapacks in Omnistudio Build Tool](https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_data_pack_types.htm&type=5&language=en_US)