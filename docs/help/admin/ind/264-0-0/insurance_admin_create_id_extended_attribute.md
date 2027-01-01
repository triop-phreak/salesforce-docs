---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfe09dff6b27a6d21c199952650eef812262eca345bb70f80bc98c4b43cbcd61
title: Create the ID Extended Attribute
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_create_id_extended_attribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_create_id_extended_attribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 546b7e0002fb8491b79c71a0dbc1a7af02765fc8f473526c29102733c0eeadb3
description: Whenever you configure an extended attribute from a field on a reference object, create an extended attribute for that object’s ID field on the same product or product classification.
products:
  - Insurance
release: "264"
---
# Create the ID Extended Attribute

Whenever you configure an extended attribute from a field on a reference object, create an extended attribute for that object’s ID field on the same product or product classification.

The ID extended attribute is the only extended attribute that is not read-only.

For example, if you use Contact and Account objects to get the State and Age fields for the Driver product classification, you need extended attributes in the same product classification referring to the ID fields of those objects.

This extended attribute is used to render the Standard Lookup field in the configurator user-interface, containing all the available records available for selection from the reference object.

1. Create an attribute definition of data type text. For the code, use the API name of the reference object.
2. Associate the attribute to the product classification.
3. Configure the attribute in the assigned attribute for product classification to update the reference object and reference field name, selecting the ID of the reference object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Ensure that you don't mark the field as read only, as it's used for multiple records that populate the standard lookup field during quote configuration.

#### See Also

- [Dynamic Attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dynamic_attributes.htm&language=en_US)
- [Create Product Attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_attributes.htm&type=5&language=en_US)