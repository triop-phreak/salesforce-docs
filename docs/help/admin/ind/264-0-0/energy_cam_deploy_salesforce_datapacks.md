---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7633232ef775358a307bb50b227e37f5720eec7e3643a8331e15d14c15854417
title: Deploy Salesforce Datapacks for Customer Acquisition Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_cam_deploy_salesforce_datapacks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_cam_deploy_salesforce_datapacks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da4cd106f0992e91b3790323d4f9211343e7ee803ac4a2f8b4a8f8f87461fd71
description: After you download the Customer Acquisition Management SFDX datapacks, migrate them to your Salesforce org.
products:
  - Energy and Utilities
release: "264"
---
# Deploy Salesforce Datapacks for Customer Acquisition Management

After you download the Customer Acquisition Management SFDX datapacks, migrate them to your Salesforce org.

Before you begin:

Extract EUC\_CAM\_Sfdx\_Datapacks or the EUC\_CAM\_OSRT\_Sfdx\_Datapacks to the CAM\_SFDX folder. Create the folder if it doesn't already exist.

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
2. Move the **package.xml** file from salesforce\_sfdx/main/default to the CAM\_SFDX folder.
    
    ![The CAM SFDX folder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/static_resources/cam_sfdx_folder.png)
3. Move images to a new VEEDigitalSalesStaticResources folder.
    1. Open CAM\_SFDX/staticresources/VEEDigitalSalesStaticResources.
    2. Create a folder named VEEDigitalSalesStaticResources.
    3. Move the all images from CAM\_SFDX/staticresources/VEEDigitalSalesStaticResources to CAM\_SFDX/staticresources/VEEDigitalSalesStaticResources/VEEDigitalSalesStaticResources.
4. Open the CAM\_SFDX folder in Visual Studio Code.
5. Authenticate your org if you have not already done so. See [Prepare Your Org for Customer Acquisition Management Static Resources](https://help.salesforce.com/s/articleView?id=ind.energy_cam_prepare_the_target_org_for_static_resources.htm&release=264.0.0&type=5 "Configure your org and install desktop utilities to prepare for the download and deployment of Customer Acquisition Management resources.").
6. For orgs that use Standard OmniStudio Content and Runtime, update the site metadata
7. Deploy components from to your target org.
    1. In VSCode, in the left panel, right-click the salesforce-sfdx folder.
        
        For Mac devices, CMD + click the salesforce-sfdx folder.
    2. Click **SFDX: Deploy Source to Org**.
        
        If deployment fails for any component, select the components that failed and deploy them individually.