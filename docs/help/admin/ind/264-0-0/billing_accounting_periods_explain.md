---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23730c40f79a6daf3476a1eef50d4a5da62e9f51846708bd8fa069e0ad2a7e42
title: What are Accounting Periods?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_accounting_periods_explain.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_accounting_periods_explain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69528f13a040cd5cb072f28442a29a21d6def75a6f9f2dda39f5709e971ede41
description: An accounting period is a specific time frame for which a company prepares its financial statements. For example, a month, quarter, or an year. It's a fundamental concept in accounting, as it dictates how and when revenue and expenses are recognized. Define start and end dates on the accounting periods to prevent overlaps or gaps and maintain a clean financial record for auditing purposes.
products:
  - Revenue Cloud
release: "264"
---
# What are Accounting Periods?

An accounting period is a specific time frame for which a company prepares its financial statements. For example, a month, quarter, or an year. It's a fundamental concept in accounting, as it dictates how and when revenue and expenses are recognized. Define start and end dates on the accounting periods to prevent overlaps or gaps and maintain a clean financial record for auditing purposes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

## What are Legal Entity Accounting Periods?

While accounting periods define the overall timeframes, legal entity accounting periods represent the accounting period a legal entity uses for accounting.

- Granular Reporting: Enables precise financial reporting tailored to the unique operational and legal requirements of each individual legal entity within your organization.
- Transaction Assignment: Ensures that every billing transaction is directly tied to a specific legal entity and its corresponding legal entity accounting period. This ensures that a transaction initiated by a legal entity is recorded against that specific entity's books for a specific period.

## Example: Streamlining Financial Closes for a Global Company

Imagine Innovate Solutions Corp., a global SaaS company with US, EU, and APAC legal entities, which struggled with manual financial closes, processing thousands of monthly billing transactions like invoices and payments. This led to extended monthly closes and audit challenges.

By using Revenue Cloud's accounting period features, Innovate Solutions creates required records to automate their process:

- Creating Accounting Periods: Innovate Solutions defines monthly, quarterly, and annual accounting periods to align with internal and external reporting cycles. For example, they create an Accounting Period for Q1 2027 with the start date as January 1, 2027, the end date as March 31, 2027, and the financial period as FY 2027.
- Assigning Legal Entities to Accounting Periods: They assign specific legal entity to an accounting period for each subsidiary. For example, a Legal Entity Accounting Period record is created for Innovate Solutions EU - Jan 2027 linking to the Innovate Solutions EU legal entity and the Jan 2027 accounting period.
- Automated Transaction Association: As new invoices, credit memos, and payments are processed, the system automatically assigned them to the correct legal entity accounting period based on the transaction's legal entity and effective date.

At the end of each month, Innovate Solutions Corp finalize and close their accounting records. See[Example: Streamlining Accounting Period Closure](https://help.salesforce.com/s/articleView?id=ind.billing_legal_entity_accounting_period_closure_importance.htm&release=264.0.0&type=5).

#### See Also

- [Legal Entity Accounting Periods Closure and Reopening](https://help.salesforce.com/s/articleView?id=ind.billing_legal_entity_accounting_periods_close_and_reopen.htm&release=264.0.0&type=5 "Close legal entity accounting periods and accounting periods after their duration ends to maintain data integrity. Reopen legal entity accounting periods to reconcile receivable transactions.")