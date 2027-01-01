---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af053ff4d00e654e29baff755d96aaf98019f3dab11e80d9d501c4a3d40a42f4
title: Statement of Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_account_statement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_account_statement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8df943b56de27e7e18c1f3db4f5cbdce375a53408f4340eaf568c07578fa3633
description: Account statements consolidate billing activity for accounts over a time period so customers see transactions and outstanding balances in one statement.
products:
  - Revenue Cloud
release: "264"
---
# Statement of Account

Account statements consolidate billing activity for accounts over a time period so customers see transactions and outstanding balances in one statement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

Use account statements to give customers a complete overview of their transactions and what they owe. You can generate a statement from an account record, review how amounts appear on the PDF, or integrate generation by using APIs and flows.

- **[Generate an Account Statement](https://help.salesforce.com/s/articleView?id=ind.billing_account_statement_generate.htm&release=264.0.0&type=5)**  
    Use the Generate Account Statement quick action on an account to produce a PDF statement without leaving the page.
- **[Generate Account Statements by Using APIs](https://help.salesforce.com/s/articleView?id=ind.billing_account_statement_api.htm&release=264.0.0&type=5)**  
    Use the Generate Account Statement REST API to integrate Statement of Account PDF generation with external systems, custom apps, and automated jobs.
- **[Generated Statement Details](https://help.salesforce.com/s/articleView?id=ind.billing_account_statement_pdf_details.htm&release=264.0.0&type=5)**  
    The generated account statement PDF groups billing data into an account summary, transaction history, and balance due. The statement period filters transaction history, while the summary and balance due reflect balances as of the statement generation date.