---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4672013d45e54ac71686b0ee6d66ba5c2411d495f642496ebfe043990b96e6dc
title: Understand Billing Schedule Groups and Billing Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_schedule_groups_and_billing_schedules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_schedule_groups_and_billing_schedules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e62629d92bbef9260c2bdeecb04f6e904cbc4da39e308c213d3719d83221cf7a
description: Billing Schedule Groups and Billing Schedules define how policy charges are billed over time after transactions are sent to billing. These records translate transaction detail data into time-based billing structures that control invoice creation.
products:
  - Insurance
release: "264"
---
# Understand Billing Schedule Groups and Billing Schedules

Billing Schedule Groups and Billing Schedules define how policy charges are billed over time after transactions are sent to billing. These records translate transaction detail data into time-based billing structures that control invoice creation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

**Billing Schedule Groups**

A Billing Schedule Group represents a single billable charge, typically created at the coverage level. It tracks the billing state for that charge, including how much has been billed and how much remains pending. Billing Schedule Groups use a sliding-window model in which only the current installment is eligible for invoicing, while future installments remain pending. The window advances only when an invoice is posted, which helps prevent unnecessary future invoices when policy changes may still occur.

**Billing Schedules**

Billing Schedules exist within a Billing Schedule Group and represent individual billing installments. Each billing schedule defines the start date, end date, and billing date for one billing period. Billing schedules reference the Insurance Policy Transaction and Transaction Detail records from which they originate and provide the information required to create invoice lines.

**How They Work Together**

Together, Billing Schedule Groups and Billing Schedules ensure that billing operates on individual charge data rather than aggregated policy amounts. Invoices are generated from billing schedules one installment at a time, using the configuration defined on the policy. These records are required for Agency Billing as they consume transaction detail records, control invoice timing, and serve as the source for invoice preview and generation.