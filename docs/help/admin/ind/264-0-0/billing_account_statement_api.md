---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d672f465eaab3ce195ad934d14ba1feb28c9f9135696be6c3151d7fc2178442e
title: Generate Account Statements by Using APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_account_statement_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_account_statement_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 047de155b7f9105b0976fce49530beddf60a15568b8a8b9b2f32bcd95e39b591
description: Use the Generate Account Statement REST API to integrate Statement of Account PDF generation with external systems, custom apps, and automated jobs.
products:
  - Revenue Cloud
release: "264"
---
# Generate Account Statements by Using APIs

Use the Generate Account Statement REST API to integrate Statement of Account PDF generation with external systems, custom apps, and automated jobs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

Each request generates a Statement of Account PDF for a primary account and any related accounts included. The statement consolidates billing activity and reflects the current outstanding balance, with amounts converted to the primary account’s currency when multiple currencies are involved. For resource paths, request fields, response handling, and asynchronous processing details, see [Generate Account Statement API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_generate_account_statement.htm).

#### See Also

- [Account Statements](https://help.salesforce.com/s/articleView?id=ind.billing_account_statement.htm&release=264.0.0&type=5 "Account statements consolidate billing activity for accounts over a time period so customers see transactions and outstanding balances in one statement.")
- [Generate an Account Statement](https://help.salesforce.com/s/articleView?id=ind.billing_account_statement_generate.htm&release=264.0.0&type=5 "Use the Generate Account Statement quick action on an account to produce a PDF statement without leaving the page.")
- [Generated Statement Details](https://help.salesforce.com/s/articleView?id=ind.billing_account_statement_pdf_details.htm&release=264.0.0&type=5 "The generated account statement PDF groups billing data into an account summary, transaction history, and balance due. The statement period filters transaction history, while the summary and balance due reflect balances as of the statement generation date.")