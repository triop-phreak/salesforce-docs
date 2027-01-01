---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 735a8c9dd6a2461b6a96f59f0afeb0f20db9e73a801fe6bad17412c59b03e714
title: Configure Product Classification Attributes to Be Extended Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_extend_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_extend_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8faac668a7b6fed68c51a21d61ed443c0f7c2e130a49e0e8a3baea3f45437291
description: To make an extended attribute available across products in the same classification, update the product classification. For example, you can add the member first name and last name as extended attributes for all the products inheriting the product classification “Driver.”
products:
  - Insurance
release: "264"
---
# Configure Product Classification Attributes to Be Extended Attributes

To make an extended attribute available across products in the same classification, update the product classification. For example, you can add the member first name and last name as extended attributes for all the products inheriting the product classification “Driver.”

1. In **Product Catalog Management**, select the product classification where you want to create the extended attribute.
2. Navigate to the **Attributes** tab.
3. To configure an assigned attribute, click its arrow and then click **Edit**. Make sure you choose an attribute with the same data type as the reference field you plan to use.
4. Select the reference object that will provide the value for the attribute. For example, select the Contact object to get the First Name.
    
    The list of available fields appears in the Reference Field on the selected object.
5. Select the field that provides the attribute value.
6. Mark the field as read-only. Because the value will be fetched from the reference object and field, you can’t update it.
7. Save your work.