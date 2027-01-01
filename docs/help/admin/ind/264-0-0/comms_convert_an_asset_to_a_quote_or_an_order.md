---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d509edc3ba61c744c669120cf9ac82938e86a4992a19dd050e4528d0c7d83c2
title: Convert an Asset to a Quote or an Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_convert_an_asset_to_a_quote_or_an_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_convert_an_asset_to_a_quote_or_an_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b663fdea1067cc90625a9d787eead811327057842558ed3d67242e7793ace344
description: Create quotes and orders against a set of one or more customer assets.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Convert an Asset to a Quote or an Order

Create quotes and orders against a set of one or more customer assets.

In all cases of asset-based ordering, change an existing asset by moving it to a quote or order. When the quote is complete, you can then move it to an order.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note One time charges are not carried forward from assets to order line items.

When changing an asset to a quote or order, the line item quantities are disabled. This is because it is not possible to change the line item quantities while converting an asset to a quote or an order.

1. Go to the Account record detail page.
2. Scroll down to the appropriate Asset list.
3. Select the Asset to change.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    If the Asset is part of a bundle or hierarchy, all of the Assets in that bundle or hierarchy are selected.
4. Click **Change to Quote** or **Change to Order**.