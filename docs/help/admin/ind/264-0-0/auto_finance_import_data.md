---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad6d404030dd462c24a1721a60d417823ba2108bdec83f29993ce33d73d29b13
title: Import Captive Finance Data From External Systems
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_import_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_import_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fb2e076e846e1029a76e4209eea193e1baa2c991104dc7b437d7af8f47edd09
description: Use mechanisms such as the Data Loader or Bulk API to bring in financial data into Automotive Cloud. Captive finance companies handle large volumes of data related to transactions, billing statements, fees and charges, and balances. You don’t need to manually recreate this data in the Finance Console for Automotive app. You can use CSV files to prepare the data and import via Data Loader.
products:
  - Automotive
release: "264"
---
# Import Captive Finance Data From External Systems

Use mechanisms such as the Data Loader or Bulk API to bring in financial data into Automotive Cloud. Captive finance companies handle large volumes of data related to transactions, billing statements, fees and charges, and balances. You don’t need to manually recreate this data in the Finance Console for Automotive app. You can use CSV files to prepare the data and import via Data Loader.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Import records for these objects.

- Financial Account
- Financial Account Statement
- Financial Account Balance
- Financial Account Transaction
- Financial Account Fee

You can also ingest data from external systems for these records into Data Cloud. The Automotive Cloud datakit contains predefined data streams for these objects that helps you map the source objects to the corresponding data model objects.