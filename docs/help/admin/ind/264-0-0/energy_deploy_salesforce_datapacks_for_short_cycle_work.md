---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5bb23f070ad03ee989a6d8288d7152f219a513366c9c97e923dfacae1787313
title: Deploy Salesforce Datapacks for Short Cycle Work
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_deploy_salesforce_datapacks_for_short_cycle_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_deploy_salesforce_datapacks_for_short_cycle_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e820f7a9bb45361077e13fab23b1a735015334bb9b6b7b155cda8f15d8c00b9c
description: After you download the Short Cycle Work SFDX datapacks, migrate them to your Salesforce org.
products:
  - Energy and Utilities
release: "264"
---
# Deploy Salesforce Datapacks for Short Cycle Work

After you download the Short Cycle Work SFDX datapacks, migrate them to your Salesforce org.

Before you Begin:

Extract EUC\_SCW\_Sfdx\_Datapacks to the SCW\_SFDXfolder. Create the folder if it doesn't already exist.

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
2. Move the **package.xml** file from salesforce\_sfdx/main/default to the SCW\_SFDX folder.
    
    ![SCW-SFDX folder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/static_resources/scw_sfdx_folder.png)
3. Open SCW\_SFDX in Visual Studio Code.
4. Authenticate your org if you have not already done so. See [Prepare Your Org for Short Cycle Work Static Resources](https://help.salesforce.com/s/articleView?id=ind.energy_scw_prepare_the_target_org_for_static_resources.htm&release=264.0.0&type=5 "Configure your org and install desktop utilities to prepare for the download and deployment of Short Cycle Work resources.")
5. Deploy components from to your target org.
    1. In VSCode, in the left panel, right-click the salesforce-sfdx folder.
        
        For Mac devices, CMD + click the salesforce-sfdx folder.
    2. Click **SFDX: Deploy Source to Org**.
        
        If deployment fails for any component, select the components that failed and deploy them individually.