---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d351b5306e3ddaf5a06ac79fa7c0841f8ae0efa58a303177e8bf7b8bf3bde14
title: Create Assets from an Order with Linked Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_assets_from_an_order_with_linked_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_assets_from_an_order_with_linked_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a012b33260c3df704d0d81fd9ecc2bd77b3ec38ac13fcbab6468e3abca13a1c3
description: Activate an order so that its Relies On relationships become relationships between the new assets.
products:
  - Media Cloud
release: "264"
---
# Create Assets from an Order with Linked Products

Activate an order so that its Relies On relationships become relationships between the new assets.

1. Open the completed order, and then activate it.
2. Review the results.
    
    When you activate the order, Salesforce creates the assets from the line items and recreates the Relies On relationships between the new assets.
    
    - Salesforce revalidates each relationship: the required number of linked products, any mandatory products, and whether the related product is still active.
    - If a relationship breaks its limits, for example, a source product that needs at least one linked product has none, Salesforce blocks the activation and shows an error. Fix the relationship on the order, and then activate the order again.
    
    For example, an order contains Managed Wi-Fi, which requires Broadband Internet. Before activation, the broadband line is removed from the order. Salesforce detects that Managed Wi-Fi would become an asset with no required dependency and blocks activation. The operations user fixes the order by restoring or relinking the broadband service before activating it.