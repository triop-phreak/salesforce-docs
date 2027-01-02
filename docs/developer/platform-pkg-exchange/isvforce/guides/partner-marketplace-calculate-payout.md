---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7e805b1c887857f527c35c147300e18eed083d2ced5aad79bf1ff1dd0175d1d
title: Calculate Your Expected Payout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/partner-marketplace-calculate-payout.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/partner-marketplace-calculate-payout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 504ddc95523da2fab7c2dd6dfae02c8d322af9a7cf1965663d29a2b168e7cbb2
products:
  - AppExchange
---

# Calculate Your Expected Payout

To calculate your expected payout, look at the relationships between your order items, your products, and the related product catalog.

**Audience:** ISV Partners Using the Go-To-Market (GTM) App

1.  Identify the order items and their subtotals: Find each order item on the order and get the line item total. Line item total is the result of quantity x product unit price per month x contract length.

2.  Trace each item to its catalog (PPC): Every order item references a specific Partner Provision Product (PPP). Each PPP is mapped to a Partner Product Catalog (PPC) record in your PBO. Find and open the associated PPC records.

3.  Locate the revenue share percentage per item: On the PPC record for each item, find the Revenue Share Percentage field. This field indicates the revenue share percentage Salesforce retains for that specific product.

4.  Calculate the Salesforce revenue share per item: Multiply the individual order item's line item total by its specific revenue share percentage.

5.  Sum the total Salesforce revenue share: Add together the calculated revenue share amounts for all the items in the order.

6.  Calculate your expected payout: To find your expected payout, take your total order subtotal and subtract the total Salesforce revenue share calculated in the previous step.

**note:** Sales tax on the Salesforce revenue share itself is also deducted from your final payout based on your local tax jurisdiction. This information is available in the **Partner Revenue Tax** field on the Invoice record.

## Payout Example

Here is an example that shows how the expected payout is calculated for an order with a 12-month contract term, containing two different products.

Scenario:

- Contract Term: 12 months
- Product 1: 10 user licenses for Core App at $50/month each.
- Product 2: 1 license for Premium Add-On at $200/month.

1.  Identify the order items and their subtotals. In this example, Product 1 has a single item, Core App (or Item 1), with a quantity of 10. Product 2 also has a single item, Premium Add-On, with a quantity of one. After identifying those items, we find the line item total for each item.
    - Item 1 (Core App): 10 × $50 × 12 months = $6,000 (Line Item Total)
    - Item 2 (Premium Add-On): 1 × $200 × 12 months = $2,400 (Line Item Total)
    - (Total Order Subtotal = $8,400)

2.  Trace each item to its catalog (PPC).
    - Item 1 (Core App): references the Core App PPP, which maps to PPC A.
    - Item 2 (Premium Add-On): references the Premium Add-On PPP, which maps to PPC B.

3.  Locate the revenue share percentage per item by looking at the PPC records.
    - PPC A (Core App) has a revenue share percentage of 15%.
    - PPC B (Premium Add-On) has a revenue share percentage of 10%.

4.  Calculate the Salesforce revenue share per item by multiplying each line item total by its revenue share percentage.
    - Item 1 (Core App): $6,000 × 15% = $900 revenue share
    - Item 2 (Premium Add-On): $2,400 × 10% = $240 revenue share

5.  Sum the total Salesforce revenue share by adding the calculated revenue share amounts for all items.

    $900 + $240 = $1,140 total Salesforce revenue share

6.  Calculate Your Expected Payout by subtracting the total Salesforce revenue share from your total order subtotal.

    $8,400 (Total Order Subtotal) - $1,140 (Total Salesforce Revenue Share) = $7,260 Expected Payout

**note:** - A sales tax on the Salesforce revenue share itself will also be deducted from your final payout based on your local tax jurisdiction. This information will be available in the “Partner Revenue Tax” field in the Invoice object after the invoice record is created.
- If a floor price is set on your PPC, it acts as a minimum revenue share. If the calculated revenue share per unit per month falls below this amount, the floor price will be applied instead.
