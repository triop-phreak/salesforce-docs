---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35d04e241cfa11342d8721bcd6214a0af12f9840efc8206d51505eec9055a475
title: Create Offers Faster by Cloning an Existing Offer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentexchange_gtm_clone_offer.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentexchange_gtm_clone_offer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52f092ebbdb14cac57f2ece7f2a04884d497d64c9e809beafe69703c663df2d6
description: Clone an Offer in the AgentExchange Go-To-Market (GTM) app to get a draft that copies the original offer's type, products, quantities, pricing, billing frequency, contract length, and terms. Update only what changed. Previously, you built every offer from scratch.
products:
  - Cross Cloud
release: "264"
---
# Create Offers Faster by Cloning an Existing Offer

Clone an Offer in the AgentExchange Go-To-Market (GTM) app to get a draft that copies the original offer's type, products, quantities, pricing, billing frequency, contract length, and terms. Update only what changed. Previously, you built every offer from scratch.

**Where:** This change is available in the AgentExchange GTM app.

**Who:** This change applies to Partners using the AgentExchange GTM app.

**Why:** Because you reuse the original pricing and terms, you avoid errors.

Clone an offer to:

- Revise an offer when the terms change, the offer expires, or the customer rejects it.
- Send an add-on or repeat-purchase offer to a customer who has an active contract.

**How:** In the GTM app, go to **Offers**, select a Partner Offer, and click **Clone**. In the Clone Partner Offer window that opens, review the details copied from the original offer, update what changed, and click **Save**.

![Partner Offer record page with the Clone option highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/development/rn_agentexchange_gtm_clone_offer.png)

Salesforce creates a draft offer and leaves the original offer unchanged. Review the products, quantities, and pricing on the draft, and send it to your customer as you do with any other offer.

#### See Also

- [_ISVforce Guide_: Clone an Offer](https://developer.salesforce.com/docs/platform/isvforce/guide/partner-marketplace-get-started.html#clone-an-offer)