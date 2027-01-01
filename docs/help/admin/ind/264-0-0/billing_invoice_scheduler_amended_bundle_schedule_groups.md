---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f55ac36e42a60f82a626d1d8769df19ceeca763c53d0750a72e7af50177f62c0
title: Generated Invoice Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_invoice_scheduler_amended_bundle_schedule_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_invoice_scheduler_amended_bundle_schedule_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebb5f53b925fff87c43aea32b6b79fd74ca15ab5a7ec889d0fc01b4082dc5913
description: View the relationship between invoice lines in invoice line bundles generated for billing schedule group bundles. For amended billing schedules, eliminate manual calculations by automatically generating consolidated invoices. The amounts on invoice lines that are generated for amended, canceled, and renewed assets are matched to the corresponding billing schedule amounts, ensuring accuracy. The invoice lines generated for usage resources contain the consumed quantity and the applied overage charges. The invoice lines generated for orders with quantities in decimals inherit the same quantity and unit of measure.
products:
  - Revenue Cloud
release: "264"
---
# Generated Invoice Details

View the relationship between invoice lines in invoice line bundles generated for billing schedule group bundles. For amended billing schedules, eliminate manual calculations by automatically generating consolidated invoices. The amounts on invoice lines that are generated for amended, canceled, and renewed assets are matched to the corresponding billing schedule amounts, ensuring accuracy. The invoice lines generated for usage resources contain the consumed quantity and the applied overage charges. The invoice lines generated for orders with quantities in decimals inherit the same quantity and unit of measure.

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
            <p>This feature is available with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the <span>Revenue Cloud</span> Advanced license or the <span>Revenue Cloud</span> Billing
                license</a>.</p>
            <p style="margin-bottom:0;">The Usage Management feature is available only with the <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the <span>Revenue Cloud</span> Billing license</a>. Contact your Salesforce
              account executive for more information.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Invoices for Amended, Renewed, or Canceled Assets

If there are billing schedules for amended, renewed, canceled assets, invoice lines are created for the same positive or negative amounts as those of the billing schedules.

## Single Invoice Line for Amended Billing Schedules

When an asset is amended and the related amendment order is activated, amended billing schedule groups are generated. When you generate an invoice for an amended billing schedule, the details of the original and the amended order product are automatically consolidated into a single invoice line. The criteria to generate a consolidated invoice line is that the original and amended order product must have the same Billing Period Start Date and Billing Period End Date. The Has Multiple Items field of the amended Invoice Line record indicates if there are multiple billing period items for the invoice. If there are multiple billing period items, they appear on the Billing Period Items related list.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example If an asset priced at $5 per unit is amended by adding five units to an existing ten units, then the consolidated invoice line reflects a total of 15 units at a Charge Amount of $75.

## Invoices for Usage-Based Products

For usage-based charge types, invoice lines for usage resources include details about the total consumed quantity, any overage quantity, and applicable overage charges. Usage-based products are invoiced when the liable summary, usage entitlement bucket, and usage entitlement account share the same grant binding target.

See [Track Product Usage and Consumption in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.um_usage_management.htm&language=en_US).

## Quantity and Unit of Measure for Invoice Lines

Invoice lines inherit their quantity and unit of measure from the related billing schedules’ quantity and unit of measure. An invoice line’s quantity is rounded off based on the scale and rounding method of the quantity’s unit of measure.

See [Generated Billing Schedule Details](https://help.salesforce.com/s/articleView?id=ind.billing_view_billing_sched_group.htm&language=en_US).

## Invoice Line Bundles for Billing Schedule Group Bundles

When an invoice run processes a billing schedule group bundle, the corresponding invoice line bundles are generated. These invoice line bundles are displayed hierarchically in the Invoice Lines related lists of the Invoice record, distinguishing related and independent products.

- All the invoice lines related to an invoice line bundle appear in the Associated Invoice Lines (1) related list of the Invoice Line Bundle record.
- The invoice line bundle related to an invoice line appears in the Main Invoice Lines (2) related list of the Invoice Line record.
    
    ![Main and Associated Invoice Lines](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_invoice_main_associated.png)

If the line amount of invoice lines in a bundle is zero, the parent invoice line shows the total line amount for the entire bundle.

![Invoice Line Bundle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_invoice_line_bundle.png)

## Invoice Line Bundles with Different Billing Frequencies

When a child product in a bundle has a different billing frequency than the parent product, the invoice reflects each billing period separately. This means a single child invoice line can span multiple parent invoice lines — one for each billing period within the child's billing term.

To consistently identify the parent, the child invoice line is associated with the parent invoice line from the earliest billing period in its span.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

Consider a bundle where the parent product is billed monthly and the child product is billed quarterly:

- Quantum Bit Subscription Pro — $120/month (parent)
- Data Storage — $50/quarter (child)

When an invoice is generated for Q4 2026, the following invoice lines are created:

Invoice lines generated for Q4 2026    
| Product | Billing Period | Quantity | Amount |
| --- | --- | --- | --- |
| Quantum Bit Subscription Pro | Oct 1, 2026 – Oct 31, 2026 | 1 | $120 |
| Data Storage | Oct 1, 2026 – Dec 31, 2026 | 1 | $50 |
| Quantum Bit Subscription Pro | Nov 1, 2026 – Nov 30, 2026 | 1 | $120 |
| Quantum Bit Subscription Pro | Dec 1, 2026 – Dec 31, 2026 | 1 | $120 |

Since the parent product is billed monthly, it generates three separate invoice lines: one each for October, November, and December. The child product, billed quarterly, generates a single invoice line covering the entire quarter, October through December.

Because the Data Storage invoice line spans all three months, it overlaps with all three parent invoice lines. In this case, the October invoice line, the earliest billing period, is displayed as the associated parent invoice line.