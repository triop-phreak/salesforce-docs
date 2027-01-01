---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51880cd40969442248ef793dd098a6c50f4ccf89dec29d5b732b0f2fadf4d21f
title: Creating and Deleting Statements in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_statements_create_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_statements_create_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4201070c1beb6eb82460c66a29b1612bebeab2a4ed636182cd59a402c6074479
description: You don't manually create or delete statements in Salesforce Spiff. Instead, a nightly automated job creates and deletes statements based on changes in plan assignments, statement periods, user mappings, user records, and team automation.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Creating and Deleting Statements in Salesforce Spiff

You don't manually create or delete statements in Salesforce Spiff. Instead, a nightly automated job creates and deletes statements based on changes in plan assignments, statement periods, user mappings, user records, and team automation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Automated Job Cadence

The automated job that creates and deletes statements runs nightly at approximately 11:00 PM Mountain Time USA.

## Creating Statements

The nightly job creates a statement when you create or update a plan assignment manually, from a data import, or through the API.

The System Activity Log includes entries for created statements.

## Deleting Statements

The nightly job deletes an unfrozen statement when you make these changes manually, from a data import, or through the API.

- When you delete a statement period, plan assignment, user, or user mapping that’s associated with the statement, the nightly job deletes the statement.
- When you modify a plan assignment’s effective dates so that the statement no longer falls within the date range, the nightly job deletes the statement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note You can’t delete a frozen statement. Unfreeze the statement first. Similarly, you can’t delete a plan assignment associated with a frozen statement unless you unfreeze the statement first.

The System Activity Log includes entries for deleted statements.

#### See Also

- [Freezing and Unfreezing Statements](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_freeze.htm&release=264.0.0&type=5 "Freezing statements locks the commission statements and prevents future recalculations from affecting the shown amount or fields. You can freeze individual statements, bulk-freeze multiple statements, and set up automatic statement freezing.")
- [Bulk-Uploading Users, Plan and Team Assignments, Currency Rates, and Quotas](https://help.salesforce.com/s/articleView?id=sales.spiff_bulk_upload_management.htm&release=264.0.0&type=5 "Manage large updates to your users, plans, teams, currency rates, and quotas in Salesforce Spiff by bulk-uploading records in Mass Data Management.")
- [Company Settings Considerations for Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_company_settings_considerations.htm&release=264.0.0&type=5 "Keep a few considerations in mind when working with company settings for Salesforce Spiff.")