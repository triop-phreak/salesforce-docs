---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2418af7761d31cf19179b850953b365094753c58913ea43d26d0763655784819
title: Order Item Scope
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_order_item_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_order_item_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b5cdfa065690ba130db60d14780f5047f6b54fd0967619316a085eaa2c0d81c
description: If Scope for the Technical product is set to Order Item, then the corresponding instances are merged within the following structure and the decomposition source takes a direct parent order item.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Item Scope

If Scope for the Technical product is set to Order Item, then the corresponding instances are merged within the following structure and the decomposition source takes a direct parent order item.

Take a look at the following catalog structure.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note If you don't see the Order Item value in the Scope picklist, then you must add it to the Scope field in the Product2 object. [See Adding Picklist Values](https://help.salesforce.com/s/articleview?id=ind.comms_adding_picklist_values.htm)

![A simple chart showing a bundle with two commercial products decomposing to one technical product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_product_scope_oi_1.png)

The resulting order may consist of a mobile line bundle containing Voice, Data, Call Forwarding, Roaming, etc. From a technical product perspective, every bundle needs a SIM card. Therefore, Order Management generates one instance of SIM card for every mobile line offering.

The following example shows the product catalog structure and the resulting order with the Product Scope set to Order Item Scope. The yellow area highlights what's contained in the scope.

![Side by side charts showing the product catalog and an order, and how the order is decomposed when the scope is set to Order Item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_orderitemscope_eg2.png)

Another example of the product catalog structure and the resulting order with the Product Scope set to Order Item Scope.

![A side by side chart showing the product catalog on once side and the order on another, with the Order Item scope highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_orderitemscope_eg3.png)

If there are multiple valid decomposition rules between the source product and the destination product, only one instance of the destination product is created, but attribute mappings from the decomposition rules are merged.

Rules are considered valid when either no condition is specified on the rule, or the rule condition evaluates to true.

According to the **Order Item** scope rule, Destination is merged in the schema below, whether a condition is set to TRUE, FALSE, or there is no condition at all.

![A chart showing several products pointing to a single product destination.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_ois_decommerge2.png)

The following rules apply to this scenario, resulting in Destination being merged for each situation:

- If there is a condition between ProductSibling2 and ProductDestination and the condition resolves to TRUE, then the destination is merged because the scenario is the same as described above, with no condition.
- If there is a condition between ProductSibling2 and ProductDestination and the condition resolves to FALSE, then the destination is merged. The reason for this is to avoid a scenario where the future MACD attribute value is a condition, so it becomes True, and you need to merge destinations, which involves disconnecting one inventory item.
- If there is no condition between ProductSibling2 and ProductDestination:
    
    - Destination for Sibling1, Sibling1 Child1, and Sibling2 Child2 are merged.
    - Destination for Sibling2 and Sibling2 Child1 are merged.
    - Both destinations are merged as Sibling1 and Sibling2 share the same parent, which is Product.

In the following example, there will be one instance of CFS-BasicMobileService and one instance of CFS-HybridLink:

![A chart showing the decomposition of an offer into once instance each of one instance of CFS-BasicMobileService and CFS-HybridLink](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_mobilehybrid.png)

Consider the following decomposition relationship:

![A chart showing the decomposition relationships between a root order item, several commercial products, and their technical products.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_ompl225.png)

In the example:

- OI1 root order item generates a single instance of DS-Product (FRL1).
- OI4 and OI5 generate a single instance of DS-CH1 (FRL3).
- OI3 generates another instance of DS-CH1 (FRL2) because it's parent OI2 is different from OI4 and OI5.
- The system generates PCI relationships between FRL1-FRL2 and FRL1-FRL3 based on the logic that for each FRL, Order Management goes to the source order item and checks if it also generates an FRL that could be the parent. If not, Order Management goes up the source hierarchy to find such a parent. For example, consider FRL2:
    
    - Source Order Item OI3 is not decomposed into anything else, so go to the next OI in the hierarchy.
    - OI2 is not decomposed into anything, so go to the next OI in the hierarchy.
    - OI1 is decomposed into FRL1 and DS-Product is the potential parent of DS-CH1 according to the catalog, so FRL1 becomes a parent for FRL2.