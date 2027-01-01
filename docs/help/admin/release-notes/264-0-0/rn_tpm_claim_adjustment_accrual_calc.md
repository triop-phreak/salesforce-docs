---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d49683258338eb2212395841bb611cba41d4417eda57d55d5e60b808801bc2f
title: Account for Claim Adjustments in Accrual Calculations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tpm_claim_adjustment_accrual_calc.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_claim_adjustment_accrual_calc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ae80d77e29efd8eb713b5a3c0fc08b5906899924697cb7ef5a454bb48e39fed
description: When you adjust a closed claim, accrual reports keep the original payout and record the correction date. When you replace a deduction claim or reverse a manually created claim, accrual data keeps the original paid amount and adds a correction entry on the day of the adjustment. Both entries appear in the accrual claim data and, per tactic and product, in your accrual reports. Use this behavior to keep a clear audit trail in your accrual reports when closed claims change.
products:
  - Cross Cloud
release: "264"
---
# Account for Claim Adjustments in Accrual Calculations

When you adjust a closed claim, accrual reports keep the original payout and record the correction date. When you replace a deduction claim or reverse a manually created claim, accrual data keeps the original paid amount and adds a correction entry on the day of the adjustment. Both entries appear in the accrual claim data and, per tactic and product, in your accrual reports. Use this behavior to keep a clear audit trail in your accrual reports when closed claims change.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Agentforce 1 editions with Consumer Goods Cloud Trade Promotion Management. Your org requires liability accruals.

**How:** This behavior is off by default. If your org uses liability accruals, first update the TPM Accruals Data Kit. To turn on the feature, from **Setup**, go to **Custom Settings**, create a record in **System Setting** (`cgcloud__System_Setting__c`) named `Enable_Accrual_Claim_Adjustments`, and set the value to `true`. When adjusting claims, wait until the Claim data stream (`Payment__c_Home`) shows the claim as adjusted before starting an accrual run.

#### See Also

- [Update the TPM Accruals Data Kit After a Package Upgrade](https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_data_kit_update.htm&type=5&language=en_US)