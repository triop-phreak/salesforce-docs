---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7897a0dcd44f94496816c21661ca08632ebfe570028e7953c62647e2b8f681a2
title: Understand Billing Suspensions and Target Date
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_understand_billing_suspensions_and_target_date.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_understand_billing_suspensions_and_target_date.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bad0615cd6c1fd2223898099dbb04eecee4952b8676d02e9e6dfb41e75b465e0
description: Learn how Billing evaluates suspensions when invoice runs and the Invoice Creation API use a target date or billing period count.
products:
  - Revenue Cloud
release: "264"
---
# Understand Billing Suspensions and Target Date

Learn how Billing evaluates suspensions when invoice runs and the Invoice Creation API use a target date or billing period count.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

## Deferred Charges

Suspending billing defers charges for the suspension period—it doesn’t waive them. Charges for the suspended period are billed when billing resumes or when a later invoice run uses a target date on or after the resumption date.

## Target Date and Suspensions

When a run uses a target date, Billing evaluates billing suspensions as of that date, not the run date. Backdating suspensions isn’t required to prevent charges during the suspension period. Invoicing depends on where the target date falls relative to the suspension window.

- Target date before the suspension starts: Invoicing proceeds as normal. The suspension has no effect yet.
- Target date falls within the suspension window: Billing doesn’t create billing period items or generate an invoice for the suspended billing periods, even if the run date is before the suspension starts. If a billing schedule falls partially in the suspension window, Billing creates billing period items and invoices for the periods before the suspension start date. Invoice run responses can report that the account or billing schedule group is suspended, if no billing periods fall before the suspension window.
- Target date falls on or after the resumption date: The invoice run bills all periods up through the target date, including previously deferred charges from the suspension period, in the same run. The suspension has no effect on those invoices because the target date is on or after the resumption date.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example You suspend billing for a monthly billing schedule group. The group’s next billing date is July 15, and the Billing Day of Month is 15. You set the suspension date to September 10 and the resumption date to September 30. On July 15, you send a request to the [Invoice Creation API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_create_invoices_from_billing_schedules.htm) with a target date of September 15.

Because the target date falls in the suspension window, Billing creates billing period items only for periods that end before the suspension starts—through August 15—and generates an invoice for those charges. The billing period item for the period that ends September 15 isn’t created because that period overlaps the suspension window.

Billing for September charges occurs when a later invoice run uses a target date on or after September 30, or when you cancel the suspension and run invoicing again.

## Billing Period Count and Suspensions

When an invoice run uses billing period count instead of a target date, Billing still evaluates suspension for each schedule separately. A suspended schedule isn’t invoiced for any period that falls in its suspension window.

What changes is which periods the run retrieves. A target date selects schedules up to a calendar date. Billing period count selects a fixed number of periods per schedule, so the period range can differ for schedules with different next billing dates.

## Multiple Suspensions

If more than one suspension applies to the same account or billing schedule group, Billing uses the earliest suspension start date.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Account Acme has a suspension from June 1 through June 15, and the related billing schedule group has a suspension from June 10 through June 30. Billing uses June 1 as the suspension start. An invoice run with a target date of June 12 doesn’t create billing period items for the suspended schedules.