---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4417765aa7b2eaaf057855dd7c2aa2287a8123b6b1d70070a4c6331b92b75fb5
title: Sales Agreement Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_user_prodmetric_concept.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_user_prodmetric_concept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73a51d64486413f3825a1069ff23eee2b8d0eb85b3ab89adde2724978eb23419
description: Track the key quantity and revenue metrics for long-term business negotiations that matter to your company in sales agreements. You can view metrics for products and categories across all schedules on the Agreement Terms tab of a sales agreement. While some metrics are auto-calculated based on orders and contracts, you can specify values for others.
products:
  - Manufacturing
release: "264"
---
# Sales Agreement Metrics

Track the key quantity and revenue metrics for long-term business negotiations that matter to your company in sales agreements. You can view metrics for products and categories across all schedules on the Agreement Terms tab of a sales agreement. While some metrics are auto-calculated based on orders and contracts, you can specify values for others.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note Many of these metrics are aggregated across all schedules. Don't delete Sales Agreement Product Schedule records, because doing so can produce incorrect aggregated quantity, amount, and cost values.

## Price Metrics

  
| Metric | Description | Usage |
| --- | --- | --- |
| List Price | Price per unit of the product as specified in the price book you selected while creating the sales agreement. | The list price is derived from the price book. It can’t be edited for a sales agreement product. |
| Sales Price | Price per unit of the product at which you want to sell it to your customer. If you change the sales price for a specific schedule in Agreement Terms, it only changes for that schedule. | If you change the sales price for a specific schedule in a sales agreement’s terms, it only changes for that schedule. If you’re using the pricing features for Sales Agreements, the sales price is updated when you get the guidance price. |
| Discount Percentage | Discount that you want to offer on the sales price of the product. | If you change the discount for a specific schedule in Agreement Terms, it only changes for that schedule. |
| Cost Price | Cost of manufacturing one unit of the product. | Set up costs for products by using the cost book. Add the new Cost Price metric to a sales agreement to view the cost price of products. If you change the cost price for a specific schedule in Agreement Terms, it only changes for that schedule. |

## Amount Metrics

  
| Metric | Description | Usage |
| --- | --- | --- |
| Initial Planned Amount | Total amount of the product or product category that you initially plan to sell across the sales agreement term. This amount is equally distributed across all schedules when you save your changes. | If you change the planned amount for a specific schedule in Agreement Terms, it only changes for that schedule. This field is mandatory for a product category-based sales agreement. |
| Total Planned Amount | Aggregated value auto-calculated by adding the planned amount of the product across all schedules at a given time. | It dynamically changes based on the schedule-level changes in planned amounts. For a particular schedule, here’s how the planned amount is calculated: {(Planned Quantity for the Schedule X Sales Price for the schedule) X (1-Discount/100)} |
| Total Actual Amount | Total value auto-calculated by adding the actual amount of the product across all schedules at a given time. | It dynamically changes based on the schedule-level changes in actual amounts. Actual amounts can be either manually updated through an API update or derived from orders based on the configuration. Before a sales agreement is active, the actual amount of a product is zero. |
| Total Forecasted Amount | Accumulated value auto-calculated by adding the forecasted amount of the product across all schedules at a given time. | When you create the product, this value is zero. You can change it on the Agreement Terms tab. It dynamically changes based on the schedule-level changes in forecasted amounts. |

## Quantity Metrics

  
| Metric | Description | Usage |
| --- | --- | --- |
| Initial Total Quantity | Total quantity of the product that you initially plan to sell across the sales agreement term. | This quantity is equally distributed across all schedules when you save your changes. If you change the planned quantity for a specific schedule in Agreement Terms, it only changes for that schedule. This field is optional for a category-based sales agreement. |
| Total Planned Quantity | Aggregated value auto-calculated by adding the planned quantities of the product across all schedules at a given time. | When you create the product, this value is the same as the initial total quantity. It dynamically changes based on the schedule-level changes in planned quantities. |
| Total Actual Quantity | The total value auto-calculated by adding the actual quantities of the product across all schedules at a given time. | It dynamically changes based on the schedule-level changes in actual quantities. Actual quantities can be either manually updated through an API update or derived from orders based on the configuration. Before a sales agreement is active, the actual quantity of a product is zero. |
| Total Forecasted Quantity | Accumulated value auto-calculated by adding the forecasted quantities of the product across all schedules at a given time. | When you create the product, this value is the same as the initial total quantity. You can change it on the Agreement Terms tab. It dynamically changes based on the schedule-level changes in forecasted quantities. |

## Metrics in the Sales Agreement Terms Table

The data type of the metrics determines the values that you can store.

For metric values with decimals, you can specify the number of decimal places in the agreement terms table. Leading and trailing zeros are removed from the entered value.

#### See Also

- [Manage Metrics for Sales Agreements](https://help.salesforce.com/s/articleView?id=ind.sa_admin_create_metric_groups.htm&release=264.0.0&type=5 "Select the metrics that you want to show for sales agreements and group similar metrics. Select the quantity and revenue metrics that you want your key account managers to view in the sales agreements table for a sales agreement. Create metric groups to group similar metrics and help account managers view agreement terms for metrics in a group based on their business needs. Each group can contain up to 10 metrics.")
- [Create Custom Metrics for Sales Agreements](https://help.salesforce.com/s/articleView?id=ind.sa_admin_custommetriccreate_task.htm&release=264.0.0&type=5 "Account managers can use custom metrics to track performance indicators such as territory-based revenue, inventory levels, and average price. To create a custom metric, first create a custom number, currency, or formula field on the Sales Agreement Product and the Sales Agreement Product Schedule objects each. If the metric needs to be aggregated, use a Roll-Up Summary field on the Sales Agreement Product to summarize values from the corresponding field on the Sales Agreement Product Schedule. Then, map the custom field in the Sales Agreement Product to the custom field in the Sales Agreement Product Schedule. To help users view and use the custom metric in sales agreements, add the custom fields to the required page layouts.")