---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91eb70569055110369c580502c6deaea89e3329ce51bb0176bb2e90a7e32eb29
title: "Example: Preview Projected Billing Charges"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_forecast_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_forecast_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60e06aef4299a3c434d43e022c848cd718cb47f2e78cb582db4540510a8c1bcb
description: Explore an example that shows how a billing team reviews subscription charges after an amendment and a cancellation.
products:
  - Revenue Cloud
release: "264"
---
# Example: Preview Projected Billing Charges

Explore an example that shows how a billing team reviews subscription charges after an amendment and a cancellation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

Acme Software Innovations provides these products to Growth Digital Marketing Pro.

- Analytics Platform, annual subscription, billed yearly at $12,000
- User Licenses, monthly subscription, billed monthly at $200
- Support Package, monthly subscription, billed monthly at $50

On April 1, 2026, Growth Digital Marketing Pro amends the order to add licenses, which increases the monthly user licenses charge from $200 to $300. On May 1, 2026, they cancel the support package.

The Acme billing team wants to review projected charges through September 1, 2026, and share the upcoming amounts with the account team before invoices are created. They create a billing forecast scheduler, set the target date to September 1, 2026, and run the forecast.

After the Forecast Batch Run completes, they open the Billing Forecast Console.

- Total forecasted billings shows the net projected amount for supported one-time and subscription charges through the target date.
- Recurring billing contribution shows the subscription amounts from Analytics Platform and User Licenses.
- Cancellation impact shows the reduction from the canceled Support Package.

The billing team uses the Billing Forecast Details section to review the forecasted invoice lines by billing period, charge type, and category. Amendment lines show the April license increase, and cancellation lines show the canceled Support Package. They share the projected charges with the account team so the customer knows what to expect.