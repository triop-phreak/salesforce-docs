---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a658551009aac7aaa5c750152cb0e43d3901b668da87a2e949758ee2f242aee4
title: Create Custom Hyperlink Fields in your Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_custom_hyperlink_fields_in_your_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_custom_hyperlink_fields_in_your_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42f4693fd34a3607d3616e750520782a3adcf663a60858cd4da49fbf3ae46cfc
description: You can create a custom text field in any object (standard or custom). You must map the text field in your object using Omnistudio Data Mappers to render the hyperlinks in the generated document.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create Custom Hyperlink Fields in your Object

You can create a custom text field in any object (standard or custom). You must map the text field in your object using Omnistudio Data Mappers to render the hyperlinks in the generated document.

1. Go to Setup, then click Object Manager.
2. In the Quick Find box, search for the object in which you want to add a custom text field.
3. Click <objectname> and then **Field & Relationships**.
4. Click **New**.
5. Select **Text** for the Data Type. Click **Next**.
6. Enter the Field Label, Length, and Field Name details, and then click **Next**.
    
    For example, the Account URL is the field label.
7. In the Field-Level Security for Profile, select the **Visible** checkbox for the profiles that must see the custom field. Click **Next**.
    
    The custom field is hidden from all profiles if you don’t add it to field-level security.
8. Click **Save**.
9. In the Field & Relationships tab, search for the custom field, such as Account URL.
10. Make a note of the Field Name (API name) to use it later in your Data Mapper Extract.
    
    For example, ins\_238\_\_Account\_URL\_\_c. Here **ins\_238\_\_** is the namespace.

**See Also**

[Create Custom Fields](https://help.salesforce.com/s/articleview?id=platform.adding_fields.htm&type=5)