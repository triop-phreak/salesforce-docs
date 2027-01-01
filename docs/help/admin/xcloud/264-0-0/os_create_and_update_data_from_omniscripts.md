---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3c3a6acec8a09966957be726c47ab474e8a5241b4f1348ef14fae4ba1d366c0
title: Create and Update Data from Omniscripts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_and_update_data_from_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_and_update_data_from_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d333d04dbe608eb8e892d9af912a3539d7f701b111f68a02bd5abe3416860f2
description: For the managed package runtime, Omniscripts post data to Salesforce and external databases using Action elements that integrate Omnistudio Data Mappers, Integration Procedures, external calls, and Apex.
products:
  - Omnistudio
release: "264"
---
# Create and Update Data from Omniscripts (Managed Package)

For the managed package runtime, Omniscripts post data to Salesforce and external databases using Action elements that integrate Omnistudio Data Mappers, Integration Procedures, external calls, and Apex.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- **[Post Salesforce Data from Omniscripts (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_post_salesforce_data_from_omniscripts.htm&release=264.0.0&type=5)**  
    For the managed package runtime, create and update sObjects and external objects from an Omniscript using the Omnistudio Data Mapper Post Action. If multiple actions are needed, use an Integration Procedure to host the Data Mapper Post Action and handle the requests.
- **[Fill a PDF From Omniscript Using Omnistudio Data Mapper (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_fill_a_pdf_from_omniscript_using_dataraptor.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can fill a PDF using elements from an Omniscript.
- **[Upload Files and Images in Omniscripts (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_upload_files_and_images_in_omniscripts.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to upload files in an Omniscript, add a File input element. To upload an image, add an Image input element. Details about uploads are added to the Files node of the Omniscript's Data JSON.
- **[Posting Data to the Application Object using the Post to Object Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_posting_data_to_the_application_object_using_the_post_to_object_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can submit an Omniscript directly to the Vlocity Application object using the Post to Object Action Element. The Vlocity Application object enables an in-progress Omniscript to be stored and resumed later. The Omniscript can be resumed by the original user, reviewed, or approved. This can either be a button on a Step or a remote action that runs between Steps. The entire JSON, including attachments, submits.