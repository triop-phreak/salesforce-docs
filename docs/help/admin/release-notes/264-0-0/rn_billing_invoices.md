---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18df96e86b3eba8230d8a1568b729d468812df66416ab0140661be9791faf5bb
title: Invoice Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_billing_invoices.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_invoices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbb71514ac630cbf0cd4eb3e549005fd5c6113f01996594a92ba048a018209cd
description: Invoice each account for every billing schedule group that the account owns or is billed for. Resume billing on migrated schedules without reissuing past invoices, produce invoice documents during batch runs, and embed record fields into invoice and credit memo numbering. Set invoice target dates by calendar day or number of billing periods, track each schedule's periods and milestones on a timeline, review linked split invoices before you act, and forecast upcoming charges before invoices are created.
products:
  - Cross Cloud
release: "264"
---
# Invoice Management

Invoice each account for every billing schedule group that the account owns or is billed for. Resume billing on migrated schedules without reissuing past invoices, produce invoice documents during batch runs, and embed record fields into invoice and credit memo numbering. Set invoice target dates by calendar day or number of billing periods, track each schedule's periods and milestones on a timeline, review linked split invoices before you act, and forecast upcoming charges before invoices are created.

- **[Generate Invoices Across Accounts for Owned and Billed Charges](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_generate_invoices_across_accounts.htm&release=264.0.0&type=5)**  
    At the account level, run Generate Invoices, Preview Invoices, and Invoice Scheduler for all billing schedule groups that list the account as a billing account in a billing arrangement. Billing includes both owned and billed groups by default. Accounts are invoiced for every billing schedule group they owe, including split invoices for charges owned by other accounts. This change eliminates manual reconciliation across split billing scenarios. Previously, account-level operations processed only billing schedule groups the account owned.
- **[Advance Migrated Billing Schedules Without Rebilling by Using Catch-Up Bill Runs](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_catch_up_bill_runs.htm&release=264.0.0&type=5)**  
    Migrate billing transactions from an external system to Salesforce and resume billing from the appropriate point. Use catch-up bill runs to advance billing schedules to a target date without generating invoices for previously billed periods. Preserve billing continuity without reprocessing historical invoices or triggering unnecessary tax processing.
- **[Generate Invoice Documents Automatically During Invoice Batch Runs](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_generate_invoice_documents_batch.htm&release=264.0.0&type=5)**  
    Create invoice documents automatically as invoices are streamed during a batch run, eliminating the need for a separate document generation step.
- **[Generate Context-Rich Sequence Patterns with Dynamic Fields](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_dynamic_sequence_patterns.htm&release=264.0.0&type=5)**  
    Embed standard or custom fields from target objects, such as invoice and credit memo, into sequence patterns to encode business context into sequence numbers. Combine dynamic fields with static text to create numbering formats that support compliance and operational requirements.
- **[Set Invoice Target Dates by Calendar Day or Billing Period Count](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_target_date_flexibility.htm&release=264.0.0&type=5)**  
    Adapt invoice processing for complex billing scenarios with dynamic target dates in invoice batch runs and Invoice API. Set target dates based on a specific calendar day of the month or a fixed number of billing periods instead of static day offsets.
- **[Preview Future Invoice Charges with Billing Forecast](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_forecast.htm&release=264.0.0&type=5)**  
    Get full transparency into projected billing charges before invoices are created. Run scheduled forecasts for one-time and subscription charge types and categories. Use forecast data to align with customers on upcoming charges and report on projected billing.
- **[See Product Charges Together on an Invoice](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_invoice_line_summary.htm&release=264.0.0&type=5)**  
    See invoice lines grouped by product, including usage resources that belong to the same usage product. Invoice Line Summary rolls related lines into one hierarchy, so you can understand and explain one-time, recurring, usage, overage, and milestone charges without scanning the invoice line by line.