---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19ceac49a6406f1284b851b521c0d76e9882854b919555973ed92add7ec59ee9
title: Stack Renewals on Termed Assets with an Active Future-Dated Renewal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_transaction_management_renewal_stacking_of_termed_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_renewal_stacking_of_termed_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 265d1fa0a428f2500bacfc5fc99caaa6faf7ff2db913db0786d86398831d987f
description: Renew a termed asset even when it has an active future-dated renewal. Each new renewal quote and order builds on the end date of the most recently created renewal, so you can stack multiple renewals for a single asset. Previously, when a future-dated renewal existed on an asset, sales reps waited for the renewal activation before renewing that asset again.
products:
  - Cross Cloud
release: "264"
---
# Stack Renewals on Termed Assets with an Active Future-Dated Renewal

Renew a termed asset even when it has an active future-dated renewal. Each new renewal quote and order builds on the end date of the most recently created renewal, so you can stack multiple renewals for a single asset. Previously, when a future-dated renewal existed on an asset, sales reps waited for the renewal activation before renewing that asset again.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**Why:** With renewal stacking, you can:

- Process each termed asset's next renewal the moment it's ready, instead of waiting for an existing future-dated renewal to activate. Your renewal desk and sales reps keep quotes and orders moving without manual workarounds.
- Renew the same termed asset multiple times ahead of schedule, when a customer wants to lock in pricing early or align renewal terms across bundled assets. The renewal dates stay accurate no matter how many renewals you stack.

Renewal stacking applies only to termed assets and their regular asset bundles. We don't support renewal stacking for ramped assets, usage-based assets, or derived pricing plan assets.