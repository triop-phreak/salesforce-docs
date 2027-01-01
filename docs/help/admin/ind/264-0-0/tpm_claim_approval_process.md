---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7fd97b064d767ef4b307d1ced2563a1ac3dbf4c55ac6de39a69bafd6789c561
title: Claim Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_claim_approval_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_claim_approval_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06a716fbe852e320acd0374511af3514912f40a77a4e5a14f92349103eb036e7
description: The claim approval process controls when a claim gets approved and can be considered by other processes. Only approved claims are considered by other processes, such as pulling tactic-product payouts into the promotion P&L.
products:
  - Consumer Goods
release: "264"
---
# Claim Approval Process

The claim approval process controls when a claim gets approved and can be considered by other processes. Only approved claims are considered by other processes, such as pulling tactic-product payouts into the promotion P&L.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

Submit the claim for approval after you add tactics and funds to the claim. You can submit a claim for approval only one time if the claim status is Open and the balance is 0. The balance of a claim is 0 when the claim amount is fully allocated, either as a rejected amount or through linked tactics. After a claim is approved, you can’t edit the claim.

You can configure workflows for claims to control how claims are closed or approved. When a claim is approved, the system saves a snapshot for all tactics with the values of the tactic payout KPI and the additional product level KPIs configured in the claim template.

![Claim approval process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/claim_approval_process.png)

Here are the different statuses of the out-of-the-box approval process:

- Open: Default state for all claim records.
- Submitted for Approval: Records in this state are locked.
- Approved: Records are locked. You can see the snapshot of the claim in the Spend Planning Card of the promotion. After a claim is approved, no recalculation or snapshot creation is triggered.
- Canceled: Canceled claim.
- Adjusted: Adjusted claim.
- To Be Closed: The claim is approved and snapshot creation is triggered.
- Error: The system failed to close a claim. No snapshot is created.