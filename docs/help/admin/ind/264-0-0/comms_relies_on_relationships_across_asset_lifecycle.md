---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9314ac45a61ed7a742c1d4ee3449d6a934a1a830c96f76846149d8d9ce43c7ed
title: Relies On Relationships Across the Asset Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_relies_on_relationships_across_asset_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_relies_on_relationships_across_asset_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 554ea7563f756f0dcc9308739b8873cb4d3b98824f978f09b527681ab04cc1bc
description: After an order activates, the Relies On relationships become relationships between the new assets and are respected through amend, renew, and cancel.
products:
  - Media Cloud
release: "264"
---
# Relies On Relationships Across the Asset Lifecycle

After an order activates, the Relies On relationships become relationships between the new assets and are respected through amend, renew, and cancel.

These are the Relies On statuses across the asset lifecycle.

- Amend and renew: Linked relationships carry over unchanged.
- Cancel: If canceling a product leaves a mandatory dependency unmet, Salesforce blocks the cancellation with a validation message. Review dependent assets in the asset viewer first.
- Order activation: Salesforce creates the assets and rechecks the dependencies. If a cardinality rule isn't satisfied, Salesforce blocks activation with a validation error.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note For an Amend, Renew, or Cancel action, you can unlink products that are on the same quote or order.