---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd0cfee94e6876fbeca4f0598b10cffe5b7b51abc3dd50fd2310c6654932874f
title: Capture Rebate Claims and Proof-of-Sale Documents in Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_manage_partner_claims_and_incentives.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_manage_partner_claims_and_incentives.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92d17fc30c2cd1ae327a69b3737b9e0b1f7464210f6b6cc5ca1b6c95732cdddd
description: Partners can upload rebate claims and invoices through the Experience Cloud site. Admins convert these documents into Transaction Journal records to use for rebate payout processing and calculation. Partners can also view rebate information such as the programs they’re enrolled in.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Capture Rebate Claims and Proof-of-Sale Documents in Experience Cloud

Partners can upload rebate claims and invoices through the Experience Cloud site. Admins convert these documents into Transaction Journal records to use for rebate payout processing and calculation. Partners can also view rebate information such as the programs they’re enrolled in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

- **[Upload Proof-of-Sale Documents and Resolve Errors](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_proof_of_sale_and_resolve_errors.htm&release=264.0.0&type=5)**  
    Partners can upload proof-of-sale documents such as invoices and claims in .csv files from the Experience Cloud site to claim rebate payouts. These documents are validated against standard business rules, and the partner can edit and resubmit the documents if there are errors. The admin then converts the records in the .csv file into Transaction Journal records for payout processing. Each uploaded file is stored as a Received Document record, which tracks the processing status, number of records processed, and any errors.
- **[View Rebate Program and Claim Information in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_view_program_and_payout_information.htm&release=264.0.0&type=5)**  
    Partners can view rebate information such as rebate program and claim details in Experience Cloud sites.
- **[Submit Rebate Claims](https://help.salesforce.com/s/articleView?id=xcloud.users_rebates_submit_claims.htm&release=264.0.0&type=5)**  
    Customers and partners can input rebate claims either directly or from the Experience Cloud site. These documents can be validated against standard business rules, and partners and customers can edit and resubmit the claims if there are any errors.