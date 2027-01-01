---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e9d3558b29cacd85b6866bb47e0d023b6199598e6cd3bf52ee2b7eb112664fc
title: Cancel an Asset in a Relies On Relationship
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cancel_an_asset_in_a_relies_on_relationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cancel_an_asset_in_a_relies_on_relationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cb31b6adf442886bbec76d0fd1baa70329c56f596cba0702cb53e696d9b5314
description: Cancel an asset that's part of a Relies On relationship when no other product mandatorily relies on it.
products:
  - Media Cloud
release: "264"
---
# Cancel an Asset in a Relies On Relationship

Cancel an asset that's part of a Relies On relationship when no other product mandatorily relies on it.

You can't cancel an asset that another product mandatorily relies on, because doing so would leave active assets with a broken required dependency.

1. Before you cancel, review dependent assets in the Manage Asset Viewer on the account page.
2. Open the asset, and then select **Cancel**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note If canceling the asset would leave a mandatory dependency unmet, Salesforce blocks the cancellation and shows a validation message. Resolve the dependency first, for example, cancel or relink the dependent source product, and then cancel again.