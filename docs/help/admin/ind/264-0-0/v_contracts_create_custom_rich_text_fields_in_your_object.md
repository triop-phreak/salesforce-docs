---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f91a9b4906d88a69a67aaefb981458f1651b5a8be46f1a822d54d8a78429c189
title: Create Custom Rich Text Fields in your Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_custom_rich_text_fields_in_your_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_custom_rich_text_fields_in_your_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a77bb44acb045f3819a97301ff0a469df1f0fb1e1b429c322a55dfeca1e3020b
description: You can create a custom rich text field in any object (standard or custom). You must map the rich text field in your object using Omnistudio Data Mappers to render the rich text content in the generated document.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create Custom Rich Text Fields in your Object

You can create a custom rich text field in any object (standard or custom). You must map the rich text field in your object using Omnistudio Data Mappers to render the rich text content in the generated document.

1. Go to Setup, then click Object Manager.
2. In the Quick Find box, search for the object in which you want to add a custom rich text field.
3. Click <objectname> and then **Field & Relationships**.
4. Click **New**.
5. Select **Text Area (Rich)** for the Data Type. Click **Next**.
6. Enter the Field Label, Length, and Field Name details, and then click **Next**.
    
    For example, RichTextTest is the field label.
7. In the Field-Level Security for Profile, select the **Visible** checkbox for the profiles that must see the custom field. Click **Next**.
    
    The custom field is hidden from all profiles if you don’t add it to field-level security.
8. Click **Save**.
9. In the Field & Relationships tab, search for the custom rich text field, such RichTextTest.
10. Make a note of the Field Name (API name) to use it later in your Data Mapper Extract.
    
    For example, RichTextTest\_\_c.

**See Also**

[Create Custom Fields](https://help.salesforce.com/s/articleview?id=platform.adding_fields.htm&type=5)