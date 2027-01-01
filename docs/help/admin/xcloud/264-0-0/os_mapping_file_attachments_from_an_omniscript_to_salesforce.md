---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8b64020818e7342fc6c1c091d0880c3d2569121f9c0ed49df62a96c2a3f50c7
title: Mapping File Attachments From an Omniscript to Salesforce (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_mapping_file_attachments_from_an_omniscript_to_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_mapping_file_attachments_from_an_omniscript_to_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 428a7b09d29c0316de329f46c887e10eac3c8a622e9c43bdc6b167027fa1b134
description: "For the managed package runtime, after adding a file or image to an Omniscript, you can map the file from the Omniscript to a parent record in Salesforce. Follow the instructions below to accomplish this:"
products:
  - Omnistudio
release: "264"
---
# Mapping File Attachments From an Omniscript to Salesforce (Managed Package)

For the managed package runtime, after adding a file or image to an Omniscript, you can map the file from the Omniscript to a parent record in Salesforce. Follow the instructions below to accomplish this:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

File elements using the **Upload to Content Document** functionality cannot be mapped in Omnistudio Data Mapper. If **Upload to Content Document** is checked and the file is mapped in Data Mapper the file will be corrupted.

Before You Begin

LWC Omniscripts do not support file mapping in Data Mapper. See [Add a File or Image to Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_file_or_image_to_omniscript.htm&release=264.0.0&type=5 "For the managed package runtime, add and configure a File or Image element to enable the upload of files and images. Files and images upload to Content Documents by default.").

1. From the Data Mapper Load (JSON) associated with the Omniscript, add the Attachment object to the Creation Sequence.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_attachment.png)
2. Create the following mappings (where FileElement is the name of the File element on the Omniscript):
    
    - **ContextId** = **Attachment.ParentId**
    - **fileElement:filename** = **Attachment.Name**
    - **fileElement:data** = **Attachment.Body**
        
        ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_file_data.png)
        
        ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_file_mapping.png)
3. Map an Object Id, such as the ContextId, to the **Attachment.ParentId**. If an object is being created in the same Data Mapper, create a Linked Mapping that maps the Id of the previously created or updated parent object to Attachment.ParentId.
4. (Optional) To ensure that files with the same name are not overwritten, check the **Upsert Key** box for the Attachment:ParentId and Attachment:Name mappings.