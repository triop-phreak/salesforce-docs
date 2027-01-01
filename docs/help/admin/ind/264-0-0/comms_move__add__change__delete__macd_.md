---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 883cbfb503eafe3ccb41bf50f468d21c82ddc47c89a84c126503bdd04da11e4a
title: Move, Add, Change, Delete (MACD)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_move__add__change__delete__macd_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_move__add__change__delete__macd_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ced7b13b28f658c23481d0ac0fb5bb998d92e48aad70b3cf049949beddf3e867
description: Changing an asset to an order or a quote initiates a guided process that moves one or more assets between service locations.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Move, Add, Change, Delete (MACD)

Changing an asset to an order or a quote initiates a guided process that moves one or more assets between service locations.

In the Communications Cloud, MACD orders and Asset-based orders refer to the same process. The acronym MACD stands for:

- Move: Relocate products or services from one location to another.
- Add: Introduce new products or services.
- Change: Modify existing products or services.
- Delete: Remove, disconnect, or discontinue existing products or services.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Starting with the Summer '23 release, you can transfer assets from a source account (moveOutAccount) to a target account (moveInAccount) within the same primary account. From the Winter '24 release, you can only move assets within the same Account Hierarchy.

The MACD process enables customers to choose their move-in and move-out dates, select their new location, and create an order to disconnect their assets from the original site, and reconnect them at the new location. To make sure the assets are properly ordered, navigate to the Vlocity CMT Administration tab, and select **CPQ Configuration Setup** under Custom Settings, and set up the following CPQ configurations:

- Set NeedRenumberCorrection to `true`.
- Set UseAssetReferenceIdForParentAndRoot to `true`.

[Asset-based ordering](https://help.salesforce.com/s/articleView?id=ind.comms_asset_based_ordering.htm&release=264.0.0&type=5 "An asset is a standard Salesforce object that represents an item of commercial value, such as a product or service sold by your company or a competitor, that an account or contact owns. Salesforce Industries extensions to the Asset object support special features such as discounts, bundle pricing, cancellation fees, and customer preferences.") ensures accurate data capture across any channel or device. You can add first-level assets by following the opportunity-to-quote-to-order-to-asset cycle.