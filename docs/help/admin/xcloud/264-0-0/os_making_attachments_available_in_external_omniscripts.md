---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89716553572bab94fe0546441104f228ccfeea52e459a11da9f7f52e69c75c32
title: Making Attachments Available in External Omniscripts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_making_attachments_available_in_external_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_making_attachments_available_in_external_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0cede48da7faa9407661a6dd57986096fbb93618ad28e1b2d1a65d3a845a875
description: "For the managed package runtime, to render attachments on an external Omniscript:"
products:
  - Omnistudio
release: "264"
---
# Making Attachments Available in External Omniscripts (Managed Package)

For the managed package runtime, to render attachments on an external Omniscript:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to your attachment, and download it.
2. Go to the **Documents** tab, and click **New**.
3. Check the box labeled **Externally Available Image** and upload the attachment as a document.
4. Right-click the image on the document, and select **Copy Image Location**.
5. Paste the image location in a simple text editor or notepad. Remove the host information and remove extraneous parameters so that the path resembles the format of this example: `/servlet/servlet.ImageServer?id=015f4000002W0eV&oid=00Df400000380sD`.
6. Navigate to the Record page where the file will be attached. If this is a Product record, edit the record layout to include the Product Attachment List Visualforce page.
7. Click the **New Attachment** button, and fill out the form.
8. Instead of uploading the file again, copy the modified URL from step 5, and paste it into the **URL** field..
9. Leave **URL Name** blank.
10. Set **Content Type** to **Image**.
11. Set **Is Default Image** to **Yes**, and Save the attachment.
12. The name is the record Id, which can be used to edit the record in the future.
13. The image is now accessible in external Omniscripts.