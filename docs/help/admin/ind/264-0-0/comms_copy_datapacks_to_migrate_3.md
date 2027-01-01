---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 019aa9b3816d61d36d6a0f2a3dffab45a9695f386bc170ce2b740cc5746baaa9
title: Copy Datapacks to Migrate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_copy_datapacks_to_migrate_3.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_copy_datapacks_to_migrate_3.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbcadf2cbfda3928a905c30703b8f39ed833b5aa74a34a54c1729a4f6704a378
description: For the second step to deploy the Industries CPQ in LWC, download the Industries CPQ static resource files. Then, extract and add them to your IDX workspace folder.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Copy Datapacks to Migrate

For the second step to deploy the Industries CPQ in LWC, download the Industries CPQ static resource files. Then, extract and add them to your IDX workspace folder.

1. From your Salesforce org, click **Setup** ![Setup Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/setup_icon.png) and go to Static Resources.
2. Find and download all of the CPQ static resources: CPQ\_browse\_flexcards, CPQ\_cart\_flexcards, CPQ\_common\_flexcards, CPQ\_config\_flexcards, CPQ\_multisite\_flexcards, CPQ\_DR\_IP\_OS, and CPQ\_assets\_flexcards.
    
    Click each resource, and then click **View file** to download and save it.
    
    ![Static resources](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_install_static_resources_multisite.png)
    
    The downloaded files look like the following example.
    
    ![Folder view of the downloaded zip files of the static resources](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq__lwc__install__downloaded__resources_multisite2.png)
3. Extract the downloaded CPQ\_browse\_flexcards.zip file.
4. Copy the extracted VlocityCard folder and its child folders to your IDX workbench/vlocity folder.
5. Extract the downloaded CPQ\_multisite\_flexcards.zip file.
    
    The extraction creates new multisite folders.
    
    ![CPQ Multisite Flexcards](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_install_multisite_files.png)
6. Copy the multisite child folders into your IDX workbench/vlocity/VlocityCard folder.
7. Extract the downloaded CPQ\_cart\_flexcards.zip, CPQ\_config\_flexcards.zip, and CPQ\_asssets\_flexcards.zip files.
    
    The extraction creates the folders VlocityCard 2, VlocityCard 3, and VlocityCard 4.
8. Copy the child folders in VlocityCard 2 into your IDX workbench/vlocity/VlocityCard folder.
    
    Don't copy the parent VlocityCard 2 folder.
9. Copy and paste the child folders in VlocityCard 3 into your IDX workbench/vlocity/VlocityCard folder.
10. Copy and paste the child folders in VlocityCard 4 into your IDX workbench/vlocity/VlocityCard folder.
    
    The copied child folders from the extracted files all reside within the vlocity/VlocityCard folder, as shown in the following example.
    
    ![The extracted child files copied to the ​vlocity/VlocityCard​ folder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_install_vcards_copied.png)
11. Extract the CPQ\_common\_flexcards.zip file.
    
    The extraction creates the vlocity\_cmt\_\_CPQ\_common\_flexcards folder with two child folders VlocityCard and salesforce\_sfdx.
12. Copy all the child folders in vlocity\_cmt\_\_CPQ\_common\_flexcards/VlocityCard into your IDX workbench/vlocity/VlocityCard folder.
13. From the extracted vlocity\_cmt\_\_CPQ\_common\_flexcards folder, copy the salesforce\_sfdx folder into your IDX workbench/ folder.
    
    Your project folder has the vlocity/ and salesforce\_sfdx/ folders.
    
    ![The copied salesforce\_sfdx folder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_install_sfdx_folder.png)
14. In your IDX workbench/salesforce\_sfdx/ folder, delete the CME or INS files that you're not using.
    
    If you're using the INS package, delete the CME files.
    
    - In the main/default/objects/Quote/webLinks/ folder, delete CreateOrder.webLink-meta.xml.
    
    If you're using the CME package, delete the INS files.
    
    - In the main/default/objects/Quote/webLinks/ folder, delete INSCreateOrder.webLink-meta.xml.
        
        ![List of XML files in CME](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/package_files.png)
15. Extract the downloaded CPQ\_DR\_IP\_OS.zip file.
    
    The extraction creates a vlocity\_cmt\_\_CPQ\_DR\_IP\_OS/ folder with three child folders: DataMapper, Omniscript, and IntegrationProcedure.
16. Copy DataMapper, Omniscript, and IntegrationProcedure into your IDX workbench/vlocity folder.
    
    ![The project vlocity​​ folder with the child folders ​DataRaptor​​, ​Omniscript​​, IntegrationProcedure, and ​VlocityCard.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_install_dripos_copied.png)
17. In your IDX workbench folder, create a sfdx-project.json file with a copy of the following code.
    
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
    
    Your IDX project folder has the sfdx-project.json file and the vlocity and salesforce\_sfdx folders
    
    ![The completed project file should include the two vlocity and salesforce\_sfdx folders and the sfdx-project.json file.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_install_final_copied_files.png)