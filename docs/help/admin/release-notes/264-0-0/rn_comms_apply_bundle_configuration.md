---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bb82f3929e35d7f66f847c22abbbf3dcc469ebb0058d1dbe0b2afd8a9e58441
title: Apply a Bundle Configuration Across Matching Quote Line Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comms_apply_bundle_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_apply_bundle_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11ed22e940c312edaf7842d668d901f9f9afe9a440b50583f289f22d7caffe01
description: Save time by updating a bundle once and applying it across an enterprise quote. This streamlines updates for large quotes with identical products in multiple locations.
products:
  - Cross Cloud
release: "264"
---
# Apply a Bundle Configuration Across Matching Quote Line Items

Save time by updating a bundle once and applying it across an enterprise quote. This streamlines updates for large quotes with identical products in multiple locations.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Enterprise Sales Management.

**How:** From Setup, enter CPQ Configuration Setup in the Quick Find box, select `enableApplyConfigToMatchingLines`, and set its value to `true`. From the Summary tab, move a bundle into the working cart. Update its configuration, and apply it to replace matching quote line items with the same Product ID across locations.