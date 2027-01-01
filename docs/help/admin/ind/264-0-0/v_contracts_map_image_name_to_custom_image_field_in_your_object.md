---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08616999ae5ea66fed2f5e27e6b19eeddea0315507c4cec818642ffc87def894
title: Map Image Name to Custom Image Field in Your Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_map_image_name_to_custom_image_field_in_your_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_image_name_to_custom_image_field_in_your_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be502085582f597d3c9a4a4e00a3e230928feff69efc48a41fe6355beff668d5
description: After you’ve uploaded an image to your org and created a custom field in your object, map the image name in the object's custom field. Using Omnistudio Data Mapper you can render the image in the generated document.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Map Image Name to Custom Image Field in Your Object

After you’ve uploaded an image to your org and created a custom field in your object, map the image name in the object's custom field. Using Omnistudio Data Mapper you can render the image in the generated document. 

1. Open your object with your custom image field and go to the **Details** tab.
2. Enter the image name in the custom image field.
    
    For example, in the IMG Document Generation field, enter Document Generation Image.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    The image name is case-sensitive. Ensure you use the exact name of the image file in the custom image field so that the Data Mapper Extract is able to pull the image.
3. Repeat steps 1 and 2 for all the images that you’ve added to the org to render in your generated document.