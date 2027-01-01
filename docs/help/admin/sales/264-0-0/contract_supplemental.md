---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cbfdd89e8fd4f2217242780fc692130931a4d79fc05ca1b195e503c116a8298
title: Things to Know About Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/contract_supplemental.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.contract_supplemental.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 397041c453c4fde33a35a4f94abd3f7e049d680d20fec57b4e7279b712182e42
description: When you create a contract, consider the type of information that’s needed to maximize the quality of your data.
products:
  - Sales Cloud
release: "264"
---
# Things to Know About Contracts

When you create a contract, consider the type of information that’s needed to maximize the quality of your data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

- The start date (required)
- How long the contract will be in effect: the term in months (required)
- The end date

Some admins configure Salesforce to calculate the contract end date based on the contract start date and contract term. If the contract end date is calculated, it doesn’t appear on the contract’s edit page.

If you use divisions (Salesforce Classic only), the division of a new contract is set to the division of the related account.

- **[Contract Fields](https://help.salesforce.com/s/articleView?id=sales.contract_fields.htm&release=264.0.0&type=5)**  
    Your page layout and field-level security settings determine which fields are visible and editable.