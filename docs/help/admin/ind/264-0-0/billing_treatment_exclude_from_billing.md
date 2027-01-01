---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bffafc83a5b780ad44c38602d9c8f56958b765a246d2fe3a7a93a9146ff9f03
title: Understand Exclude From Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_treatment_exclude_from_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_treatment_exclude_from_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96cb78f60fc2ce5bd86511137f146654b0eda257db749e957772c9aeae39c1ae
description: When you set Exclude From Billing on a billing treatment value to Yes, the system skips creating billing schedules, billing schedule groups, and invoices for order items that aren’t ready for billing. Instead of delaying the entire order, you can exclude specific order items and continue processing the rest. When the excluded order items are ready, set Exclude From Billing to No, or assign a billable treatment to the order item, and then reprocess the order so the system reevaluates the items.
products:
  - Revenue Cloud
release: "264"
---
# Understand Exclude From Billing

When you set Exclude From Billing on a billing treatment value to Yes, the system skips creating billing schedules, billing schedule groups, and invoices for order items that aren’t ready for billing. Instead of delaying the entire order, you can exclude specific order items and continue processing the rest. When the excluded order items are ready, set Exclude From Billing to No, or assign a billable treatment to the order item, and then reprocess the order so the system reevaluates the items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

Here’s how Exclude From Billing applies to various billing scenarios:

New Sales and Amendments, Renewals, and Cancellations: If you exclude a new sale order item from billing, the system also excludes its related amendment, renewal, or cancellation. The system doesn’t create billing schedules or invoices for those records. If you don’t exclude the related amendment, renewal, or cancellation, the system returns an error because the system can’t find a billing schedule for the original new sale. If the system already processed the new sale, excluding a related amendment, renewal, or cancellation has no effect. The system continues to include that related order item.

Product Bundles: For product bundles where the parent product’s billing treatment has Exclude From Billing set to Yes and child products have it set to No, the system creates billing schedules for the child products only. This behavior applies to new sales and to amendments, renewals, and cancellations.

Ramp Deals: Because multiple segments can be included in ramp deals, the system doesn’t bill or invoice any excluded segment. If you amend a non-billable ramp segment to billable, make sure that the billing reference on the amended order item points to the correct original order item so that billing schedules stay consistent.

Usage-Based Products: For usage-based products, when the order item is excluded from billing, no billing schedule groups or billing schedules are created regardless of the binding type.

To configure this value when you create a treatment, see [Create Billing Treatments](https://help.salesforce.com/s/articleView?id=ind.billing_policies_and_treatments_create.htm&release=264.0.0&type=5 "Define billing policies, treatments, and treatment items to generate invoices that suit your sales models.").