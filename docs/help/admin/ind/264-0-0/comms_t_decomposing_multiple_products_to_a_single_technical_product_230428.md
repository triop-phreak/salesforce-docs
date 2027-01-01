---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a478b91992489ce5d75267cc7f0a137eae6349ec7e10d0d7e85bbaa16b259f3
title: Decomposing Multiple Products to a Single Technical Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_decomposing_multiple_products_to_a_single_technical_product_230428.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_decomposing_multiple_products_to_a_single_technical_product_230428.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 293530b88f7bf2601b7c102c593f5a24f334ae4529b8971a3738944c7fa4d84d
description: Industries Order Management enables you to reuse the results of a particular decomposition, rather than re-instantiate the decomposition.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Decomposing Multiple Products to a Single Technical Product

Industries Order Management enables you to reuse the results of a particular decomposition, rather than re-instantiate the decomposition.

Multiple products that are on the same order can be decomposed to a single shared technical product to fulfill these products. For example, you may have Internet service and a Voice service that are provisioned similarly by sending requests to the same downstream systems. Even though there are two services, you can send one request to each system.

To do so, you can create a decomposition relationship where Internet CFS and Voice CFS decompose into a single RFS that is specific to a downstream system with a single fulfillment request for both products.

Attributes from both Internet CFS and Voice CFS combine into the single destination RFS.

If products in the order have an attribute with the same name, only one value of the last edited or added attribute passes to the FR.

**M:1 Decomposition Modeling Example**

![A chart showing decomposition relationships between consumer products and technical products/](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/multiple_cfss_decomp_rfs.png)

To generate a single fulfillment request, when configuring the shared RFS from the Products tab, you must set the value for the **Scope** field for your technical product to **Account**. (For information about the different technical product scopes, see [Setting the Product Scope](https://help.salesforce.com/s/articleView?id=ind.comms_t_setting_the_product_scope_230459.htm&release=264.0.0&type=5 "Order Management generates a number of Fulfillment Request Lines (FRL) for downstream order items as a result of the decomposition process. Sometimes there is a need to merge several instances of the same technical product into the same FRL on the downstream order item.").)

If the **Scope** field does not appear in your environment, edit the page layout to add the field.

![Product details, with the scope and product name highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom_scope_rfs_level.png)

This example shows that two products on the same order are decomposed to a single fulfillment request:

![A view of source orders and their decomposed fulfillment requests.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/decom_single_fr.png)

If you have set the value of the Scope field for your product to **Order Item**, then you would see in Decomposed Fulfillment Requests two Internet/Voice RFSs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

When designing a M:1 decomposition, you cannot create a multi-level M:1 decomposition. You cannot specify a commercial product from the first level and a technical product from the second level and aggregate those in a technical product in the third level. Instead, you can aggregate commercial products from the first level into technical products, either on the second or third levels.

- **[Setting the Product Scope](https://help.salesforce.com/s/articleView?id=ind.comms_t_setting_the_product_scope_230459.htm&release=264.0.0&type=5)**  
    Order Management generates a number of Fulfillment Request Lines (FRL) for downstream order items as a result of the decomposition process. Sometimes there is a need to merge several instances of the same technical product into the same FRL on the downstream order item.
- **[Account Scope](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_account_scope.htm&release=264.0.0&type=5)**  
    Setting the Scope for a technical product to Account creates a single instance of the technical product Fulfillment Request Line. Only one inventory item for the technical product exists for the given account. If there is another order requesting the same bundle, then the decomposition process generates a FRL based on the existing inventory item.
- **[Order Item Scope](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_order_item_scope.htm&release=264.0.0&type=5)**  
    If Scope for the Technical product is set to Order Item, then the corresponding instances are merged within the following structure and the decomposition source takes a direct parent order item.
- **[Relies On Scope](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_relies_on_scope.htm&release=264.0.0&type=5)**  
    Setting the scope to Relies On results in a single technical product for all commercial items that rely on each other.
- **[Configure Relies On Scope](https://help.salesforce.com/s/articleView?id=ind.configure_relies_on_scope.htm&release=264.0.0&type=5)**  
    Assign the Relies On scope to a technical product, then in an order, create an Order Product Relationship between the commercial products that decompose to that technical product.
- **[Downstream Order Item Scope](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_downstream_order_item_scope.htm&release=264.0.0&type=5)**  
    Setting the Scope for a technical product to Downstream Order Item results in no merge of a technical product.
- **[Top Order Item Scope](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_top_order_item_scope.htm&release=264.0.0&type=5)**  
    Setting the Scope to Top Order Item generates a single instance of the item for the specified Top (Root) Order Item. Supported in Order Management Standard only.
- **[Order Scope](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_order_scope.htm&release=264.0.0&type=5)**  
    Setting the technical product scope to Order creates a single instance of the technical product (Fulfillment Request Line) per order. But, unlike the Account scope, for every subsequent order that requests the same bundle, one inventory item fulfillment request per technical product is created.