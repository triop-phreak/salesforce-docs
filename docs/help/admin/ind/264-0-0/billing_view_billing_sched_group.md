---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8f0241db2eec2764be68e1c93f199ef6b1bf904a56ddd181dec0df72a4c07b8
title: Generated Billing Schedule Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_view_billing_sched_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_view_billing_sched_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e47ae07133ea1a33765523cb9e874b5cb09c4c96e3890532a766faa03344b9ae
description: View all the key billing schedule and invoice details in the Billing Schedule Group records.
products:
  - Revenue Cloud
release: "264"
---
# Generated Billing Schedule Details

View all the key billing schedule and invoice details in the Billing Schedule Group records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
            with <span>Revenue Cloud</span></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>This feature is available with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the <span>Revenue Cloud</span> Advanced license or the <span>Revenue Cloud</span> Billing license</a>.</p>
            <p style="margin-bottom:0;">The Usage Management feature is only available with the <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the <span>Revenue Cloud</span> Billing license</a>. Contact your
              Salesforce account executive for more information.</p>
          </td>

        </tr>
      </tbody>
    </table>

From the App Launcher, find and select **Billing**, and then click **Billing Schedule Groups**. Open any Billing Schedule Group record to view all the required details.

## Asset of the Billing Schedule Group

The asset related to the order for which the billing schedule group is created appears on the Asset field of the Billing Schedule Group record.

## Billing Schedule Timeline

The Billing Schedule Details component shows the billing schedules in a billing schedule group, including summary metrics, a visual timeline of start and end dates, and billing period details. Billing operations teams use the timeline to evaluate billing outcomes. Sales teams use it to demonstrate complex billing.

When the component is on the Billing Schedule Group page, a timeline of the group’s billing schedules appears beneath these summary metrics.

- Total Billing Schedules
- Total Amendments
- Percentage Billed
- Total Billed Amount
- Total Pending Amount

By default, the timeline spans from the earliest start date to the latest end date. For evergreen billing schedules, the range extends 12 months past the latest date. Each row represents a billing schedule. The bar spans the billing schedule’s start and end dates, and its color reflects the billing schedule’s state.

- Active
- Suspended
- Canceled
- Evergreen

Next to each schedule’s name, a tag shows its category, such as Original, Renewal, Amendment, or Cancellation, along with its quantity. The end of each bar shows the billing period amount and the billing frequency, such as / Month or / Annual. One-time billing schedules show (One-Time). Milestone plans show the amount followed by (Milestone Plan). Click the expand icon on a row to view these details.

- **Billing amount details:** Total amount, billed amount, pending amount, period amount, quantity, unit price, and net unit price.
- **Billing date details:** Start date, end date, next billing date, billing type, billing method, billing term, and billing term unit.
- **Billing progress:** Shown as a percentage.

To change the timeline date range, click the **Set Date Range** icon, enter a start date and an end date, and then click **Apply**. This filter doesn’t change the summary metrics. Click a billing schedule’s name to open its record.

