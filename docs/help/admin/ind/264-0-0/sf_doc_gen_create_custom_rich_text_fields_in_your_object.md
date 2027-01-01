---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 951ae652d100b3a108402eb841fbf9e660d59152db70de4da285ebe19f1a3366
title: Create Custom Rich Text Fields for Your Object in Salesforce Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_doc_gen_create_custom_rich_text_fields_in_your_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_doc_gen_create_custom_rich_text_fields_in_your_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f22d961869671c85e80537fed95a3de7c00628ece7cd179883621ef2150557f
description: You can create a custom rich text field for any object. Map the rich text field in your object using Omnistudio Data Mappers to render the rich text content in the generated document.
products:
  - Salesforce Doc Gen
release: "264"
---
# Create Custom Rich Text Fields for Your Object in Salesforce Document Generation

You can create a custom rich text field for any object. Map the rich text field in your object using Omnistudio Data Mappers to render the rich text content in the generated document.

1. Go to Setup, then click **Object Manager**.
2. In the Quick Find box, search for the object to which you want to add a custom rich text field.
3. Click the object name and then **Field & Relationships**.
4. Click **New**.
5. Select **Text Area (Rich)** for the Data Type, and then click **Next**.
6. Enter the Field Label, Length, and Field Name details, and then click **Next**.
    
    For example, RichTextTest is the field label.
7. In the Field-Level Security for Profile, select the **Visible** checkbox for the profiles that must see the custom field. Click **Next**.
    
    The custom field is hidden from all profiles if you don’t add it to field-level security.
8. Select the Dynamic Forms-enabled Lightning record pages that should include the field, then click **Next**.
    
    If you don’t have any Dynamic Forms-enabled Lightning record pages for the object, this step doesn’t appear.
9. Select the page layouts that should include the field.
10. Save your changes.
11. In the Field & Relationships tab, search for the custom rich text field.
    
    For example, RichTextTest.
12. Make a note of the Field Name (API name) to use it later in your Data Mapper Extract.
    
    For example, RichTextTest\_\_c.