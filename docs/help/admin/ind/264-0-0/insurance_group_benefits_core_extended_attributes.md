---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f2a835c696c6d4680d3b3e986460f926283a462aa1a6febc6a3df92cf48fd95
title: Use Extended Attributes in Group Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_extended_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_extended_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc1d927a6051c88a52e4d4ac953f0110f369b6c3559301f02aa938f4cb6e5d7a
description: Use extended attributes to pull values from other objects into products. For example, source a member’s first name, last name, age, gender, and smoker status from the Group Census Member object. This approach centralises data in obe object and reduces duplication across products.
products:
  - Insurance
release: "264"
---
# Use Extended Attributes in Group Benefits

Use extended attributes to pull values from other objects into products. For example, source a member’s first name, last name, age, gender, and smoker status from the Group Census Member object. This approach centralises data in obe object and reduces duplication across products.

- **[Add Reference Objects for Extended Attributes](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_add_reference_objects.htm&release=264.0.0&type=5)**  
    Extended attributes use census objects to supply product attribute values dynamically. To enable this, first add the relevant census objects to the reference object picklist.
- **[Configure Extended Attributes for Product Classifications or Products](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_update_configuration_in_product_classification.htm&release=264.0.0&type=5)**  
    If you want the attribute to have the same behavior across all products inheriting the product classification, update the configuration in product classification. For example, configure First Name and Last Name as extended attributes on the Member classification so that every product based on this classification automatically inherits them.
- **[Create Extended Attributes for Reference Object IDs](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_extended_attributes_for_reference_object_ids.htm&release=264.0.0&type=5)**  
    For each extended attribute that you configure, create an additional extended attribute in the same product or product classification for the Id field of every unique sObject or custom object referenced in that configuration. For example, if you use the Contact and Group Census Member objects to reference the State and Age fields in the Member product classification, create two more extended attributes in the same classification, one for Contact and one for Group Census Member, to reference their Id fields.