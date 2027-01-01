---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f033e1426a2d28fbe670ed7fa3876d5db22a4dce3dafcae978a034468d6b62d6
title: Prebuilt Flows for Initiating Chargeback and Reviewing Second Presentment for Mastercard Transaction Disputes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_chargeback_tdm_flows_initiating_chargeback_and_reviewing_second_presentment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_flows_initiating_chargeback_and_reviewing_second_presentment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b92a9b8ab5b827e1232741c84d808c2ee9c8b7365dc4fb3824ab046076e33018
description: To streamline and automate the process of initiating chargebacks and reviewing the second presentment, use prebuilt record-triggered flows and screen flows.
products:
  - Financial Services
release: "264"
---
# Prebuilt Flows for Initiating Chargeback and Reviewing Second Presentment for Mastercard Transaction Disputes

To streamline and automate the process of initiating chargebacks and reviewing the second presentment, use prebuilt record-triggered flows and screen flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

When a merchant is notified about a disputed transaction through an alert, you can initiate the chargeback process by cloning and activating the prebuilt record-triggered flows based on the alert outcome set by the merchant and the time taken by them to respond to the alert.

This table lists the flows provided to initiate the chargeback process and review the second presentment for disputed transactions.

  
| Flow Label | Description | Default Status |
| --- | --- | --- |
| Dispute Management: Initiate Chargeback for Unresolved Merchant Response | When the merchant sets the outcome of an alert that’s raised for a disputed transaction to Unresolved, this record-triggered flow initiates the chargeback process by updating the status of the dispute item record to Chargeback Initiated. | Inactive |
| Dispute Management: Initiate Scheduled Chargeback | When the merchant doesn’t respond to the alert that’s raised for a disputed transaction within seventy-two hours, this record-triggered flow initiates the chargeback process by updating the status of the dispute item record to Chargeback Initiated. | Inactive |
| Dispute Management: Review Disputed Transactions and Create Claim | When the status of a dispute item record is Chargeback Initiated, this screen flow allows a dispute case owner to review the details of the disputed transaction, and confirms if the dispute case owner wants to proceed with the claim creation. | Active |
| Dispute Management: Review Second Presentment | When the status of the dispute item record is Review Second Presentment, this screen flow allows a dispute case owner to review the chargeback details and claim details associated with the disputed transaction. The flow then allows the case owner to either accept or reject the second presentment. | Active |