---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8dc57fcf9e0a4ca6b36c03e3bbbdeae93859897af3a5e8c240b5e0321764050b
title: Salesforce Spiff Release Notes for July 31, 2025
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/rn_spiff_2025_july_31.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.rn_spiff_2025_july_31.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc3024b0463f56afcefac5b3fcc074c95b825df351b65fa936b26484a3b3af85
description: Provide a more trusted experience for sales reps and managers who rely on timely, accurate commission statements and calculations.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Salesforce Spiff Release Notes for July 31, 2025

Provide a more trusted experience for sales reps and managers who rely on timely, accurate commission statements and calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Manage Statements and Calculations with More Confidence

Keep your company's commission statements and calculations up to date more efficiently. Spiff now creates and deletes statements in more scenarios, and performs a nightly check in the background to clean up available statements. Previously, Spiff created or deleted statements only in limited scenarios, or sometimes didn’t create statements at all, resulting in outdated commission statements.

**Why:** Previously, Spiff created a statement only when you added or updated a plan assignment, with effective dates specified, in the Spiff user interface or through the API.

Similarly, Spiff deleted unfrozen statements only in these scenarios.

- You deleted a statement period, plan assignment, user, or user mapping associated with the statement.
- You changed a plan assignment’s effective dates in the Spiff user interface and the statement no longer applied to that date range.

**How:** Now, Spiff creates or deletes statements based on plan assignment changes made manually in the Spiff user interface, from a data import, or through the API. A nightly background job runs at approximately 11:00 PM Mountain Time (GMT-7) and creates or deletes statements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note To request a change to the scheduled time, contact Salesforce Customer Support.

See [Creating and Deleting Statements in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_create_delete.htm&release=264.0.0&type=5 "You don't manually create or delete statements in Salesforce Spiff. Instead, a nightly automated job creates and deletes statements based on changes in plan assignments, statement periods, user mappings, user records, and team automation.").