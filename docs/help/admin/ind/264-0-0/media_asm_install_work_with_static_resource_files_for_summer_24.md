---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee48e9660aec8aaeea1e6ead3dab3cd56a3ffc642dc5a498ec1871254781e8e8
title: Download Advertising Sales Management Static Resource Files for Summer '24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_install_work_with_static_resource_files_for_summer_24.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_install_work_with_static_resource_files_for_summer_24.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29186fbba8aa5b3cd8b4faa9901a45b79c5508bbab4f1a09f35e940e6fb6561f
description: Download and reorganize the static resource files into folders before you use IDX Workbench to deploy the Advertising Sales Management components to your target org.
products:
  - Media
release: "264"
---
# Download Advertising Sales Management Static Resource Files for Summer '24

Download and reorganize the static resource files into folders before you use IDX Workbench to deploy the Advertising Sales Management components to your target org.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From Setup, in the Quick Find box, enter Static Resources, and select it.
2. Click the Media\_ASM\_Cards static resource files, and click **View file** to download the file.
    
    Repeat this step for these files: Media\_ASM\_Datapacks, Media\_ASM\_DataRaptors, and Media\_ASM\_sfdx\_datapacks.
3. In your local system, create a folder named IDX\_Workbench, and create a child folder named vlocity.
4. Extract the contents of the Media\_ASM\_Cards ZIP file to the vlocity folder under IDX\_Workbench.
5. Extract the contents of the Media\_ASM\_Datapacks ZIP file, and move the contents of the expanded vlocity folder to the vlocity folder under IDX\_Workbench.
6. Extract the contents of the Media\_ASM\_DataRaptors ZIP file to the vlocity folder under IDX\_Workbench.
7. Extract the contents of the Media\_ASM\_sfdx\_datapacks ZIP file, and move the salesforce\_sfdx folder under IDX\_Workbench.
8. In the IDX\_Workbench folder, create a file named sfdx-project.json, and copy this code in the file.
    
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
        "sourceApiVersion": "60.0"
    }
    ```

Your files are now ready to use with IDX Workbench. See [Deploy Advertising Sales Management Summer '24 Components](https://help.salesforce.com/s/articleView?id=ind.media_asm_deploy_advertising_sales_management_summer_24_components.htm&release=264.0.0&type=5 "After you download the Advertising Sales Management static resource components, use IDX Workbench to deploy them to your target org.").