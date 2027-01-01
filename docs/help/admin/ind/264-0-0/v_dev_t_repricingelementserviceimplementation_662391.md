---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 130ed191039dce542b9b8031dc27a7947e5295a15d76e85ab7ab6f5176c1937e
title: RepricingElementServiceImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_repricingelementserviceimplementation_662391.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_repricingelementserviceimplementation_662391.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a85c2ade349f0e9e6e1ea28434b050a90d4fd4454af1a0e4bd9f47371d3aad1
description: Reprice line items based on the Price list entry that is attached to the product or promotion.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# RepricingElementServiceImplementation

Reprice line items based on the Price list entry that is attached to the product or promotion.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The out-of-the-box RepricingElementServiceImplementation bypasses the full pricing plan, such as Attribute-Based Pricing and other custom pricing plan steps. However, while it executes the default pricing logic, ApplyContextDiscounts, ApplyOfferAdjustments, and ApplyPromotionAdjustments work only if they’re activated in the pricing plan definition.

Support Attribute-Based Pricing or custom pricing steps with a custom Repricing interface implementation.

**Interface**

VlocityOpenInterface

**Related Implementations**

None