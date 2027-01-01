---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 495cc7df357ce141bfedf60fb0acc73c4323c27a4e37d35bef4571f005165614
title: Asset Reference IDs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_asset_reference_ids.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_asset_reference_ids.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18b52e6d3cda6564e32f832391622c1762b926df9a642121ef3ef49648be046f
description: CME uses the asset reference ID and the provisioning status to track the asset across objects in the asset-based ordering (ABO) life cycle.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Asset Reference IDs

CME uses the asset reference ID and the provisioning status to track the asset across objects in the asset-based ordering (ABO) life cycle.

Each line item in an order has an asset reference ID. If the assets are created or mastered in Salesforce, CME populates the asset reference ID with a Global Unique Identifier (GUID). If the assets are created or mastered in an external system, CME populates the asset reference ID with the external reference ID.

The typical order flow includes a quote. The quote line item has an ID, such as `Q001`. When the quote becomes an order, the order line item has an ID, such as `O001`. When the order becomes an asset, the asset reference ID is based on the order line item ID (`O001`).

When the asset is used to create a quote, the quote line item ID changes, such as `Q002`. The asset reference ID remains the same: `O001`. When that quote becomes an order, the order line item ID changes, such as `O002`. The asset reference ID remains the same: `O001`. When you use the RetireABOAssetImplementationRetireABOAssetImplementation, a new asset is created. When you use the DefaultABOAssetImplementationDefaultABOAssetImplementation, the old asset is updated. Either way, the asset reference ID remains the same, `O001`.