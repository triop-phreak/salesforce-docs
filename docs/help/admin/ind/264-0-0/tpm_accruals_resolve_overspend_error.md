---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00f94d2dd262dd3e9a9885c560cee78c2ed43eaa7228cd160eb51392faa9bab1
title: Resolve Claim Overspend Error
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_accruals_resolve_overspend_error.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_resolve_overspend_error.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2180b4439a9160042195cc43ead679e84f8eb0257a1e1718f9b3099e1284d1a6
description: When a claim fails the overspent check, resolve the issue and try again the closure.
products:
  - Consumer Goods
release: "264"
---
# Resolve Claim Overspend Error

When a claim fails the overspent check, resolve the issue and try again the closure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade
                Promotion Management, Data Cloud, and CRM Analytics are enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64187e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64187e67 ">To resolve claim overspent error:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64187e67 ">CGCloud Key Account Manager</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important The overspent check queries accrued values from the Accrued Data Cloud. Make sure that promotion calculations are up to date before closing claims to get accurate overspend validation.

1. To adjust the claim-tactic payout amount, perform these steps.
    1. Open the claim that failed to close.
    2. Review the Chatter notification to identify the claim-tactics that exceeded the threshold.
    3. Go to the claim-tactics and reduce the tactic payout amount to keep the amount within the defined threshold.
    4. Reset the claim status to **To Be Closed**, and try again the closure.
2. If you're a claim manager, to remove the overspent claim-tactic, perform these steps.
    
    1. Open the claim that failed to close.
    2. Review the Chatter notification to identify the claim-tactics that exceeded the threshold.
    3. If the claim-tactic mustn't be paid, delete the claim-tactic.
    4. Reset the claim status to **To Be Closed**, and try again the closure.
    
    You can remove an overspent claim-tactic only if the promotion-tactic isn't in the closure process.
3. To correct accrued values on a promotion, perform these steps.
    1. If accrued values are incorrect, go to the promotion using the link in the Chatter notification.
    2. Review and update the promotion or tactic configuration.
    3. Trigger a recalculation of the promotion to update the accrued amounts in Data Cloud.
    4. After you update the accrued values, reset the claim status to **To Be Closed** and try again the closure.
        
        You can correct the accrued value for a promotion only is promotion-tactic isn't in the closure process.