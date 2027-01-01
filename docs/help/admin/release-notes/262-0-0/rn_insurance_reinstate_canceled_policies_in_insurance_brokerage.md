---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d01e7e66ea890671e96ca10047f8e09b01554209ce6462fe393a8646849aad66
title: Reinstate Canceled Policies in Insurance Brokerage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_insurance_reinstate_canceled_policies_in_insurance_brokerage.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_reinstate_canceled_policies_in_insurance_brokerage.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eedeb92dbb866bbac4849ca9c19e83bafecb0646f9de40b2177a2b5097a6155d
description: Restore canceled policies directly from the policy record and resume coverage from a specified date. The Reinstate action creates a new policy version based on the last canceled state, helping you quickly recover policies while maintaining continuity and audit history.
products:
  - Cross Cloud
release: "262"
---
# Reinstate Canceled Policies in Insurance Brokerage

Restore canceled policies directly from the policy record and resume coverage from a specified date. The Reinstate action creates a new policy version based on the last canceled state, helping you quickly recover policies while maintaining continuity and audit history.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions of Insurance Brokerage.

**How:** From the insurance policy record page, click Reinstate or invoke the Reinstate API to restore a canceled policy. The system creates a new policy version with coverage effective from the reinstatement date through the original policy term. A corresponding transaction is generated to reflect the financial impact of reinstating the policy.

#### See Also

- [_Salesforce Help_: Policy Reinstatement (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_policy_reinstatement.htm&language=en_US)