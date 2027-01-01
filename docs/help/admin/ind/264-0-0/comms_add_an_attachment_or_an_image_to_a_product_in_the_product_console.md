---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3f367834ff64e978fadaa5af8777971e7ef1c1c5b2cfbe13174355064a02ea9
title: Add an Attachment or an Image to a Product in the Product Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_an_attachment_or_an_image_to_a_product_in_the_product_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_an_attachment_or_an_image_to_a_product_in_the_product_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc4808c4b1dcc42e203d5c8498669b9f4d997f0a1cee79ed8cca147aa990392c
description: The Product Console provides the ability to upload various types of attachments, including images and documents. On the Attachments tab, you indicate the product image to show across different channels.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add an Attachment or an Image to a Product in the Product Console

The Product Console provides the ability to upload various types of attachments, including images and documents. On the Attachments tab, you indicate the product image to show across different channels.

1. From the Product Console, select the product to which to add the image.
2. Click the **Attachments** facet.
3. Click **New Attachment**.
    
    The General Properties panel appears.
    
    ![The General Properties panel and New Attachment button for an example product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_prod_attachment.png)
4. In the Attachment General Properties window, enter the following information:
    
    - Name: This value is only visible at design-time in the Attachments facet of the Console.
    - Description: This value is only visible at design-time in the Attachments facet of the Console.
    - Content Type: Click the down arrow and select an option, for example, Image.
    - Url: Select the URL to the image, video, or file. The Product Console does not have the capability to upload files, so it only supports product images through an absolute or relative URL.
    - Default Image: If the default flag is checked, the image appears as the default image in the Product Details window in the Industries Cart.
    - Sequence: The sequence value is used to order multiple images in the Gallery in the Product Details window in the Industries Cart.
5. In the General Properties window, click **Save**.