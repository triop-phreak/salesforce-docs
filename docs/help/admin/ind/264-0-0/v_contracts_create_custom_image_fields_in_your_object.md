---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc6624081f9a7c35378d0c06ad8b5c2d55c03b7815fd529ce0e6841efe8fb730
title: Create Custom Image Fields in your Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_custom_image_fields_in_your_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_custom_image_fields_in_your_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56320ecc1ae23f344d6dabb3597e2143d53b5aac5d645326d0762dcdcf447af4
description: Create a custom text field in any object (standard or custom) from where you want to fetch your image. You must map the image API name from your object using Omnistudio Data Mapper to render the image in the generated document.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create Custom Image Fields in your Object

Create a custom text field in any object (standard or custom) from where you want to fetch your image. You must map the image API name from your object using Omnistudio Data Mapper to render the image in the generated document.

1. Go to Setup, and then click Object Manager.
2. In the Quick Find box, search for the object in which you want to add a custom text field.
3. Click object name and then **Field & Relationships**.
4. Click **New**.
5. Select **Text** for the Data Type. Click **Next**.
6. Enter the Field Label, Length, and Field Name details, and then click **Next**.
    
    For example, IMG Document Generation is the field label.
7. In the Field-Level Security for Profile, select the **Visible** checkbox for the profiles that must see the custom field. Click **Next**.
    
    The custom field is hidden from all profiles if you don’t add it to field-level security.
8. Click **Save**.
9. In the Field & Relationships tab, search for the custom field, such as IMG Document Generation.
10. Make a note of the Field Name (API name) to use it later in your Data Mapper Extract.
    
    For example, ins\_238\_\_IMG\_Document\_Generation\_\_c. Here **ins\_238\_\_** is the namespace.