---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2049f2453fd7fea0dd7fa6aaf6e33b539bc41e8436a1f7215dc79992e8a0b1c
title: New and Changed Invocable Actions in Insurance Claims Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_insurance_claims_management_new_and_changed_invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management_new_and_changed_invocable_actions.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10e0b74b4d28aecb7a9c2fe96f4155e0553c018da134135b279136b6659d4470
description: Specify business-specific additional standard or custom fields when you calculate or recalculate the adjusted amounts for a claim loss item. Accelerate claims settlement efficiency by processing payments in bulk for a large volume of Claim Coverage Payment Detail (CCPD) records.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Invocable Actions in Insurance Claims Management

Specify business-specific additional standard or custom fields when you calculate or recalculate the adjusted amounts for a claim loss item. Accelerate claims settlement efficiency by processing payments in bulk for a large volume of Claim Coverage Payment Detail (CCPD) records.

Process payments in bulk for Claim Coverage Payment Detail (CCPD) records

Use the new payClaimCvrPymtDetailsInBulk action.

## Changed Invocable Actions

Specify additional fields in the request body to calculate the adjusted amount for a loss item

Use the updated calculateAdjustments action.

Specify additional fields in the request body to recalculate the adjusted amount for an existing claim coverage payment detail record

Use the updated recalculateAdjustments action.

#### See Also

- [_Insurance Developer Guide_: Insurance Claims Standard Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/insurance_claim_invocable_actions_parent.htm)