---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6e3188b7a51cb546625a44f17a7472ee38dbde9a49b0299e7cc18520c4b5ae6
title: Add Claim Loss Item Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_add_loss_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_add_loss_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a9334b1c3c39dc74b37b33514706f25ea2845609e782199b78834a2f179cfdf
description: Claims adjusters enter payment details when they intend to issue a payment for an item or injury involved in a claim.
products:
  - Insurance
release: "264"
---
# Add Claim Loss Item Payments

Claims adjusters enter payment details when they intend to issue a payment for an item or injury involved in a claim.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21333e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d21333e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Claims**.
2. Select a claim from the list view.
3. Navigate to the Claim Financials tab.
4. Click the **Losses** tab.
5. Select a coverage and click **Add Loss Item** .
6. Enter the loss item details:
    
     
    | field | Description |
    | --- | --- |
    | Coverage | The related open coverage. |
    | Description | A brief description of the loss item. |
    | Payee | The person who receives a payment. |
    | Currency ISO Code | In orgs with multiple currencies enabled, the currency of the payment detail record. This currency applies to both the claim amount and the adjusted amount. |
    | Claimed Amount | The claimed amount for this loss. When you press Tab to advance from Claim Amount to the next field, Vlocity calculates the Adjusted Amount, taking into account any deductibles or limits that apply to this loss. The Adjustment Reason field (read-only) describes why the adjustment occurred to the claim amount. |
    | Adjusted Amount | The amount to pay when a payment is issued for the payment detail. Typically the adjusted amount is the claim amount minus any adjustments. Click **Calculate**. The system invokes the Calculate Adjustments API to automatically fill the final adjusted amount based on the configured logic and taking into account any deductibles or limits that apply to this loss. |
    | Adjustment Reason | The Adjustment Reason field (read-only) describes why the adjustment occurred to the claim amount. |
7. Save your changes.