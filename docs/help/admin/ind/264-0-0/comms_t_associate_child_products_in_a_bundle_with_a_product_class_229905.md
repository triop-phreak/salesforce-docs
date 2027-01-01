---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4129b91a656f7bc58d503dd8103edb640ce4cd4f84357735c70f44c3604da595
title: Associate Child Products in a Bundle with a Product Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_associate_child_products_in_a_bundle_with_a_product_class_229905.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_associate_child_products_in_a_bundle_with_a_product_class_229905.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76523f60eee33999beb24955f3db682cfd78046cb13fd1700cd2bd0f64ff8ec7
description: After you've built the product class, you can link it to each tiered product.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Associate Child Products in a Bundle with a Product Class

After you've built the product class, you can link it to each tiered product.

Before You Begin

- [Create a Product Class](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_product_class_229962.htm&release=264.0.0&type=5 "Create a product class and use the class to define the decomposition. This saves you time over having to create the same decomposition relationships and their mappings for each individual product.")

Note that a product bundle is not important with respect to configuration in getting product class decomposition relationships to work. The tiered storage products do not have to be part of a bundle. They could be individual products.

To associate child products in a bundle with a product class, follow these steps:

1. In the tab navigation bar, click Products, and then All Products in the List Views drop-down.
2. Click the commercial product. In this example, we'll use the Cloud Storage – 100GB commercial product, as shown in [Create a Product Class](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_product_class_229962.htm&release=264.0.0&type=5 "Create a product class and use the class to define the decomposition. This saves you time over having to create the same decomposition relationships and their mappings for each individual product.").
3. Click Edit from the drop-down in the upper right.
    
    ![Highlighting the Edit item in the New Case menu on a commercial product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_prod_edit_dropdown.png)
    
    Notice the Parent Class field is currently null.
4. In the **Parent Class** field, select Cloud Storage Class.
5. Click Save.
6. Repeat the same process, setting the **Parent Class** to Cloud Storage Class for Cloud Storage – 1TB and 10TB products. Remember to save changes for both products.

The relationship between the commercial products and the parent class is now established.

[Create a Decomposition Relationship](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_decomposition_relationship_229808.htm&release=264.0.0&type=5 "Create a single decomposition relationship between the source product class and the destination technical product.")