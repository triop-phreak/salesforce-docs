---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad7c6f8153b8084a89c745d0d80f83e30e6526ffdcff4af7e4fcc9adb11faf1e
title: Roll Back the Last Transaction for an Asset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_rollback_last_transaction_on_asset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_rollback_last_transaction_on_asset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 329c8a6e8d86ed89d0f7cba3fe406f01f9ec7f5d46640985c07a9d25a6e6287f
description: To reverse the most recent future-dated amendment or renewal due to errors or changes in customer plans, use the Rollback feature. This action restores the asset to its original state, eliminating the need for complicated manual workarounds.
products:
  - Revenue Cloud
release: "264"
---
# Roll Back the Last Transaction for an Asset

To reverse the most recent future-dated amendment or renewal due to errors or changes in customer plans, use the Rollback feature. This action restores the asset to its original state, eliminating the need for complicated manual workarounds.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d174295e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174295e71 ">To roll back the last transaction for an asset:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174295e71 ">InitiateAmend user permission</td>

          </tr>
        </tbody>
      </table>

The Rollback feature reverts an asset to its previous state by creating a counteracting transaction. It preserves a complete history of all transactions to ensure data integrity through a ledger-style approach.

For example, if you renew a subscription but require a quantity adjustment first, roll back the renewal, amend the quantity, and then process the corrected renewal.

1. Go to the Accounts or Contracts page containing the asset.
2. On the Assets tab, in the Managed Asset Viewer, select the asset for the transaction reversal.
3. Select **Rollback**.
    
    The rollback process generates a new quote or order to reverse the previous transaction. You can't edit the transaction lines on this new record to perform another complete reversal.
4. Activate the generated rollback quote or order.
    
    - A new quote or order appears with an Amend action type and a Rollback subtype.
    - Your asset returns to its state before the rolled-back transaction.
    - Asset Action, Asset Action Source, and Asset State Period records update automatically to reflect the reversal. .
    - A new asset action provides a Rolledback Asset Action lookup link to the original reversed action.

Review the asset history to confirm the rollback processed correctly. Check the asset action related to the asset for a new record with type Amend and subtype Rollback. Verify that this record points to the reversed asset action and that the asset state matches its condition before the rollback transaction.