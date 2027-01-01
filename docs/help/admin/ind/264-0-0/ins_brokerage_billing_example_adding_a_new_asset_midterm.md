---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e4d087354b67b35f65ab45e895336076d20a72091e0a93eb7c65ab7150af564
title: "Example: Adding a New Asset Midterm"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_example_adding_a_new_asset_midterm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_example_adding_a_new_asset_midterm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 892d2abb58c0e2d32687ae6b1de6e32591a45308398c4da3c4821edb6138cc9a
description: Petromax Carburettor has an issued Commercial Liability policy (MX430-1121) effective from 1 Jan 2026 to 31 Dec 2026. On 15 Mar 2026, Petromax purchases a new machine, High Speed Twister MC, and requests coverage for Product Liability.
products:
  - Insurance
release: "264"
---
# Example: Adding a New Asset Midterm

Petromax Carburettor has an issued Commercial Liability policy (MX430-1121) effective from 1 Jan 2026 to 31 Dec 2026. On 15 Mar 2026, Petromax purchases a new machine, High Speed Twister MC, and requests coverage for Product Liability.

1. Open the issued policy and click **Endorse**.
2. Enter 15 Mar 2026 as the endorsement effective date and save your changes. A new policy version with stage Draft Endorse is created.
3. Add these details in the Draft Endorse policy:
    
    - New asset High Speed Twister MC
    - Product Liability coverage under the asset
    - Associated tax surcharge
4. Click **Issue Endorsed Policy**.
    
    The system performs proration, aggregation, and transaction breakdown.

Resulting Policy Versions

- Original version: Effective from 1 Jan 2026 to 14 Mar 2026
- Endorsed version (v2): Effective from 15 Mar 2026 to 31 Dec 2026

Both versions together represent the full policy term. You can view all versions created through endorsements in the Derived Policies related list on the original (mother) policy.