To add the component to a Billing Schedule Group page, see [Add the Billing Schedule Details Component to a Group Page](https://help.salesforce.com/s/articleView?id=ind.billing_schedule_details_component.htm&release=264.0.0&type=5 "Give billing operations and sales teams a timeline and summary metrics on the Billing Schedule Group page. In Lightning App Builder, drag Billing Schedule Details onto the page, then save and activate the page.").

![Billing Schedule Details component with summary metrics and a color-coded timeline.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_schedule_group_record_billing_schedule_timeline.png)

## Billing Schedules for Original, Amended, Renewed, and Canceled Assets

The Billing Schedules related list of a Billing Schedule Group record shows all the billing schedules for original, amended, canceled, and renewed assets. The Billing Schedules tab also shows the same billing schedules with additional details that help you identify and differentiate between them easily.

The billing schedules for original, amended, renewed, or canceled assets are created with the corresponding category.

- The billing schedules created for amended or canceled assets have a reference to the original billing schedule that they’re related to.
- When you cancel an asset, the cancellation date is populated for all the billing schedules that are related to the billing schedule group for the asset.

![Billing Schedules tab on the Billing Schedule Group record page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_schedule_group_record_billing_schedule_tab.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

These examples illustrate the process of how amending and canceling assets affect the creation of billing schedules.

Asset Amendment Scenario: SmartBytes is a large enterprise company that uses Revenue Cloud. One of its longstanding customers, Greenfield Enterprises, wants to purchase 10 more SmartBytes’ DocuCraft software licenses to cater to a rising employee demand. SmartBytes’ sales operations representative amends Greenfield Enterprises’ existing asset for DocuCraft software licenses to include 10 more licenses. On amending the asset, an amendment quote is created. The sales representative then creates an order for the amendment quote and activates it. On activating the order, a billing schedule is created for 10 licenses with Amendment as the category. The billing schedule is also linked to the billing schedule created for the initial asset.

Asset Cancellation Scenario: One of SmartBytes customers, TechCore Solutions, wants to cancel their ongoing order for DocuCraft software. SmartBytes’ sales operations representative cancels TechCore Solutions’ existing asset for DocuCraft software licenses. On canceling the asset, a cancellation quote is created. The sales representative then creates an order for the cancellation quote and activates it. On activating the order, a billing schedule is created with Cancellation as the category. The billing schedule is also linked to the billing schedule created for the initial asset.

## Billing Schedules for Orders and Quotes With Future-Dated Changes

Billing automatically generates billing schedules when termed products are amended or renewed before or after future-dated orders or quotes. Any future-dated renewals on one-time and evergreen products are considered as amendments on the associated orders or quotes.

When you cancel an asset before or after the start of a future-dated amendment, Billing automatically generates billing schedules to reflect the correct quantity across different time periods.

When a future-dated amendment, renewal, or cancellation is rolled back before it takes effect, Billing doesn’t modify existing billing schedules. Instead, Billing creates compensating adjustment billing schedules that offset the impact of the rolled-back change. The original billing schedules are retained for historical accuracy, ensuring that future billing reflects the correct amounts and periods while preserving a complete audit trail.

## Billing Schedules for Early Renewals That Supersede Active Renewals or Future-Dated Orders

When an early renewal supersedes an active renewal or a future-dated order, Billing automatically detects the overlap, cancels the billing schedule for the superseded period, and creates a new billing schedule for the early renewal to prevent double-charging the customer for the overlapping period.

You can supersede active renewals or future-dated orders with an early renewal for termed, evergreen, and bundle products, but not for usage-based or ramped products. For evergreen products, Billing treats an early renewal as an amendment.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example This scenario demonstrates how billing schedules are created when an early renewal cancels and replaces an existing renewal's billing schedules.

Acme Software Innovations Inc. sells an analytics platform to their customer, Cloudline Software, under an active contract for 100 units for the January 1, 2026–December 31, 2026 period, with an active renewal contract for the January 1, 2027–December 31, 2027 period.

Acme's Billing Admin creates these billing schedules.

Billing Schedule 1

- Product: Analytics platform
- Quantity: 100
- Base Contract Period: January 1, 2026–December 31, 2026

Billing Schedule 2

- Product: Analytics platform
- Quantity: 100
- Renewal Period: January 1, 2027–December 31, 2027

Before the renewal period begins, Cloudline Software negotiates an early renewal with Acme for a new term period of November 1, 2026–October 31, 2027, increasing the subscription from 100 to 150 units.

The early renewal's start date is on November 1, 2026, which falls before the original renewal's start date of January 1, 2027, and overlaps the still active base contract. Acme's Billing Admin creates these billing schedules for the early renewed order.

Cancellation Billing Schedule 3

- Product: Analytics platform
- Quantity: 100
- Period: November 1, 2026–December 31, 2026

Cancellation Billing Schedule 4

- Product: Analytics platform
- Quantity: 100
- Period: January 1, 2027–December 31, 2027

New Billing Schedule

- Product: Analytics platform
- Quantity: 150
- Period: November 1, 2026–October 31, 2027

## Billing Schedules for Usage-Based Products

For usage-based products and add-on packs, billing schedules are ready for invoicing when the rated usage and overage charges are calculated.

See [Track Product Usage and Consumption in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.um_usage_management.htm&language=en_US).

## Billing Schedules for Ramped Products

For ramped products, Billing automatically creates a billing schedule group for the asset and individual billing schedules for each ramp segment.

## Billing Schedules for Price Changes

For evergreen, one-time, and termed products, Billing automatically generates billing schedules whenever a discount amount or discount percentage is applied on the associated quote or order.

## Billing Schedules for Swapped Products

For evergreen, one-time, bundled, and termed products, Billing automatically generates billing schedules for the swapped in and swapped out products during various swap scenarios including and not limited to.

- Swap from an evergreen to termed, termed to one-time, or one-time to evergreen product
- Swap a bundled product with one or more single products
- Swap products during the middle of a billing period
- Swap products with different billing frequencies
- Swap partial quantities of the same product

## Billing Schedules for Updated Subscription End Dates

When a customer changes the end date of a subscription for an order, the related billing schedules are automatically updated to reflect the new service period. Billing regenerates billing schedules during amendments to ensure billing periods are accurate.

## Billing Schedules for Billing Milestone Plans

When a billing treatment is configured for milestone-based billing, Billing creates a billing milestone plan and links it to the billing schedule. Billing generates the invoice lines based on the configured milestones.

## Main and Associated Billing Schedule Groups

In an order, related products are grouped in a bundle. These order bundles are displayed in a hierarchy to highlight the difference between related and independent products of the order. When billing schedule groups are created for bundled products of an order, billing schedule groups are created for the root bundle product and for each child product. Each order bundle corresponds to a billing schedule bundle.

On the Billing Schedule Group record that’s created for a root bundle product, the billing schedule groups that are created for the child products appear in the Associated Billing Schedule Group related list.

![Associated Billing Schedule Group related list on the Billing Schedule Group record page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_schedule_group_record_associated_billing_schedule_group_related_list.png)

On the Billing Schedule Group record that’s created for a child product, the billing schedule group that's created for the root bundle product appears in the Main Billing Schedule Group related list.

![Main Billing Schedule Group related list on the Billing Schedule Group record page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_schedule_group_record_main_billing_schedule_group_related_list.png)

## Billing History Tab

The Billing History tab shows all the billing period items, billing milestone plan items, invoice lines, and revenue transaction error logs that are related to the billing schedule group.

- View the related billing period items to track the billing schedules that were processed and the expected amount to be billed for an invoice.
- View all the billing milestone plan items for the product to understand the status of the project milestones and the milestone amount.
- View all the invoice lines that are generated for the product.
- Troubleshoot invoice batch run errors by accessing all the revenue transaction error logs for a billing schedule group in a single place.

![Billing History tab on the Billing Schedule Group record page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_schedule_group_record_billing_history_tab.png)

## Preview Invoices Tab

You can generate up to two invoice previews for the billing schedule group. The billing schedule group’s effective next billing date is preselected as the start date for the invoice preview.

See [Generate Invoice Previews for Billing Schedule Groups](https://help.salesforce.com/s/articleView?id=ind.billing_preview_invoice.htm&release=264.0.0&type=5 "Generate invoice previews without generating an actual invoice and then generate PDF documents for the invoice previews. Share the PDF documents with your customers to reduce billing disputes.").

![Preview Invoices tab on the Billing Schedule Group record page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_schedule_group_record_preview_invoices_tab.png)

## Relationships Graph

In addition to the Related tab, the Relationships Actionable Relationship Center (ARC) graph also shows the associated and main billing schedule groups. If the billing schedule group is for a usage-based product, the graph also shows the billing schedule groups for the valid product usage grants of the same product.

![The Relationships Actionable Relationship Center (ARC) graph on the Billing Schedule Group record page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_schedule_group_record_relationships_arc_graph.png)

## Quantity and Unit of Measure

Billing schedules inherit their quantity and unit of measure from the related order products’ quantity and unit of measure. A billing schedule’s quantity is rounded off based on the scale and rounding method of its unit of measure.

See [View and Edit Orders in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.qocal_view_and_edit_orders.htm&language=en_US) and [Decimal Quantity Support in Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_decimal_quantity_support_in_product_catalog_management.htm&language=en_US).

## Start and End Dates

Billing prioritizes the start and end dates found on Quote Line Detail and Order Item Detail records. If no dates are specified on the detail records, then Billing uses the dates from the parent order or quote item.