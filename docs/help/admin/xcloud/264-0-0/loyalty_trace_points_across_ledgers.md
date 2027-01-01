---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a866aed747e9a01ac1a98b7e5ec7ccc51e18582d0ba035013851566526e71ed6
title: How to Set Up Actions and Trace Points
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_trace_points_across_ledgers.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_trace_points_across_ledgers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d79d8cbabd46c7ec12735dd6dfbf01350618653613f1702eeab6e32567a48d54
description: Define rules for crediting or debiting members' balances with currency subtypes, and track the associations for debit, credits, cancellations, and transfers.
products:
  - Loyalty Management
release: "264"
---
# How to Set Up Actions and Trace Points

Define rules for crediting or debiting members' balances with currency subtypes, and track the associations for debit, credits, cancellations, and transfers.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example The Cloud Kicks Inner Circle loyalty program has a non-qualifying currency called Member Points, which members accrue for purchases. Cloud Kicks now wants to enable the points traceability functionality. The loyalty program manager creates three currency subtypes: Reward Points, Bonus Points, and Partner Points.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41475e42">Currency Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41475e45">Currency Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41475e48">Expiry Model</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41475e51">Currency Subtypes</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Currency Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41475e42 ">Member Points</td>

                <td data-label="Currency Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d41475e45 ">Non-qualifying</td>

                <td data-label="Expiry Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d41475e48 ">Fixed</td>

                <td data-label="Currency Subtypes" class="slds-cell-wrap" style="vertical-align:top;" headers="d41475e51 ">
                  <p>Reward Points</p>
                  <p>Bonus Points</p>
                  <p style="margin-bottom:0;">Partner Points</p>
                </td>

              </tr>
            </tbody>
          </table>

- **[How Currency Subtypes Are Credited](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_how_currency_subtypes_are_credited.htm&release=264.0.0&type=5)**  
    Use the Credit Points action in a loyalty program process or flow to credit members with points for currency subtypes. Select the currency subtype associated with a traceable non-qualifying currency. When an accrual transaction journal is processed, the Credit Points action credits the member’s points balance. Track the details of the currency subtype and points credited in the related loyalty ledger.
- **[How Currency Subtypes Are Debited](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_currency_subtype_debit_sequences.htm&release=264.0.0&type=5)**  
    Use the Debit Points action in a loyalty program process or flow to debit member points. To process redemption transactions, define the sequence in which currency subtypes are used.
- **[How Accrual Cancellations Are Processed](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_how_accruals_are_canceled.htm&release=264.0.0&type=5)**  
    When an accrual transaction is canceled, the member’s balance must be debited with the points they accrued. So, accrual transactions are canceled only if there’s sufficient balance, including the negative point balance.
- **[How Redemption Cancellations Are Processed](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_how_redemption_cancellations_are_processed.htm&release=264.0.0&type=5)**  
    When you cancel a redemption, the member’s point balance is credited with the number of points initially redeemed. So, a corresponding credit-type ledger is created for the canceled redemption. At the same time, all debit ledger traces are removed from the Traceability Loyalty Ledger object.