---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca3c0422b4973503f641f79505647e5bee9413f0529a02d432e0b8097f1a213e
title: Update Child Specs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_update_child_specs_605669.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_update_child_specs_605669.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79ab472fd1b978ee8651bc270ad5b4988ef6948d33d520eb48d205721b8ad9b6
description: Over time, you can tweak your child specs. After you make changes to the attributes and attribute values in a child spec, use the Push Attribute action to push those changes out to the instances of the child spec in other products.
products:
  - Insurance
release: "264"
---
# Update Child Specs

Over time, you can tweak your child specs. After you make changes to the attributes and attribute values in a child spec, use the Push Attribute action to push those changes out to the instances of the child spec in other products.

Before You Begin

Make sure that the Push Attribute action is available on the Product page. See [Add the Push Attribute Action to the Product Page](https://help.salesforce.com/s/articleView?id=ind.insurance_add_the_push_attribute_action_to_the_product_page_605640.htm&release=264.0.0&type=5 "If you update a child spec, you can use the Push Attribute action to push your changes out to the instances of the child spec in other products.").

For example, an auto insurance carrier has a child spec called Deductible that's used by all their auto insurance products. The insurance carrier adds a new value, $250, to this coverage spec. Then they push that value out to the instances of Deductible in all their auto insurance products.

1. Go to the child spec record page.
2. Go to the **Attributes** tab.
3. Make changes. For example, add a new attribute or add, modify, or delete the values in an existing attribute.
4. Click **Save** for a new attribute or click **Update** for a modified attribute.
5. Choose the **Push Attribute** page action, then click **Continue**.
    
    The window tells you how many instances of this child spec are affected by the push.