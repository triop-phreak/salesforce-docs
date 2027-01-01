---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40364f85343216882db4ed8e6927a112d061bb6afa3ccce528e3ed46acffefcb
title: Calculate Payouts for Ship and Debit Rebate Claim and Claim Aggregate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_claims_payouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_claims_payouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03e9361af72bc7ce627445efbe64c4913efb9f7788bff0e0aa74520ad2e285f6
description: The Calculate Rebate Claim and Claim Aggregate for Ship and Debit flow validates a ship and debit claim based on business rules and calculates its claim amount based on the applicable special pricing term or benefit. It updates the claim and its related rebate member claim aggregate.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Calculate Payouts for Ship and Debit Rebate Claim and Claim Aggregate

The Calculate Rebate Claim and Claim Aggregate for Ship and Debit flow validates a ship and debit claim based on business rules and calculates its claim amount based on the applicable special pricing term or benefit. It updates the claim and its related rebate member claim aggregate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions with the Channel Revenue Management add on</td></tr></tbody></table>

Here are the high-level steps in the flow template.

1. Get details of the created or updated rebate claim that triggered the flow.
2. Get details of the rebate program record associated with the rebate claim.
3. Get details of the rebate program member record associated with the rebate claim record.
4. Determine whether the rebate program and rebate program member are both active.
5. Determine whether the claim date of the rebate claim is within the start and end dates of the rebate program.
6. Determine whether the rebate partner special pricing term has an associated rebate partner special pricing term benefit.
    - If a special pricing term benefit exists, the flow uses the Reference Price Per Unit, Discount, and Discount By Percent values from the special pricing term benefit.
    - If a special pricing term benefit doesn’t exist, the expression set takes the Reference Price Per Unit, Discount, and Discount By Percent values from the special pricing term.
7. Determine whether the rebate partner special pricing term associated with the rebate claim has a sale price per unit.
8. Determine whether the rebate claim has an associated rebate member claim aggregate.
    - If an associated rebate member claim aggregate exists, the flow fetches the details of the rebate member claim aggregate.
    - If an associated rebate member claim aggregate doesn’t exist, the flow creates a rebate member claim aggregate and associates it with the rebate claim.
9. Determine whether the quantity of the record claim is less than or equal to the remaining product quantity.
10. Determine whether the rebate claim has an associated transaction journal.
    - If an associated transaction journal exists, the flow determines whether the product in the rebate claim and the product associated with the transaction journal are different.
11. Calculate and update the calculated amount for the rebate claim and updates processing status of the rebate claim, processing status message, and rebate member claim aggregate.

The flow stops when the rebate claim is successfully processed or when the rebate claim doesn’t meet an eligibility criterion. In case the rebate claim is ineligible, you can view its details in the Processing Status Message field on the rebate claim record.

Considerations for Using the Preconfigured Flow:

- If your organization uses advanced currency management, you must edit the preconfigured flow to support multiple currencies.
- To build a claims validation process using the preconfigured flow and the Validate and Calculate Rebate Claim and Claim Aggregate expression set template, you must edit the preconfigured flow. See [Build Custom Claim Validation and Calculation Processes with Flow and Expression Sets](https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_bre_use.htm&release=264.0.0&type=5 "Customize the Validate and Calculate Rebate Claim and Claim Aggregate expression set template and invoke it in a flow to validate ship and debit claims.").
- If you extend the Ship and Debit Process Management data model, like by adding custom picklist values to the Processing Status field on the Rebate Claim object, you must edit the preconfigured flow to work with your data model.
- If you move to an inventory-based calculation model, you must deactivate this flow or modify its entry conditions to prevent it from running alongside the **Process Ship and Debit Claims with Partner Inventory** flow. Running both simultaneously leads to erroneous results.