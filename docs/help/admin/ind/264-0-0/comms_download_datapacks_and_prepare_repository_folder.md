---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31fbde633f24b9d75c6a279817bad0fae90034685b45c83bf2fb8363a8c1835f
title: Download DataPacks and Prepare Repository Folder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_download_datapacks_and_prepare_repository_folder.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_download_datapacks_and_prepare_repository_folder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5dbb123442802b9998a54d533a00287eebdb29b338a06a55cd93c579d9f9d75
description: Download and extract the DataPacks and add the folders to your repository folder.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Download DataPacks and Prepare Repository Folder

Download and extract the DataPacks and add the folders to your repository folder.

1. From your Salesforce org, click **Setup** and go to Static Resources.
2. Find and download the CPQ static resources.
    
    You must download Flexcards\_Assets, Flexcards\_browse, Flexcard\_cart, Flexcards\_common, Flexcards\_config, Flexcards\_Multisite, and CPQ\_DR\_IP\_OS\_OS\_OSEnabled.
3. Click each resource, and then click **View file** to download and save it.
4. Extract the Flexcards\_common.zip file and open the Flexcards\_common folder.
    1. From the Flexcards\_common folder, copy the salesforce\_sfdx folder to the IDX Workspace folder.
    2. From the Flexcards\_common folder, copy the FlexCard folder to the IDX Workspace > vlocity folder.
5. Extract the other static resources files that have a FlexCard folder within it.
    
    The remaining static resource files to extract are Flexcards\_Assets, Flexcards\_browse, Flexcard\_cart, Flexcards\_config, and Flexcards\_Multisite.
    
    1. Copy the contents of the FlexCard folder from each static resource folder to the IDX Workspace > vlocity > FlexCard folder.
6. Extract the CPQ\_DR\_IP\_OS\_OSEnabled zip file and copy all its contents to the vlocity folder.
7. In your IDX Workspace folder, create a sfdx-project.json file with a copy of this code.
    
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
        "sourceApiVersion": "50.0"
    }
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note The Source API version 50 or later is required.
    
    Your IDX project folder now has the sfdx-project.json file and the vlocity and salesforce\_sfdx folders.