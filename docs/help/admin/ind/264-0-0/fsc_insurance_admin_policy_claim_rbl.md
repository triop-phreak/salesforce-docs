---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21f7d47edde1618e1e109484bd28e7ac5971c64a1c6ffc6ab8eabca742ac2e36
title: Enable Policy and Claim Rollup-By-Lookup Summaries at Household Level
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_policy_claim_rbl.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_policy_claim_rbl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc5e9ce4cce1d06e7723011f636384353f8ad9415f3689bb9d4f4e8987adff15
description: Add the provided rollup-by-lookup (RBL) summaries on the account household page layout to show total household policies, policy premiums, claims on policies, and claim amount paid by a policyholder’s primary household. Then activate the RBL rules to calculate the summaries.
products:
  - Financial Services
release: "264"
---
# Enable Policy and Claim Rollup-By-Lookup Summaries at Household Level

Add the provided rollup-by-lookup (RBL) summaries on the account household page layout to show total household policies, policy premiums, claims on policies, and claim amount paid by a policyholder’s primary household. Then activate the RBL rules to calculate the summaries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From the App Launcher, find and open **Rollup By Lookup Configurations**.
2. Change the list view to **All**.
3. For each of the following rules, select the check box in the Active column.
    
    - RBLForTotalNumberPoliciesHH
    - RBLForGWPHH
    - RBLForTotalNumberClaimHH
    - RBLForClaimPaidHH

#### See Also

- [Rollups (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rollups_in_fsc.htm&type=5&language=en_US)