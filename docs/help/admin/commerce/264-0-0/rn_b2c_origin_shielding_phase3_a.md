---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e74a91342ecacdab5c8ae76722160c6fd5c5d3659224204b0d843c62c816ed0
title: Origin Shielding Phase 3
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_origin_shielding_phase3_a.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_origin_shielding_phase3_a.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44d3d5b4121f557e2d8b37b0a0138438f9d5898e1812771324293e182cd17710
description: To protect from bots and other malicious attacks on your environment, demandware.net lockdown (Origin Shielding Phase 3) blocks all traffic that doesn’t originate from the Commerce Cloud eCDN from accessing Commerce Cloud. All calls accessing PROD and DEV instances that aren’t internal to the Commerce Cloud ecosystem are rejected.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Origin Shielding Phase 3

To protect from bots and other malicious attacks on your environment, demandware.net lockdown (Origin Shielding Phase 3) blocks all traffic that doesn’t originate from the Commerce Cloud eCDN from accessing Commerce Cloud. All calls accessing PROD and DEV instances that aren’t internal to the Commerce Cloud ecosystem are rejected.

When: Phase 3 started August 15, 2022 and is scheduled to finish October 15, 2022.

Why: Demandware.net lockdown (Origin Shielding Phase II) protects you from bots and other malicious attacks on their environment. Improves the availability of Business Manager by ensuring all traffic is sent via the eCDN frontdoor.

How: To eliminate the impact of this change, ensure your implementation is modified as outline. See, [Origin Shielding Phase3.](https://help.salesforce.com/s/articleView?id=000364472&type=1&language=en_US)