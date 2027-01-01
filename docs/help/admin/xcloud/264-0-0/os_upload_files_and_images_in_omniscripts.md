---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6c5b9b1957e3755e35f2311eeb81d9115dcee1d687528eb1387fef6277b4723
title: Upload Files and Images in Omniscripts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_upload_files_and_images_in_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_upload_files_and_images_in_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2b39db5099d01e7846c14e2b94d28ad2569b4137aeac78a935837ab3319cf2a
description: For the managed package runtime, to upload files in an Omniscript, add a File input element. To upload an image, add an Image input element. Details about uploads are added to the Files node of the Omniscript's Data JSON.
products:
  - Omnistudio
release: "264"
---
# Upload Files and Images in Omniscripts (Managed Package)

For the managed package runtime, to upload files in an Omniscript, add a File input element. To upload an image, add an Image input element. Details about uploads are added to the Files node of the Omniscript's Data JSON.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

By default, files are uploaded to Salesforce Content Documents directly. To associate one or more Salesforce objects with the uploaded file, specify a comma-separated list of object Ids in the **Content Parent Id** field. In Salesforce, the uploaded files are listed in the sObject detail page's Content section.

To specify a Vlocity Open Interface to be run after the file or image is uploaded, set the **Remote Action** section's **Remote Class** and **Remote Method** fields. As input, the specified method receives a Map<String, Object> list containing the File data from the Data JSON. The options contain the remoteOptions and the filesMap, which contains the Ids of any Content documents that were created.

Beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, LWC Omniscripts support the File and Image elements. By default, the LWC File and LWC Image elements accept a file size of up to 2GB.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

In Angular Omniscripts, the standard file size attachment limit is 4 MB per remote action. For instructions on how to increase this limit, see [File and Image Upload Size Limits in Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_file_and_image_upload_size_limits_in_omniscript.htm&release=264.0.0&type=5 "For the managed package runtime, LWC Omniscripts support the File and Image elements. By default, the LWC File element accepts a file size of up to 2GB."). Note that file uploads over 5 MB consume an API call.

Omniscripts and Flexcards support all image file types by default. If set, the lightning-file-upload `accept` attribute filters file types in the user's file browser. If set, the **Don't allow HTML uploads as attachments or document records** security setting disallows .svg image files. See [Lightning Web Component File Upload](https://developer.salesforce.com/docs/component-library/bundle/lightning-file-upload/documentation).

- **[Add a File or Image to Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_file_or_image_to_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, add and configure a File or Image element to enable the upload of files and images. Files and images upload to Content Documents by default.
- **[Mapping File Attachments From an Omniscript to Salesforce (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_mapping_file_attachments_from_an_omniscript_to_salesforce.htm&release=264.0.0&type=5)**  
    For the managed package runtime, after adding a file or image to an Omniscript, you can map the file from the Omniscript to a parent record in Salesforce. Follow the instructions below to accomplish this:
- **[File and Image Upload Size Limits in Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_file_and_image_upload_size_limits_in_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, LWC Omniscripts support the File and Image elements. By default, the LWC File element accepts a file size of up to 2GB.
- **[File Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_file_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, this page contains information on File element Properties.
- **[Image Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_image_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, this page contains information on Image element Properties.