---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b28348ca4e38176fc3b0cf6e5c7abbc612631676b35466086e43aa85615e4ff
title: Account Scope
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_account_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_account_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b2513dd4081427593023fd37be30e4ea3c6c25b79bb3b5458275a72b46c16d6
description: Setting the Scope for a technical product to Account creates a single instance of the technical product Fulfillment Request Line. Only one inventory item for the technical product exists for the given account. If there is another order requesting the same bundle, then the decomposition process generates a FRL based on the existing inventory item.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Account Scope

Setting the Scope for a technical product to Account creates a single instance of the technical product Fulfillment Request Line. Only one inventory item for the technical product exists for the given account. If there is another order requesting the same bundle, then the decomposition process generates a FRL based on the existing inventory item.

![A chart showing several products across two orders all decomposing to a single technical product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_product_scope_images/om_account_scope.png)

In the case of an M:1 decomposition where there is a parent-child relationship and where the root product has account scope and child products of the bundle have Order Item scope, the entire bundle behaves like account scope.

For example, there is a single piece of equipment that supports multiple services for the same customer, regardless of the number of orders. Order 1 implements TV service, Broadband and VOIP line. Order 2 comes later, adding another VOIP line, but the existing modem supports all services, so there is no need to ship another modem.