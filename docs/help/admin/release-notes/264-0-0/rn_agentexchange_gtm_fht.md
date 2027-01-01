---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a899b62dd61a26a25e8c3b6219111b4f1a5eff25e7e9b2de0bb56420b21b5ee0
title: Track Changes to Offers and Orders with Field History Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentexchange_gtm_fht.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentexchange_gtm_fht.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a12a151490c50378fcc13a06b6127b788fd8624d5828ab4ef549f8401e0be2e1
description: Turn on field history tracking for objects such as Offers, Orders, and Offer items. Select the fields to track, and Salesforce records each change along with the date, time, and user who made it. Previously, you couldn't select these objects for field history tracking.
products:
  - Cross Cloud
release: "264"
---
# Track Changes to Offers and Orders with Field History Tracking

Turn on field history tracking for objects such as Offers, Orders, and Offer items. Select the fields to track, and Salesforce records each change along with the date, time, and user who made it. Previously, you couldn't select these objects for field history tracking.

**Where:** This change is available in the AgentExchange GTM app.

**Who:** This change applies to AgentExchange GTM Partner users who have the Customize Application permission.

**Why:** Field history tracking creates an audit trail for your Partner Offers and Orders. When a Product, quantity, or price changes, you can see who made the change, the previous value, and when it happened.

**How:** From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**. Select a GTM app object, such as Partner Offer or Partner Order. Select **Fields & Relationships** and click **Set History Tracking** (1). Then, select the fields to track (2) and save your changes. Salesforce tracks only the fields that you select. You can track up to 20 fields per object by default.

![Steps to set up field history tracking for a Partner Offer in Object Manager](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/development/rn_agentexchange_object_manager.png)

After you save your changes, tracked field changes appear in the Related tab of the Partner Offer record page in the GTM app.

![Partner Offer History related list showing tracked field changes with the date, user, original value, and new value.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/development/rn_agentexchange_gtm_partner_offer_history.png)

#### See Also

- [_ISVforce Guide_: Track Changes with Field History Tracking](https://developer.salesforce.com/docs/platform/isvforce/guide/partner-marketplace-get-started.html#track-changes-with-field-history-tracking)