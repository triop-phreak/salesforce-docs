---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9946d316dc1bf258ce3e1ee71d74c82589fa81fffc8301ed4c41849560c8558
title: Evaluating and Closing Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_payments_approval_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_payments_approval_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c7c0dc85ef8fa17f5e4e05d4f04d6be4bf365807952bde45b6a46efd0cb3d48
description: Evaluate and approve claims by validating costs and linked tactics, then cancel, adjust, or delete claims without disrupting Spend Planning and Promotion P&L data.
products:
  - Consumer Goods
release: "264"
---
# Evaluating and Closing Claims

Evaluate and approve claims by validating costs and linked tactics, then cancel, adjust, or delete claims without disrupting Spend Planning and Promotion P&L data.

After a claim is created or imported from a third-party system, evaluate the claim to check whether the claim is valid. Make sure that you reject any non-promotional cost that’s added to the claim.

Sometimes, when you import a claim, tactics aren’t linked, so make sure to link tactics to claims. The system detects funds based on the assigned tactics.

You can adjust the cost for each claim tactic product, and finally submit the claim for approval. The tactic claim amount is considered as paid only when the claim is approved.

## Cancel or Delete a Claim

After a claim is calculated, its values are stored in off-platform calculation data and shown in Spend Planning and Promotion P&L.

Cancel or adjust the claim when you need to remove or reverse that financial impact. Cancel and adjust clean up the off-platform calculation data.

Don’t delete a claim that still has calculated measures. Deletion doesn’t clean up that data. The claim can disappear from Payment Summary while its amount still appears in Spend Planning and Promotion P&L. Delete is blocked in that case. You can delete a claim once you have canceled it. You can also delete a claim before it has calculated measures, if your role allows it.

- **[Add a Tactic to a Claim](https://help.salesforce.com/s/articleView?id=ind.tpm_payments_payment_tactics_create.htm&release=264.0.0&type=5)**  
    To create a claim tactic record, add a tactic to a claim.
- **[Edit Tactic Payouts](https://help.salesforce.com/s/articleView?id=ind.tpm_payments_payment_edit_tactic_payout_amount.htm&release=264.0.0&type=5)**  
    After you receive the invoices from the retailers, it’s possible that the tactic payout that you initially calculated is different from the actual amount. Edit the tactic payouts to make sure that every tactic has the correct payout amount.
- **[Submit Claims for Approval](https://help.salesforce.com/s/articleView?id=ind.tpm_payments_payment_submit_for_approval.htm&release=264.0.0&type=5)**  
    If you’re the owner of a claim record, you can submit the record for approval.