---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 05c34ebacc5f5cadf312f04270ceaf8d239f56ac098778b350aaec2fae0e30c9
title: Release Notes for MuleSoft Composer for Salesforce - 2025
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/composer-salesforce/ms_composer_release_notes_2025.md
canonical_url: https://docs.mulesoft.com/composer-salesforce/ms_composer_release_notes_2025
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f2c46e7d16e1f70ea983b292c1bc7c9044d4a7ed4e6ef2979bc80e2bde9cb2cb
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
---
product: Composer for Salesforce
---

# Release Notes for MuleSoft Composer for Salesforce - 2025

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use MuleSoft Composer for Salesforce to build connected experiences faster. You don’t need to wait
for development resources to unlock data, integrate apps, and automate business processes that
create real customer value.

New versions are automatically available once they are released; you don’t need to perform any tasks
to move to the new version.

See
[Known Issues and Limitations for MuleSoft Composer for Salesforce](https://docs.mulesoft.com/composer-salesforce/ms_composer_release_notes_ki)
for a list of known issues and limitations by date.

## November 17, 2025

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>In Xero Connector, the <strong>On New or Updated Invoice</strong> trigger now accepts the following values in the <strong>Invoice Type</strong> field:</p></div><div><ul><li><p><code>ACCPAYCREDIT</code> (Accounts Payable Credit Note)</p></li><li><p><code>ACCRECCREDIT</code> (Accounts Receivable Credit Note)</p></li><li><p><code>APOVERPAYMENT</code> (Accounts Payable Overpayment)</p></li><li><p><code>APPREPAYMENT</code> (Accounts Payable Prepayment)</p></li><li><p><code>AROVERPAYMENT</code> (Accounts Receivable Overpayment)</p></li><li><p><code>ARPREPAYMENT</code> (Accounts Receivable Prepayment)</p></li></ul></div></div></td><td><p>W-19889137</p></td></tr></tbody></table>

## October 29, 2025

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>In QuickBooks Connector, the <strong>Create Estimate</strong> action no longer fails when the <strong>Expiration Date</strong> and <strong>Due Date</strong> field values are provided in the flow.</p></td><td><p>W-18116231</p></td></tr></tbody></table>

## October 7, 2025

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Jira Connector now correctly processes search results for triggers by removing the <strong>total</strong> field from parsing.</p></td><td><p>W-19586865</p></td></tr></tbody></table>

## September 18, 2025

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>In Jira Connector, the <code>/rest/api/3/search/jql</code> endpoint is used instead of the <code>/rest/api/3/search</code> endpoint.</p></td><td><p>W-19470768</p></td></tr></tbody></table>
