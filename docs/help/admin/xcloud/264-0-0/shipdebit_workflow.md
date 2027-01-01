---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59ac5072c8c645e4a012672d21e7a6a5228f883f1084167494a707f703499c3b
title: Ship and Debit Process Management Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94524ff76c02b43557895306f462916446e138ec76368760f85e01bc9abea020
description: Review the end-to-end workflow, key considerations, and decisions involved in each stage of implementing and using Ship and Debit Process Management.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Ship and Debit Process Management Workflow

Review the end-to-end workflow, key considerations, and decisions involved in each stage of implementing and using Ship and Debit Process Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Ship and Debit Process Management enabled</td></tr></tbody></table>

## Set Up the Features

Admins must enable the features for Ship and Debit Process Management. Assign the appropriate permission sets and object access to user profiles. They can set up an Experience Cloud site and give partner users the appropriate access to ship and debit rebate information.

See [Set Up Rebate Management](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_set_up_rebate_management.htm&release=264.0.0&type=5 "Set up features for Rebate Management. Enable the required features in Setup. Assign users the necessary permission sets. Set up object access, and configure the required settings for Experience Cloud site.").

## Manage Transaction and Aggregated Data

Admins can create custom objects to capture proof-of-sale data and aggregated data. Or, they can use the default objects: Transaction Journal and Rebate Member Claim Aggregate. To capture additional details for transaction or aggregated claim data, admins can create custom fields, such as business units, region, and product family.

## Set Up Process Automation to Process Claims

Admins can use process automation tools to set up an automated process to validate ship and debit claims against proof-of-sale documents and calculate claim amounts. They can quickly get started by using the preconfigured, end-to-end templates to process claims for flows and Business Rules Engine expression sets. Or, admins can customize these templates to meet their company-specific needs.

## Create Ship and Debit Programs with Special Pricing Terms and Benefits

Rebate program managers can create a ship and debit rebate program to compensate partners when they price products competitively. They can enroll partners, dealers, distributors, and end-customers to these programs as rebate program members. Program managers can craft a nuanced incentive structure that has special prices and discounts scaled for different qualifying thresholds using special pricing terms and benefits.

See [Create and Manage Ship and Debit Programs](https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_manage_create_programs.htm&release=264.0.0&type=5 "Compensate partners when they competitively price their products to react to evolving market conditions, attract new customers, or build deeper relationships with existing customers. Rebate program managers can create effective, flexible ship and debit rebate programs to incentivize their partners. They enroll partners, dealers, and distributors as well as ship-to partners and customers to these programs. Rebate program managers can optimize the special prices and discounts offered to partners by defining the right mix of special pricing terms and benefits.").

## Capture Ship and Debit Claims and Proof of Sale Documents

Partners can upload claims in CSV files from the Experience Cloud site. Partners can also submit ship and debit claims directly. Claims must contain the information required to validate them against the proof-of-sale documents.

Use one of these sources to get transaction records into the Transaction Journal.

- Admins use the predefined Insert Order to Journal data processing engine definition to convert active Order records into Transaction Journal records. If another object is used to store claims and invoices in the org, the admin can customize the definition to change the source from Orders to the other object, such as Invoice.
- Partner users upload proof-of-sale documents, such as invoices and claims, as CSV files by using the Experience Cloud site. Admins can set up standard Salesforce business rule validations to validate these documents. Then, using the ProcessCSV API action, the admin can transfer the files into a custom object or directly into Transaction Journal.
- Admins use integration techniques, such as APIs and Data Loader, to get data into the Transaction Journal object at specified intervals.

See [Capture Rebate Claims and Proof-of-Sale Documents in Experience Cloud](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_manage_partner_claims_and_incentives.htm&release=264.0.0&type=5 "Partners can upload rebate claims and invoices through the Experience Cloud site. Admins convert these documents into Transaction Journal records to use for rebate payout processing and calculation. Partners can also view rebate information such as the programs they’re enrolled in.").

## Track Claim Status and Calculated Amount for Members

If the company uses process automation to process claims, ship and debit claims analysts can audit processed claims and adjust the payout amount if necessary. Or, the claims analysts can manually validate the claims and decide the payout amounts. Rebate program managers can also review the ship and debit claims and payouts.

Partner users can see the status of the claims and payout amounts on the Experience Cloud site. They can resubmit or edit claims if necessary.

See [Capture Rebate Claims and Proof-of-Sale Documents in Experience Cloud](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_manage_partner_claims_and_incentives.htm&release=264.0.0&type=5 "Partners can upload rebate claims and invoices through the Experience Cloud site. Admins convert these documents into Transaction Journal records to use for rebate payout processing and calculation. Partners can also view rebate information such as the programs they’re enrolled in.").

## Settle Ship and Debit Payouts

Program managers can track the status of ship and debit payouts as rebate payment records. Admins can configure an appropriate integration mechanism to pull the approved payouts into financial systems, such as Enterprise Resource Planning (ERP) systems. After they get the payout data, the finance team can settle the payouts by using checks, credit notes, or other methods.