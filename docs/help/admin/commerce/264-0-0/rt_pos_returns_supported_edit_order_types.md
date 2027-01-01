---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28d6cf885e8eeeddfbd6d66c3580062603dad0dd7a3ecbc400ae5e0eee2ae11e
title: Supported Functionalities by Edit Order Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_supported_edit_order_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_supported_edit_order_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f8978f43d8606a5ac2b0dc431b118c5ffd14662132bcc180489503db8be97ba
description: POS app supports order edits and appeasements, each with its own set of functionalities. This table outlines the supported features for each type of order edit.
products:
  - Commerce
release: "264"
---
# Supported Functionalities by Edit Order Types

POS app supports order edits and appeasements, each with its own set of functionalities. This table outlines the supported features for each type of order edit.

   
| feature | edit order | edit order + Appeasements | Appeasements |
| --- | --- | --- | --- |
| Edit in-store items | Not supported | Yes | Yes |
| Edit unshipped online items | Yes | Yes | Yes |
| Apply item-level discounts to in-store items | Not supported | Yes | Yes |
| Apply item-level discounts to unshipped online items | Yes | Yes | Yes |
| Apply price corrections on in-store items | Not supported | Not supported | Not supported |
| Apply price corrections to unshipped online items | Yes | Not supported | Not supported |
| Add items to cart | Yes | Yes | Not supported |
| Change fulfillment type for in-store items | Not supported | Not supported | Not supported |
| Change fulfillment type for unshipped online items | Yes | Yes | Yes |
| Delete in-store items | Not supported | Not supported | No supported |
| Delete unshipped online items | Yes | Yes | No supported |
| Process returns or exchanges for in-store purchases or shipped items | Yes | Yes | Yes |
| Cancel in-store items | Not supported | Not supported | Not supported |
| Cancel unshipped online items | Yes | Yes | Yes |