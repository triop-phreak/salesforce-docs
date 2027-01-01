---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97b3a515290d1fd29a30346ce35dd5f8b79c98fc0c07d7cac2794dc6726a3774
title: Validate Ship and Debit Claim with Partner Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_exp_set_partner_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_exp_set_partner_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 166d27a21bf2c2b7e71fd6343a3a1876c71672f018625ec294c475961247a141
description: The Validate Ship and Debit Claim with Partner Inventory expression set validates ship and debit claims processed based on partner unsold inventory levels. It verifies claim quantities, member eligibility, claim dates, and other key details. This expression set is invoked in the Process Ship and Debit Claim flow template.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Validate Ship and Debit Claim with Partner Inventory

The Validate Ship and Debit Claim with Partner Inventory expression set validates ship and debit claims processed based on partner unsold inventory levels. It verifies claim quantities, member eligibility, claim dates, and other key details. This expression set is invoked in the Process Ship and Debit Claim flow template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Ship and Debit Process Management enabled</td></tr></tbody></table>

Here are the high-level steps in the expression set template.

1. Check if the quantity is specified in the rebate claim.
2. Check if the claim date of a rebate claim is within the start and end dates of a rebate program, after considering the grace days for the rebate program.
3. Check if the current total claimed quantity or the new total claimed quantity of a related rebate member claim aggregate is greater than the product quantity of a rebate partner special pricing term.
4. Check if the participating account of a claim is the same as the account of a rebate program member.
5. Check if the quantity of a rebate claim is greater than the quantity of a transaction journal and if the journal type of the transaction journal is Point of Sale Document.
6. Check if the statuses of the rebate claim’s related rebate program, rebate program member, and rebate partner special pricing term are Active.
7. Change the processing status of the rebate claim.
    - If the expression set processes the rebate claim successfully, the processing status is changed to System Processed.
    - If the expression set doesn’t meet an eligibility criterion, the processing status of the rebate claim is changed to System Processed. You can view details about the processing status in the Processing Status Message field on the rebate claim record.