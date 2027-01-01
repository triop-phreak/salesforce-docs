---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c68af7a19ba75014e1fd4834360f24bc3b9ded76f71e16d28cce0763e0b4e4b6
title: Deploy Application Approval Metadata
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/Deploy_Application_Approval_Metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.Deploy_Application_Approval_Metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 662c561ee2bd31464cb48936de628b701d5c48ef923005067b7f0745920eeb7a
description: Download the Application Approval SFDX metadata, and deploy them to your Salesforce org.
products:
  - Energy and Utilities
release: "264"
---
# Deploy Application Approval Metadata

Download the Application Approval SFDX metadata, and deploy them to your Salesforce org.

In order to deploy the metadata, you must download Visual Code Studio (VS Code), a free, open-source code editor.

1. Download and install Visual Studio Code. See [Visual Studio Code](https://code.visualstudio.com/).
2. Install Salesforce Extension Pack in Visual Studio Code:
    1. Launch Visual Studio Code.
    2. Click the **Extensions** icon.
    3. Search for Salesforce Extension Pack and click **Install**.
3. Create a project in Visual Studio Code:
    1. Press Ctrl+Shift+P (Windows) or Cmd+Shift+P (macOS) to make the command palette appear.
    2. Type and select **SFDX: Create Project with Manifest**.
    3. Select **Standard**.
    4. Enter any project name, press enter.
    5. Select a location on your computer for the project files to go.
    6. Click **Create Project**.
4. Authenticate your target org:
    1. Press Ctrl+Shift+P (Windows) or Cmd+Shift+P (macOS).
        
        The command palette opens.
    2. Enter SFDX: Authorize an Org, and then select **SFDX: Authorize an Org**.
    3. To accept the default login URL, press **Enter**.
    4. Enter an alias.
        
        For example, enter Astro.
        
        A new Salesforce login window opens in a browser.
    5. Log in to your target org.
    6. When you are asked to grant access to the connected app, click **Allow**, and then close the browser window.
        
        The command-line terminal window shows a message when the authentication is successful.
5. Download and extract the metadata file.
    1. Download this datapack to your local desktop: [EUC\_ProgramApplnApproval\_Sfdx\_Datapacks.zip](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EUC_ProgramApplnApproval_Sfdx_Datapacks.zip).
    2. Create a ProgramApplnApproval\_SFDX folder in your local desktop.
    3. Extract EUC\_ProgramApplnApproval\_Sfdx\_Datapacks.zip to the ProgramApplnApproval\_SFDX folder
6. In the folder, create the file **sfdx-project.json** which contains the following code:
    
    ```
    {
        "packageDirectories": [
            {
                "path": "salesforce_sfdx",
                "default": true
            }
        ],
        "namespace": "",
        "sfdcLoginUrl": "https://login.salesforce.com",
        "sourceApiVersion": "59.0"
    }
    ```
7. Move the **package.xml** file from salesforce\_sfdx/main/default to the ProgramApplnApproval\_SFDX folder.
    
    ![ProgramApplnApproval\_SFDX folder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/static_resources/applnapp_sfdx_folder.png)
8. Open ProgramApplnApproval\_SFDX in Visual Studio Code.
9. Deploy components from to your target org.
    1. In VSCode, in the left panel, right-click the salesforce-sfdx folder.
        
        For Mac devices, CMD + click the salesforce-sfdx folder.
    2. Click **SFDX: Deploy Source to Org**.
        
        If deployment fails for any component, select the components that failed and deploy them individually.