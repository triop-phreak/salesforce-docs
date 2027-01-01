---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f33932e23f1564ec4685f32d3e35074290a0298f1690c5d855b223b77babb06
title: Claim Adjustment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_payments_adjust_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_payments_adjust_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e767f6f291e65851a8bccd39a5cc31ba42a53193d8b2aab5ff3c96d49ebe15e4
description: To revert a claim already processed by a third-party system, you can adjust a claim. For example, if a duplicate claim record exists, the claim is adjusted as Claim Reversal to make sure that the financial numbers are accurate.
products:
  - Consumer Goods
release: "264"
---
# Claim Adjustment

To revert a claim already processed by a third-party system, you can adjust a claim. For example, if a duplicate claim record exists, the claim is adjusted as Claim Reversal to make sure that the financial numbers are accurate.

Here are the possible adjustment types:

- Claim Reversal: To adjust an approved manual claim. When the adjustment is done, the system creates a copy of the original claim with the record type as Reversal. The status of the original claim is set to Adjusted. Both the claims (original and copy) can't be further adjusted and aren’t considered in any TPM calculations. The claim reversal must be approved before it’s communicated to a third-party system.
    
    ![Claim reversal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/claim_reversal.png)
- Claim Splitting: To adjust an open and partially allocated interfaced claim. The balance amount of the claim can’t be negative and the claim amount must be bigger than the balance amount. When the adjustment is done, the system creates a copy of the original claim with the same record type, which can be further adjusted.
    
    The claim amount of the original claim is set to the claim tactic amount, so that the balance is zero. The claim amount of the new claim is set to the remaining balance of the original claim. For example, you have a claim for 20,000. After you link a tactic with a payout amount as 5000 to the claim, adjust the claim. The amount of the original claim is adjusted to 5000, and a claim is created with 15,000 as the amount.
    
    ![Claim splitting](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/claim_splitting.png)
- Claim Replacement: To adjust an approved interfaced claim. Typically, you use this adjustment type if you linked an incorrect tactic to a claim. When the adjustment is done, the system creates a copy of the original claim with the same record type. You can add the correct tactics to the created copy of the claim.
    
    The status of the original claim is set to Adjusted. The claim can’t be further adjusted and isn’t considered in any CG Cloud TPM calculations. However, the deduction replacement is considered for TPM calculations, and can be edited for resolution.
    
    ![Claim replacement](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/claim_replacement.png)
- Adjusted claims in Liability Accruals: If your org uses liability accruals, you can keep the original payout of an adjusted claim in the accrual data. When you adjust a closed claim with a claim reversal or a claim replacement, accrual data keeps the original paid amount and adds a correction entry on the UTC date when you create the new claim. The correction entry’s status is the Adjustment Type of the new claim: Payment Reversal or Deduction Replacement. Accrual reports show both entries, and the adjusted claim nets to zero.
    
    The original claim stays excluded from Promotion P&Ls and other TPM calculations, as before.
    
    Keep these considerations in mind:
    
    - Claims adjusted before you turn on this behavior aren't changed. Turn on the behavior at the start of an accrual period so that all adjustments in a period are treated the same way.
    - If you turn off the behavior, claims adjusted while it was on keep their entries. If such a claim is calculated again while the behavior is off, its original and correction entries are removed from the accrual data, and turning the behavior on again doesn't restore them.
    
    This behavior is off by default. If your org already uses liability accruals, update field access and redeploy the TPM Accruals Data Kit first. See [Update the TPM Accruals Data Kit After a Package Upgrade](https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_data_kit_update.htm&type=5&language=en_US). To turn on the feature, from Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**. Click **Manage** next to System Setting (`cgcloud_System_Setting__c)`, and then click **New**. Enter Enable\_Accrual\_Claim\_Adjustments as the name and true as the value, and then click **Save**.
    
    Claim splitting doesn’t create original and correction entries. Correction entries are dated correctly only when the Claim data stream already shows the claim as adjusted. The Claim data stream (`Payment__c_Home`) picks up changed claims every 15 minutes by default. If you adjust a claim shortly before an accrual run, wait until the Claim data stream shows the claim as adjusted before starting the run. Otherwise, the correction entry can be dated in the period of the original claim.

Learn how to adjust claims in this topic:

- **[Adjust Claims](https://help.salesforce.com/s/articleView?id=ind.tpm_payments_payment_adjust.htm&release=264.0.0&type=5)**  
    To revert a claim already processed by a third-party system, adjust the claim.