---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1aeba60ff42479eecbb25a773ee56e3131d35f9d753f52488ba49bd729516bd7
title: Keep Data in Sync by Using Data True-Up
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_datatrueup_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_datatrueup_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce66868208c5dde1bc143a41d22aa0eec0867c5a078d9032f98b3c5dce2488fb
description: Use Data True-Up to keep contract documents and Salesforce records aligned. View token values from both sources, identify differences, and update either the document or the record without losing redlines. This bi-directional sync maintains accuracy throughout the contract lifecycle.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Keep Data in Sync by Using Data True-Up

Use Data True-Up to keep contract documents and Salesforce records aligned. View token values from both sources, identify differences, and update either the document or the record without losing redlines. This bi-directional sync maintains accuracy throughout the contract lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## What Is Data True-Up

Data True-Up compares field-level token values between a contract document and the corresponding field in the associated Salesforce record. From the Microsoft 365 Word add-in, you can resolve mismatches by updating the document or the record field to keep data consistent.

## Why Use It

Keep token values aligned between contract documents and Salesforce records, whether changes are made in the document or in Salesforce. You can pull updated field values or write back edits without losing formatting or redlines.

Data True-Up simplifies contract management and improves accuracy by:

- Preserving document formatting and redlines.
- Reducing manual errors and compliance risks.
- Reducing time spent on data validation and reconciliation.
- Keeping documents and records synced across all stages of negotiation.

## How It Works

When you open a contract document in the Microsoft 365 Word add-in and initiate the Data True-Up process, the system scans the entire document. It identifies all types of content, including clauses, sections, and token values. After the scan, you can:

- Pull the latest token values from the Salesforce record fields.
- Compare each Data True-Up token value with its corresponding Salesforce record value in a side-by-side view.
    - Document value: The value currently present in the contract document.
    - Record value: The corresponding value, which is stored in the Salesforce record.
- Check the sync status for each token to understand whether the values match, differ, or couldn’t be retrieved. The status appears as In Sync, Out of Sync, or Fetch Failed.
- If necessary, modify document values, and then push updated document token values to Salesforce record fields.

- **[Data True-Up Actions and Statuses](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_datatrueup_actions_status.htm&release=264.0.0&type=5)**  
    Understand the status indicators and available actions in the Data True-Up panel. Learn how each status reflects the state of your token data and what each button does during the Data True-up sync process.
- **[Data True-Up Tokens in Document Templates](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_datatrueup_tokens.htm&release=264.0.0&type=5)**  
    Use Data True-Up tokens in DOCX templates to enable two-way syncing between document content and Salesforce record field values.
- **[Supported Data Type Fields for Data True-Up](https://help.salesforce.com/s/articleView?id=ind.supported_data_type_fields_for_data_true_up.htm&release=264.0.0&type=5)**  
    Review the supported data types for use with Data True-Up tokens. It includes compatibility, descriptions, and any known issues or considerations.
- **[Enable Data True-Up](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_datatrueup_enable.htm&release=264.0.0&type=5)**  
    Turn on the Data True-Up feature in Setup to allow document and record sync, and provide Field-Level Security (FLS) access to specific fields.
- **[Compare and Sync Token Values in a Document](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_datatrueup_compare_sync_values.htm&release=264.0.0&type=5)**  
    View the data true-up token values from the document and the Salesforce record side by side, and decide if the values need to be updated to ensure data accuracy.
- **[Use Cases for Data True-Up](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_datatrueup_usecases.htm&release=264.0.0&type=5)**  
    Explore common contract lifecycle scenarios where Data True-Up (DT) helps you maintain consistency between the document values and Salesforce record fields. Preserve redlines, minimize manual effort, and make sure that data stays aligned across teams and systems.
- **[Limitations for Data True-Up](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_datatrueup_limitations.htm&release=264.0.0&type=5)**  
    Review the limitations for Data True-Up token naming, template formats, supported features, and editing capabilities before configuring your templates. These restrictions affect token behavior, record updates, and template compatibility.
- **[How to Keep Contract Line Items in Sync with Data True-Up](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_datatrueup_lineitems.htm&release=264.0.0&type=5)**  
    Data True-Up syncs line item details between a generated document and a Sales Contract Line Item record and its related records. Context Service document templates support Data True-Up line-item tokens.
- **[Nested and Related Record Tokens in Data True-Up](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_datatrueup_nestedtokens.htm&release=264.0.0&type=5)**  
    If you have nested object references and lookup fields, you can pull data from the contract record and related objects, such as accounts, opportunities, quotes, and custom lookup records. Context Service document templates support Data True-Up nested tokens.