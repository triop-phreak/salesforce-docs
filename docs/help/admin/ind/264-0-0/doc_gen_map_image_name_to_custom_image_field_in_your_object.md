---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d522ce9ccbf23df4a4dd52cc9e8945041e0ee47afe58ced043a3432fdeea7d72
title: Map Image Name to Custom Image Field in Your Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_map_image_name_to_custom_image_field_in_your_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_map_image_name_to_custom_image_field_in_your_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04ea2ffce36626abba16113d6b0e6c66634eefeea95c33bc43c79d4d02f0cf2d
description: After you’ve uploaded an image to your org and created a custom field in your object, map the image name in the object's custom field. Using Omnistudio Data Mapper you can render the image in the generated document.
products:
  - Omnistudio Document Generation
release: "264"
---
# Map Image Name to Custom Image Field in Your Object

After you’ve uploaded an image to your org and created a custom field in your object, map the image name in the object's custom field. Using Omnistudio Data Mapper you can render the image in the generated document. 

1. Open your object with your custom image field and go to the **Details** tab.
2. Enter the image name in the custom image field.
    
    For example, in the IMG Document Generation field, enter Document Generation Image.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)
    
    Note
    
    The image name is case-sensitive. Ensure you use the exact name of the image file in the custom image field so that the Data Mapper Extract is able to pull the image.
3. Repeat steps 1 and 2 for all the images that you’ve added to the org to render in your generated document.