---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce6791ad9d544fe21dbb7724d50c5e822c893e3f74a0e86d67697f37e3e8a404
title: Tax Implications of Invoice Voids
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_void_taxes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_void_taxes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a06a69671f5d3246383b49659d5f06ca5ce3f9011aea718a01628b343a3d9b59
description: Learn how voiding an invoice cancels its associated taxes and affects the status of related credit memos.
products:
  - Revenue Cloud
release: "264"
---
# Tax Implications of Invoice Voids

Learn how voiding an invoice cancels its associated taxes and affects the status of related credit memos.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

When you void a posted invoice, the Tax Calculation API calls out a tax engine to void or adjust the tax. The status of the related credit memo depends on the tax engine’s response, which varies based on the invoice’s line types. This table shows invoice line types along with tax engine responses and corresponding credit memo statuses.

  
| Invoice Line Type | Tax Engine Response | Credit Memo Status |
| --- | --- | --- |
| All positive invoice lines | Void | Voided |
| All positive invoice lines | Credit | Posted |
| All negative invoice lines | Void | Voided |
| All negative invoice lines | Debit | Posted |

When you void an invoice that contains both positive and negative invoice lines, Tax Calculation API makes two tax call-outs to the tax engine. This table shows the tax engine response for positive and negative invoice lines and the corresponding credit memo status.

  
| Tax Engine Response for Positive Invoice Lines | Tax Engine Response for Negative Invoice Lines | Credit Memo Status |
| --- | --- | --- |
| Void | Void | Voided |
| Credit | Void | Voided |
| Void | Debit | Voided |
| Credit | Debit | Posted |