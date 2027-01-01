---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1db463db0fb76b6bfbd7ad00427e4f2f701c12d2d45fb9d5801a6528096f75a7
title: Process Claims on Child Coverages with Hierarchical Limit Consumption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_insurance_process_claims_on_child_coverages.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_process_claims_on_child_coverages.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9cb15afa4183d0d9b83c7e1a97c0406a1a88e3276e843a77d0b76075a9928f0
description: Adjust the payout for a claim on a child coverage based on the currency and count limit balances for the related coverages up the hierarchy. Apply the deductible, copay, coinsurance, and out-of-pocket maximum for the child coverage. When you finalize the payment, deduct the payout from limit balances at each level of the coverage hierarchy and accurately track consumption.
products:
  - Cross Cloud
release: "262"
---
# Process Claims on Child Coverages with Hierarchical Limit Consumption

Adjust the payout for a claim on a child coverage based on the currency and count limit balances for the related coverages up the hierarchy. Apply the deductible, copay, coinsurance, and out-of-pocket maximum for the child coverage. When you finalize the payment, deduct the payout from limit balances at each level of the coverage hierarchy and accurately track consumption.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Digital Insurance.

#### See Also

- [_Salesforce Help_: Hierarchical Limit Processing for Child Policy Coverages (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_coverage_hierarchy.htm&language=en_US)