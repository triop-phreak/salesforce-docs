---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b1a374689edf4ed462f29ffc10180badee3df5cfed2a912ff26a60700563fc0
title: Interpret Commerce Analytics Dashboards and Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_interpret_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_interpret_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63518f72f08589b8a643f815d02bae6315bb1bdbe2035fe37e944209eb6f6c27
description: Commerce Analytics provides preconfigured dashboards composed of Lightning reports. To monitor key metrics for your B2B Commerce stores, use the Business Overview Dashboard. For details about your store’s payment processing, promotional effectiveness, and overall financial well-being, use the Commerce Payments, Promotions, and Finance dashboards. To get insights into order volume, fulfillment efficiency, returns, and refunds, use the Commerce Orders Dashboard.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Interpret Commerce Analytics Dashboards and Reports

Commerce Analytics provides preconfigured dashboards composed of Lightning reports. To monitor key metrics for your B2B Commerce stores, use the Business Overview Dashboard. For details about your store’s payment processing, promotional effectiveness, and overall financial well-being, use the Commerce Payments, Promotions, and Finance dashboards. To get insights into order volume, fulfillment efficiency, returns, and refunds, use the Commerce Orders Dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Business Overview Dashboard

The Business Overview Dashboard includes these reports.

The default currency is USD. If your store uses multiple currencies, a conversion is applied to aggregate the calculations.

 
| Report Name | Description |
| --- | --- |
| Total Orders | The total number of orders placed in your store or stores. Use the Total Orders report to track sales trends by charting the metric over different time periods. |
| Order Funnel | The percentage of carts converted from cart, to checkout, to order in your store or stores. |
| Average Order Value (AOV) | The average value of orders placed by customers in your store or stores. Order value excludes the cost of tax and shipping. Use the AOV and Total Order Value reports to assess your customers’ spending habits over time. |
| Total Order Value | The total value of all orders placed in your store or stores. Order value excludes the cost of tax and shipping. |
| Total Number of Customers | The total number of customers for your store or stores over time. The number is calculated as the count of unique customer IDs from purchases within the specified timeframe. |
| Order Conversion Rate | The percentage of carts converted to orders in your store or stores. Use the Order Conversion Rate and Cart Conversion Funnel to identify opportunities for improving the checkout process. |
| Top Categories Sold | The most popular product categories by number of orders. |
| Top Products Sold | The most popular products by number of orders. |
| Top Promotions by Orders | The promotions applied to the most orders. This calculation includes both manual and automatic promotions. Automatic promotions apply to all eligible carts. Manual promotions require a coupon code that the customer enters. |
| Top Coupons by Orders | The coupons applied to the most orders. This calculation includes only manual promotions. |

## Commerce Payments Dashboard

The Commerce Payments Dashboard includes these reports.

The default currency is USD. If your store uses multiple currencies, a conversion is applied to aggregate the calculations.

 
| Report Name | Description |
| --- | --- |
| Payment by Status | The current state of your transactions (for example, Authorized, Refunded, or Canceled). |
| Payment Authorization Amount | The total value of all authorized payments. |
| Payment Capture Amount | The total value of all captured payments. |
| Payment Refund Amount | The total value of all refunded payments. |
| Payment Authorization by Gateway | Monitor the success rate of payment authorizations for each payment gateway. |
| Payment Capture by Gateway | Track how customers use specific payment gateways to initiate purchases. |
| Payment Transaction by Store | The payment transactions across your different stores. |

## Commerce Finance Dashboard

The Commerce Finance Dashboard includes these reports.

The default currency is USD. If your store uses multiple currencies, a conversion is applied to aggregate the calculations.

 
| Report Name | Description |
| --- | --- |
| Gross Sales | The total value of all your sales before subtracting discounts, taxes, or shipping costs. |
| Discounts | The total amount deducted from your gross sales price due to line-item discounts and cart-wide discounts. |
| Net Sales | The total value of your gross sales after deducting the discounts. |
| Taxes | The total value of taxes associated with the sales. |
| Total Sales Over Time | The total value of sales over time. |
| Breakdown of Total Sales | A comprehensive view of your gross sales, discounts, taxes, returns, and shipping in a stacked format. |
| Breakdown of Net Sales | A comprehensive view of your net sales in a stacked format. |

## Commerce Promotions Dashboard

The Commerce Promotions Dashboard includes these reports.

The default currency is USD. If your store uses multiple currencies, a conversion is applied to aggregate the calculations.

 
| Report Name | Description |
| --- | --- |
| Net Sales with Promotions and Coupons | The net revenue generated from orders placed using any type of promotion or coupon. |
| Net Sales without Promotions and Coupons | The net revenue generated from orders placed without using a promotion or coupon. |
| Coupon Usage Details | Details of coupon redemptions. |
| Taxes | The total value of taxes associated with the sales. |
| Total Sales Over Time | The total value of sales over time. |
| Breakdown of Total Sales | A comprehensive view of your gross sales, discounts, taxes, returns, and shipping in a stacked format. |
| Breakdown of Net Sales | A comprehensive view of your net sales in a stacked format. |

## Commerce Orders Dashboard

The Commerce Orders Dashboard includes these reports.

The default currency is USD. If your store uses multiple currencies, a conversion is applied to aggregate the calculations.

 
| Report Name | Description |
| --- | --- |
| Total Orders | The total number of orders placed during the selected period. |
| Total Orders Amount | The total value of orders placed, excluding taxes and shipping costs. |
| Total Quantities Returned | The total number of items returned during the selected period. |
| Total Returns Amount | The total value of returned orders, excluding taxes and shipping costs. |
| Fulfillment Order Status | A chart displaying the order fulfillment status, tracking pending, and completed orders. |
| Cancellation Rate by Time | A line chart tracking the cancellation trends over time. |
| Return Rate by Time | A line chart showing the return rates over time, identifying periods of higher return activity. |
| Returns by Reason | A chart categorizing return reasons to help identify common issues. |
| Return by Product | A detailed report showing the product name, SKU, order quantity, return quantity, and return rate. |
| Discounts by Reason | A report analyzing discounts offered as appeasements, helping you analyze discount strategies. |

#### See Also

- [Set Up Commerce Analytics Dashboards and Reports](https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_analytics.htm&release=264.0.0&type=5 "Use the Commerce Analytics dashboards to monitor business performance in B2B stores.")