---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2761988a9f165cfc39480f105be29a013525d7da714448400ea8b459fd4e2e8f
title: Complete International Addresses Faster by Skipping Unnecessary State Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_pos_ignore_state_countries.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_ignore_state_countries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73b6cb91e70eb29c512fe9c88088174e2602c057921ac25f51d7c29a9cbc7931
description: Point of Sale now skips the state field for countries that don't require one. Previously, every address needed a state regardless of country, which slowed down checkout and risked incorrect data. Now, the address form adjusts automatically based on the country the store associate selects, so the associate can complete a shipping or billing address faster.
products:
  - Cross Cloud
release: "264"
---
# Complete International Addresses Faster by Skipping Unnecessary State Fields

Point of Sale now skips the state field for countries that don't require one. Previously, every address needed a state regardless of country, which slowed down checkout and risked incorrect data. Now, the address form adjusts automatically based on the country the store associate selects, so the associate can complete a shipping or billing address faster.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Store Management | Store Settings | OMS | Advanced**. In the **Ignore State for Addresses of Configured Countries** field, specify the 2-character country ISO codes (comma-separated) for the countries that don't require state fields on POS address forms.

![Ignore State for Addresses of Configured Countries field in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/rn_comm_pos_ignore_state_countries.png)

#### See Also

- [_Salesforce Help:_ Validating Customer Profile Address on Cart (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_clienteling_validate_profile_addresses.htm&language=en_US)