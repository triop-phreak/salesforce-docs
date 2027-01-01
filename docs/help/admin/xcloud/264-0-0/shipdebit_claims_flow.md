---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a7989bca410abb0cf4196db1fef7a793025aa3cb85f1b8abb544b1e4345a1ec
title: Process Ship and Debit Claims with Partner Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_claims_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_claims_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06981c563dfbb86da27cb59c9e26fbfd64c963352b964ad1a7ee0ce87b0bb83f
description: The Process Ship and Debit Claim with Partner Inventory flow validates ship and debit claims and calculates claim amounts based on partner inventory. To calculate the claim amount, the flow draws from the ledgers of eligible partner unsold inventories for ship and debit. It determines the special prices applied to the claim amounts based on eligible partner unsold inventory (PUI), applicable special pricing terms, and benefits. The flow then updates the claim, the consumed partner unsold inventory ledgers, and the related rebate member claim aggregate.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Process Ship and Debit Claims with Partner Inventory

The Process Ship and Debit Claim with Partner Inventory flow validates ship and debit claims and calculates claim amounts based on partner inventory. To calculate the claim amount, the flow draws from the ledgers of eligible partner unsold inventories for ship and debit. It determines the special prices applied to the claim amounts based on eligible partner unsold inventory (PUI), applicable special pricing terms, and benefits. The flow then updates the claim, the consumed partner unsold inventory ledgers, and the related rebate member claim aggregate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions with the Channel Revenue Management add on</td></tr></tbody></table>

- Before you activate the **Process Ship and Debit Claim with Partner Inventory** flow, you must ensure that the legacy **Calculate Rebate Claim and Claim Aggregate for Ship and Debit** flow does not execute for the same records.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)
    
    Note If both flows are active simultaneously without distinct entry conditions, the system will randomly select one of the two flows to process the claim. Because the legacy flow does not consider Partner Unsold Inventory (PUI), this can result in erroneous claim calculations and inconsistent data.
- To prevent conflicts, perform one of the following actions on the legacy **Calculate Rebate Claim and Claim Aggregate for Ship and Debit** flow:
    - If you no longer need to process claims using only Transaction Journals, deactivate the legacy flow.
    - If you must keep the legacy flow active for other processes, modify its Configure Start element. Add entry conditions that prevent it from triggering when PUI logic is required, or use the Override feature to ensure the Partner Inventory flow takes precedence.

Here are the high-level steps in the flow template.

1. Get details of the created or updated rebate claim that triggered the flow, and check if the required claim details exist.
2. Get details related to the rebate claim, including the transaction journal, rebate program, rebate program member, special pricing term, and rebate member claim aggregate records. This step relies on data from the Point of Sale (POS) system to ensure accurate transaction and rebate information, making POS integration essential for the flow’s operation.
3. Launch the Validate Ship and Debit Claim with Partner Inventory expression set to verify the claim quantities, member eligibility, claim dates, and other key details.
4. Get details of the unclaimed partner unsold inventory ledger records that are related to the rebate claim.
5. Get details of the unclaimed partner unsold inventory ledger records that are eligible to be consumed for the ship and debit claim. If there are any unclaimed partner unsold inventory ledgers that aren’t eligible to be consumed for the ship and debit claim, launch the Adjust Partner Unsold Inventory for Ship and Debit action to transfer the ledgers to partner unsold inventories that are eligible to be consumed for the ship and debit claim.
6. Check if the claim and the unclaimed partner unsold inventory that are eligible for ship and debit are related to the same special pricing term.
7. Determine whether the special pricing term has an associated special pricing term benefit.
    - If a special pricing term benefit exists, the flow takes the Reference Price Per Unit, Discount, and Discount By Percent values from the special pricing term benefit.
    - If a special pricing term benefit doesn’t exist, the flow takes the Reference Price Per Unit, Discount, and Discount By Percent values from the special pricing term.
8. Calculate the claim’s calculated amount based on the applicable special pricing term or benefit and the unclaimed partner unsold inventory ledgers that are eligible for ship and debit. The calculated amount is a product of the claim quantity and the special price. The claim quantity is consumed from various eligible ledgers. The special price is determined by the reference price, discount, and discount by percent from the special pricing term or benefit. After the calculated amount is calculated, the flow also calculates the quantity consumed for each eligible ledger.
    
    For example, if the claim quantity is 100 units and the unit price is $50, with a 10% discount applied, the effective price is $45 per unit ($50 minus 10%). The calculated claim amount would therefore be 100 units × $45 = $4,500. The flow also calculates the quantity consumed from each eligible ledger accordingly.
9. Create or update the rebate member claim aggregate for the claim to specify the claimed quantity that’s consumed for a member.
10. Update the partner unsold inventory ledgers from which inventory was consumed to calculate the claimed amount.
11. Update the calculated amount, processing status, and processing status message for the rebate claim.

The flow stops when the rebate claim is successfully processed or when the rebate claim doesn’t meet an eligibility criterion. If the rebate claim is ineligible, you can view its details in the Processing Status Message field on the rebate claim record.