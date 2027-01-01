---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07d0675cb496b12048270dcf5166b8b4ddb48efc8d4b38f3f49d967cdc50d18b
title: Edit Tactic Payouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_payments_payment_edit_tactic_payout_amount.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_payments_payment_edit_tactic_payout_amount.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8eecef4a4f6fe1cf4a89d8d915b24d45228f84f32207a32830079ff452c715bf
description: After you receive the invoices from the retailers, it’s possible that the tactic payout that you initially calculated is different from the actual amount. Edit the tactic payouts to make sure that every tactic has the correct payout amount.
products:
  - Consumer Goods
release: "264"
---
# Edit Tactic Payouts

After you receive the invoices from the retailers, it’s possible that the tactic payout that you initially calculated is different from the actual amount. Edit the tactic payouts to make sure that every tactic has the correct payout amount.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111646e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111646e66 ">To edit a tactic payout amount:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111646e66 ">CGCloud KAM</td>

          </tr>
        </tbody>
      </table>

You can edit the tactic payout amount for the claim, if these conditions are met:

- Enable Payment Overwrite is selected for the sales organization.
- The claim isn't of the Reversal adjustment type.
- The claim isn’t in one of these statuses: Approved, To be Closed, Canceled, or Adjusted.

1. From the App Launcher, find and select **Claims**.
2. Select a claim.
3. Select a claim tactic.
4. Expand the product hierarchy grid, and then edit the Payment Amount for products.
    
    You can edit the values at the total, product, and product group levels but you can't leave the total level field blank. For negative claims, a minus sign appears in the field when you enter a value.
5. Save your changes.
    
    Based on the input, the system calculates and updates the values in the product hierarchy grid and overwrites the tactic payout amount for other product levels. If the Amount field on the claim tactic is different from the actual total value after product-level updates are done, then the system updates the Amount field, so that the data is always consistent. The updated values appear in the Spend Planning card of the associated promotion when you reload the Promotions page.