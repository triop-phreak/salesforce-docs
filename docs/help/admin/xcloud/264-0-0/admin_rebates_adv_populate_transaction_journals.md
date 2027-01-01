---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1d1d7b18110f1d284ac876ac6dec3978ce9feb6e9b670bc71ed787c2c377130
title: Populate Transaction Data in Transaction Journals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_populate_transaction_journals.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_populate_transaction_journals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0ed15dcd6b0a532103e45b6742944ad8d93911a3454422005eddc35fed64c1c
description: Use Transaction Journal to store transaction records for member accounts as inputs for accrual calculations. Retrieve transaction data from Salesforce objects such as Orders and from external systems.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Populate Transaction Data in Transaction Journals

Use Transaction Journal to store transaction records for member accounts as inputs for accrual calculations. Retrieve transaction data from Salesforce objects such as Orders and from external systems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

To store all transaction records for member accounts, use the Transaction Journal object. If you need additional information such as account territory, invoice status, and product category for accrual processing, add custom fields to Transaction Journal.

To populate transaction records in journals for downstream accrual calculations, use any one of these methods.

- Convert data from Salesforce objects: To convert Orders or custom object records into Transaction Journal records in Data Cloud, create a custom Data Processing Engine definition. Change the data source to the relevant object and select the required fields in all applicable nodes. Schedule a flow at regular intervals to run the definition.
- Transfer data from external systems: Use integration techniques or standard Salesforce methods such as Bulk API or Data Loader to sync high-volume data from external systems such as ERP solutions into the Transaction Journal object.