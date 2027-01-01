---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43aba24040ac5c04016d977d101ec50bb65a314db833eef236d6e1b2b4b2d9bf
title: Deploy Salesforce Datapacks for Utility Self Serve Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_ssp_deploy_salesforce_datapacks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_ssp_deploy_salesforce_datapacks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b40abad8c4df07dc937e0d59635a97777ebcb6c9abb037e31fc63f1dac1a0be
description: After you download the Utility Self Serve Portal SFDX datapacks, migrate them to your Salesforce org.
products:
  - Energy and Utilities
release: "264"
---
# Deploy Salesforce Datapacks for Utility Self Serve Portal

After you download the Utility Self Serve Portal SFDX datapacks, migrate them to your Salesforce org.

Before you begin:

For orgs that use Standard OmniStudio Content and Runtime extract EUC\_SSP\_OSRT\_Sfdx\_Datapacks to the SSP\_SFDX folder. Create the folder if it doesn't already exist.

For orgs that use Standard OmniStudio Content, extract EUC\_SSP\_Sfdx\_Datapacks to the SSP\_SFDX folder. Create the folder if it doesn't already exist.

1. For each folder, create the file **sfdx-project.json** which contains the following code:
    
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
2. Move the **package.xml** file from salesforce\_sfdx/main/default to the SSP\_SFDX folder.
    
    ![SSP\_SFDX folder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/static_resources/ssp_sfdx_folder.png)
3. Open SSP\_SFDX in Visual Studio Code.
4. Authenticate your org if you have not already done so. See [Prepare Your Org for Utility Self Service Portal Static Resources](https://help.salesforce.com/s/articleView?id=ind.energy_ssp_prepare_the_target_org_for_static_resources.htm&release=264.0.0&type=5 "Configure your org and install desktop utilities to prepare for the download and deployment of Utility Self Service Portal resources.").
5. Deploy components from to your target org.
    1. In VSCode, in the left panel, right-click the salesforce-sfdx folder.
        
        For Mac devices, CMD + click the salesforce-sfdx folder.
    2. Click **SFDX: Deploy Source to Org**.
        
        If deployment fails for any component, select the components that failed and deploy them individually.