---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3bd25ffb81e52d26402acc6baee118373c22c0ef5ae674dc929147ce87ea900
title: Automotive Cloud Mappings for Financial Account Transaction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_data_streamsautomotive_cloud_mappings_for_financial_acc_transaction.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_data_streamsautomotive_cloud_mappings_for_financial_acc_transaction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70718a76d059d384d9d9a00059403355a1c255fc665587c631b252ad5e76dfd4
description: Use the data mappings for the Financial Account Transaction data source object to store information about your financial account transaction details. These mappings are used with the Salesforce CRM connector. Customize the mappings to meet your needs.
products:
  - Automotive
release: "264"
---
# Automotive Cloud Mappings for Financial Account Transaction

Use the data mappings for the Financial Account Transaction data source object to store information about your financial account transaction details. These mappings are used with the Salesforce CRM connector. Customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here are the predefined field mappings for the data stream.

  
| Data Model Object Field | Field Type | Data Source Object Field |
| --- | --- | --- |
| Description | Text | Description |
| Financial Account | Text | Financial Account ID |
| Financial Account Transaction Id | Text | Financial Account Transaction ID |
| Financial Account Transaction Status | Text | Status |
| Financial Account Transaction Type | Text | Type |
| Name | Text | Name |
| Source System Identifier | Text | Source System Identifier |
| Transaction Amount | Number | Amount |
| Transaction Date | Datetime | Transaction Date |