---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11f7dedca5696e1f7573c343842cdaed6bd5d05eb82dda4b442c1dbfbf00a1bf
title: Show Order Status in Order Details for Localized Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comm_shipment_tracker_translation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_shipment_tracker_translation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f4e952b2cc1d0d24b09c35f76705148ba24a77d04d4469d8f1865ff68f847c8
description: Buyers who view your store in languages other than English can now track the current status of their order in the Shipment Tracker on the Order Details page. Previously, when data translation was enabled and Order Summary Status picklist values were translated, the Shipment Tracker didn't display the order status.
products:
  - Cross Cloud
release: "264"
---
# Show Order Status in Order Details for Localized Stores

Buyers who view your store in languages other than English can now track the current status of their order in the Shipment Tracker on the Order Details page. Previously, when data translation was enabled and Order Summary Status picklist values were translated, the Shipment Tracker didn't display the order status.

**Where:** This change applies to B2B Commerce in Enterprise, Unlimited, and Developer editions.

**How:** To apply this change, republish your store in Experience Builder. Test the change in a sandbox before you publish your production store.

![Order Details page in a localized store showing the Shipment Tracker with the order status labels](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/rn_264_localized_order_details.png)