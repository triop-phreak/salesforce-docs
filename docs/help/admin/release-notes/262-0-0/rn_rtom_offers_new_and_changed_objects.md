---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98631bd72cf03579cf10c248028ecd8a8e3a07b39baef79ee7ccfbec812ed198
title: New and Changed Objects in Offer Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_rtom_offers_new_and_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_rtom_offers_new_and_changed_objects.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8caa656e619b567d6cfc55298051c1715c64641e7e0947fa952c9b002e19da0b
description: Associate coupons with the relevant customers and orders by using the new fields in Offer Management objects.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Objects in Offer Management

Associate coupons with the relevant customers and orders by using the new fields in Offer Management objects.

Associate offers with the customer who used them

Use the new Offer field on the existing PromotionPartyUsageDetails object.

Tie orders with the offers that generated the sale

Use the new Offer field on the existing Transaction Journal object.

Create offer treatment for different output types

Use the new OutputFormat on the existing OfferTreatment object.

Review the output of offer treatments

Use the new TreatmentOutput on the existing OfferTreatment object.

Group marketing offers that share a set of characteristics or a business purpose

Use the new OfferGroup object.

Create a junction between an offer and an offer group

Use the new OfferGroupAssignedOffer object.

Define the intent, tone, status, engagement channel, and unique code for an offer treatment

Use the new Intent, Tone, Status, EngagementChannelType, and OfferTreatmentCode fields on the existing OfferTreatment object.