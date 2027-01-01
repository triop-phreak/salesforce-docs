---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d546eadc3f1fa81a702913f5f640489c5d247eb84b0816928e086044111e9c24
title: Tax Totals at the Line and Header Levels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_tax_summary_difference.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_tax_summary_difference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bd4a26f1cceb3343a32e59d5509e008679c9703b99c92a510abd0ce090a18e1
description: Understand how Billing applies line-level and header-level tax amounts during balance calculation.
products:
  - Revenue Cloud
release: "264"
---
# Tax Totals at the Line and Header Levels

Understand how Billing applies line-level and header-level tax amounts during balance calculation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

When Capture Taxes At Header is turned on:

- For an Apex or partner tax engine, Billing stores the consolidated tax amount returned by your tax engine in the Total Taxes Captured at Header field on invoices and credit memos.
- For the Revenue Standard Tax Engine, Billing calculates tax from the invoice total charge amount and shipping address, then stores the result at the invoice header.
- Invoice balance calculations use the header tax amount instead of the sum of line-level taxes.
- Billing retains line-level tax details as an aggregated total of all invoice lines for reporting or reconciliation when provided by the tax adaptor.
- For credit memos created from invoices based on the header tax, the credit memo records the corresponding header tax amount. The Total Taxes Captured at Header field stores the tax amount returned for the credit memo calculation.

Billing applies line-level tax instead of header-level tax in these situations:

- The header tax amount is null or missing.
- The tax engine fails to return a header tax amount.
- The invoice is created before header tax is enabled.
- The Credit, Payment, and Refund Application Level is changed from Header Level to Line Level after invoice creation.
- The users manually edit tax amounts while the invoice is in draft status.
- A tax engine timeout occurs during header tax calculation.
- A network connectivity issue interrupts tax service calls.
- The currency conversion fails for the header tax amount.
- Exchange rate calculation errors affect the header tax amount.
- The header tax format in the API request is invalid.
- An API version compatibility issue prevents header tax processing.