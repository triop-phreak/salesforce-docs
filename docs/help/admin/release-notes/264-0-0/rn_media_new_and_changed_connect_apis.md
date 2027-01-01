---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d7925652d2a28fe1899a5cb8da0d47b6fd377498311df23248eefc93e044f09
title: New and Changed Connect APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_media_new_and_changed_connect_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_media_new_and_changed_connect_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 530d971795d0b744c925a01423e255c4e0ae27b2f55f18085247f329d9c2593e
description: Use the new and changed resources available with Agentforce Media to address your business requirements.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Connect APIs

Use the new and changed resources available with Agentforce Media to address your business requirements.

Ad Space Location API

Make a POST request to the /connect/media/asm/action/media-plan/ad-space-locations resource.

New request body: Ad Space Location Input

New response body: Ad Space Location Representation

Ad Space Location Detail API

Make a POST request to the /connect/media/asm/action/media-plan/ad-space-location-details resource.

New request body: Ad Space Location Details Input

New response body: Ad Space Location Details Representation

Media Gate Values API

Make a GET request to the /connect/media/gates resource.

New request body: Media Gates Input

New response body: Media Gates Response

Reorder Line Items API

Make a POST request to the /connect/media/asm/lineitem/reorder resource.

New request body: Reorder Line Item Input

New response body: Reorder Line Item Response

Get Product Relationship Rule Details API

Make a GET request to the new `/connect/comms-sales/product-relationship-rule/{productRelationshipRuleId}` resource.

New request body: `Product Relationship Rule Id`

New response body: `Product Relationship Rule`

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note For listing or searching product relationship rules that match a single scope filter, use the `/connect/comms-sales/product-relationship-rule` resource. One of these parameters are required in the API request.

- `mainProductId`
- `mainProductClassificationId`
- `relatedProductId`
- `relatedProductClassificationId`

Manage Product Relationship Rules API

Make a CRUD request to the new `/connect/comms-sales/product-relationship-rule/actions/manage` resource.

New request body: `Product Relationship Manage Payload Input`

New response body: `Manage Product Relationships`

Get Linear Relationship Candidates API

Make a GET request to the new `/connect/comms-sales/linear-relationships/{lineItemId}/candidates` resource.

New request body: `Linear Relationship Candidates Input`

New response body: `Linear Relationship Candidates Rule`

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note For bulk details, use the `/connect/comms-sales/linear-relationships/candidates` resource.

Manage Links API

Make a POST request to the new `/connect/comms-sales/linear-relationships/actions/manage-link` resource.

New request body: `Manage Links Input`

New response body: `Manage Links`

Get Redeemed Coupons API

Make a GET request to the new `/connect/promotions/redeemed-coupons` resource.

New request parameter: `transactionId` (required)

New response body: `Redeemed Coupons List Representation`