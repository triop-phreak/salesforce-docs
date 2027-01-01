---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b9b752c113801ac8f64ec0e4c3d87789619d80adaeff39fc6ed83896dca8c0d
title: Apply Policy Limits Directly to Claimed Amounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_apply_policy_limits_directly_to_claimed_amounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_apply_policy_limits_directly_to_claimed_amounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bb6a174f88e29d741f7c602be29f0f23ab39fd645b4d3f941ea119c82d54f9d
description: Streamline claims processing by automatically applying currency limits to claimed amounts. Don’t wait until the payment processing stage to find out a claimed amount exceeds the limit. Configure your system to adjust the claimed amount upfront instead. Adjusting claimed amounts directly leads to smoother payment processing and a faster resolution of claims.
products:
  - Insurance
release: "264"
---
# Apply Policy Limits Directly to Claimed Amounts

Streamline claims processing by automatically applying currency limits to claimed amounts. Don’t wait until the payment processing stage to find out a claimed amount exceeds the limit. Configure your system to adjust the claimed amount upfront instead. Adjusting claimed amounts directly leads to smoother payment processing and a faster resolution of claims.

**Where:** Available in Summer '22 and later releases.

**Why:** Applying limits early in the claims handling process improves the quality of data for the users who process payments later. The team members who issue payments don’t get errors about claimed amounts that exceed limits. With fewer errors, a higher volume of payments can get processed in less time.

**How:** Create a power attribute to track the limit.

- For Attribute Class, select **Limit - Currency**.
- For Applicable Actions, select **ClaimLineItemClaimedAmountEntered**.

For each claimed amount, the Claim Coverage Payment Detail record that’s created behind the scenes reflects an Adjusted Amount that accounts for the limit.

When a payment is made, services update term tracking entries to reflect the posted and remaining limit amounts.

## See Also

[Create Power Attributes](https://help.salesforce.com/s/articleView?id=ind.insurance_create_power_attributes_604759.htm&release=264.0.0&type=5 "Use power attributes to track limits, deductibles, copays, coinsurance, and out of pocket maximums. Create power attributes the same way you create regular attributes, in the same attribute categories, and then complete some extra configuration steps.")