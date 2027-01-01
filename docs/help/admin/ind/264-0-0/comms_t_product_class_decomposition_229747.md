---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04088e57b0ddc787852fb923aa3142cd9a7bfdda8ac94e41e93b3675e61367e5
title: Product Class Decomposition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_product_class_decomposition_229747.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_product_class_decomposition_229747.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e416129001f72b636b37c7443d02a33d04f988deab14b35c4acb5970811b71f6
description: The product catalog can define multiple products of the same type. Typically, these products require the same fulfillment in Order Management, which means that they decompose the same way.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Product Class Decomposition

The product catalog can define multiple products of the same type. Typically, these products require the same fulfillment in Order Management, which means that they decompose the same way.

Rather than creating the same decomposition relationships and their mappings for each individual product, you can define a product class and use the class to define the decomposition. When you associate this product class with the commercial products and create just one decomposition relationship, Order Management knows to use the decomposition relationship defined in the class so all the similar products decompose to the same technical product.

Product class is Vlocity enhancement to Salesforce for the purposes of Order Management. From a Salesforce perspective, a product class is any product that has the record type set to Class. Hence, “product class” is an abbreviated reference to such products. A product class is not a commercial product or part of the commercial catalog. A product class is also not a technical product or specification. A Product Class is a mechanism used by Vlocity to categorize certain products to simplify the order decomposition process. You can use a product class to differentiate between an abstract product and real products.

For example, you can use a product class to identify similar types of products, such as cloud storage products, that have the same behavior in order decomposition.  You may also have similar mobile phones that share the same fulfillment process. Another example is a quad play home internet package that includes similar routers, requiring a technician to install the routers at a customer site.

The following example shows you how to create a new product class, in this case, Cloud Storage, associate similar products to the Cloud Storage class, and create just one decomposition relationship so all the similar Cloud Storage products decompose to the same technical product.

**Product Class Decomposition**

![A diagram showing decomposition as described in the text.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_productclass_decomp.png)

In the above diagram:

- Each child product in the Smart Cloud Storage bundle represents a different commercial product, describing a set storage limit.
- The Cloud Storage products inherit the Storage Limit attribute, along with its associated picklist, from the Cloud Storage Product Spec object type.
- The Cloud Storage Class product class is the key to setting up a single decomposition relationship for similar products. The Cloud Storage Class product class is the source product in the decomposition relationship.
- Technical Cloud Storage is the destination product in the decomposition relationship. Regardless of the child product in the bundle selected for an order based on the storage limit, this one decomposition relationship is all that is needed to decompose the order to fulfillment requests.

**Example**

In the following example, every premium channel needs provisioning. The responsible person would do the following things:

1. Create a product with record-type as Class and name it "TV Channel Class". See [Create a Product Class](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_product_class_229962.htm&release=264.0.0&type=5 "Create a product class and use the class to define the decomposition. This saves you time over having to create the same decomposition relationships and their mappings for each individual product.").
2. Ensure the product has the same attribute definition as the products it represents. Use ObjectType modelling for this. See [Associate Child Products in a Bundle with a Product Class](https://help.salesforce.com/s/articleView?id=ind.comms_t_associate_child_products_in_a_bundle_with_a_product_class_229905.htm&release=264.0.0&type=5 "After you've built the product class, you can link it to each tiered product.").
3. Create a technical product for RFS TV Channel Activation.
4. Define the decomposition relationship between the TV Channel Class and the RFS TV Channel Activation and configure the attribute mapping. See [Create a Decomposition Relationship](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_decomposition_relationship_229808.htm&release=264.0.0&type=5 "Create a single decomposition relationship between the source product class and the destination technical product.").
5. Set the Parent Class field in all the premium channels to TV Channel Class.
    
    ![A chart showing the decomposition relationships after mapping the attributes as described.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_class_deomp_a.png)
6. Apply the same treatment to the STB service.

- **[Create a Decomposition Relationship](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_decomposition_relationship_229808.htm&release=264.0.0&type=5)**  
    Create a single decomposition relationship between the source product class and the destination technical product.
- **[Associate Child Products in a Bundle with a Product Class](https://help.salesforce.com/s/articleView?id=ind.comms_t_associate_child_products_in_a_bundle_with_a_product_class_229905.htm&release=264.0.0&type=5)**  
    After you've built the product class, you can link it to each tiered product.
- **[Create a Product Class](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_product_class_229962.htm&release=264.0.0&type=5)**  
    Create a product class and use the class to define the decomposition. This saves you time over having to create the same decomposition relationships and their mappings for each individual product.
- **[Test a Product Class Decomposition Relationship](https://help.salesforce.com/s/articleView?id=ind.comms_t_test_a_product_class_decomposition_relationship_230045.htm&release=264.0.0&type=5)**  
    To test if a decomposition relationship works, place an order for a bundle, select any one of the product tiers based on the attribute, and decompose the order to the same technical product.