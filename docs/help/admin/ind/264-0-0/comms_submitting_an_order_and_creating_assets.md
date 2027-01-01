---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e673fc2c4583f8a6a63ea03716a363c1dd153b471f46751652714ee297efe88
title: Submitting an Order and Creating Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_submitting_an_order_and_creating_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_submitting_an_order_and_creating_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2045a679e9afec310ef091852e6234d27285e1cbb4f0423fe49ab73878a5269b
description: Submitting an order calls the asset-based ordering interface implementation, which creates assets from the order.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Submitting an Order and Creating Assets

Submitting an order calls the asset-based ordering interface implementation, which creates assets from the order.

You begin the ordering process by creating an opportunity or a quote. The opportunity becomes a quote, and the quote becomes an order. Each line item in an object has an ID. When the order is converted to an asset, the provisioning status becomes active and the asset reference ID is set, based on the Order Line Item object ID. See [Asset Reference IDs](https://help.salesforce.com/s/articleView?id=ind.comms_asset_reference_ids.htm&release=264.0.0&type=5 "CME uses the asset reference ID and the provisioning status to track the asset across objects in the asset-based ordering (ABO) life cycle.").

After the first order and first asset have been created, you can change the asset to a quote or an order. As the process continues, the provisioning status changes. When that order becomes a subsequent asset, what happens to the asset depends on the ABOAssetInterfaceABOAssetInterface implementation. See [Select the Asset-Based Ordering Implementation](https://help.salesforce.com/s/articleView?id=ind.comms_selecting_the_asset_based_ordering_implementation.htm&release=264.0.0&type=5 "Asset-based ordering uses Vlocity interfaces and implementations.").

When using asset-based ordering, the following fields must be populated on an OrderItem:

- Name
- AccountId
- Price
- Product2Id
- Quantity
- vlocity\_cmt\_LineNumber\_c
- vlocity\_cmt\_OneTimeTotal\_c
- vlocity\_cmt\_RecurringTotal\_c
- vlocity\_cmt\_ProvisioningStatus\_c
- vlocity\_cmt\_PricebookEntryId\_c
- vlocity\_cmt\_ServiceAccountId\_c
- vlocity\_cmt\_BillingAccountId\_c

To submit an order and create assets using [Industries Cart](https://help.salesforce.com/s/articleView?id=ind.comms_create_an_order_using_vlocity_cart.htm&release=264.0.0&type=5 "You can create an order from the Industries Cart instead of the Account page."), make any necessary changes and click **Create Assets**.