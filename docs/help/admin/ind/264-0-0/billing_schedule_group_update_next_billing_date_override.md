---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f75d28646fb65fe676744d512f83777fe09f9745e5f3ba269f74e9de78cf191b
title: Next Billing Date Override
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_schedule_group_update_next_billing_date_override.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_schedule_group_update_next_billing_date_override.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1a453adca8b67aafbfac1e2d536b93cb7ecd55350d56914e861c6014ec4a8b2
description: The next billing date override overrides the next billing dates of all the billing schedules.
products:
  - Revenue Cloud
release: "264"
---
# Next Billing Date Override

The next billing date override overrides the next billing dates of all the billing schedules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

## Eligibility Conditions for Updating Next Billing Date Override

The next billing date override can be updated only if these conditions are met:

- The billing term unit of the billing schedule can't be Milestone Plan.
- The status of the related billing schedules must be Ready for Invoicing.
- The status of all the billing schedules related to the billing schedule group can't be Completely Billed.
- The next billing date override must be greater than the current date, and between the effective next billing date and end date of the billing schedule group.

## Updating Next Billing Date Override

When the next billing date override is updated, it results in these changes:

- To generate invoices for the related billing schedules, billing schedule groups that have the next billing date override before the target date are considered.
- Invoices are generated on the next billing date override instead of the next billing date of the related billing schedules. The invoice is generated for the charge period between the original next charge date and the next billing date override.
- The next billing date override is used only once for generating invoices. It’s removed after the invoices are generated.

For example, the current month is April and a billing schedule group has these values:

- Billing Type: Advance
- Bill Day of Month: 15
- Next Billing Date Override: 04/20/2025

The related billing schedules have these values:

- Next Billing Date: 04/15/2025
- Next Charge Date: 04/15/2025

When a target date that's on or after 04/20/2025 is specified for generating invoices, invoices are generated for these billing schedules. After the invoices are generated, the Next Billing Date Override value is removed.