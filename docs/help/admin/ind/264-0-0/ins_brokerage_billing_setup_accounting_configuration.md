---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb3a70dca76818a010caa485ded8dafad12e9a14301e38f6ddcc7a90934f2e4e
title: Accounting Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_setup_accounting_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_accounting_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 667d182d8fca91486bb61a8c224b6b99d1014b9917736b93c69adae7ace150e3
description: Create accounting periods and assign legal entities to accounting periods. Accounting Periods define the time frames used for financial reporting and accounting activities, such as months, quarters, and fiscal years. These periods determine how and when invoices, and payments are entered into the transaction journal.
products:
  - Insurance
release: "264"
---
# Accounting Configuration

Create accounting periods and assign legal entities to accounting periods. Accounting Periods define the time frames used for financial reporting and accounting activities, such as months, quarters, and fiscal years. These periods determine how and when invoices, and payments are entered into the transaction journal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

It’s important to configure Accounting Periods and Legal Entity Accounting Periods before generating invoices. Once billing transactions are created and accounting rules are applied, the system automatically records journal entries. If accounting periods aren’t configured, this automation doesn’t occur.

## Create Accounting Periods

Accounting Periods represent standard financial time frames used across the organization and form the foundation of automated accounting.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

Agency Sync Brokerages, a global insurance brokerage with U.S. and U.K. legal entities, creates monthly and annual Accounting Periods to align with internal and external reporting cycles.

They create an Accounting Period for January 2026 with:

- Start Date: January 1, 2026
- End Date: January 31, 2026
- Financial Period: FY 2026–27

This structure is repeated for each month and fiscal year.

## Assign Legal Entities to Accounting Periods

After creating Accounting Periods, you associate them with specific legal entities by creating Legal Entity Accounting Period records. This association ensures that financial transactions are tracked and reported correctly for each legal entity.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

After creating Accounting Periods, you associate them with specific legal entities by creating Legal Entity Accounting Period records. This association ensures that financial transactions are tracked and reported correctly for each legal entity.

Agency Sync Brokerages creates a Legal Entity Accounting Period that links:

- The U.S. legal entity
- The January 1 to January 31 Accounting Period
- The FY 2026–27 financial period

Separate Legal Entity Accounting Periods are created for each legal entity and accounting period combination.

## Automated Transaction Association

Once Accounting Periods and Legal Entity Accounting Periods are in place, the system automatically assigns invoices, credit memos, payments etc,. to the correct legal entity accounting period. The assignment is based on:

- The legal entity on the transaction, such as on the invoice through Insurance Policy Billing Information.
- The transaction date.
- This automation supports accurate financial reporting and simplifies the accounting open and close process. At the end of each accounting period, Agency Sync Brokerages reviews and closes its accounting records. The accounting close process is described later in this document.