---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3202fd83f9a374528606ffcc42e93da0d46e60a77bd30ffbc5454aefcba2eefc
title: Home Embedded Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_comms_bus_home.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_comms_bus_home.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4b4ef4dd46e31d7dfbb8dd9f1a66d2bfa07a4e11045518ca8ed347dfae8e138
description: The Home Embedded dashboard helps you stay on top of the details of your communications sales processes. The app brings insights to these processes with a comprehensive dashboard that shows details about opportunities, quotes, and orders.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Home Embedded Dashboard

The Home Embedded dashboard helps you stay on top of the details of your communications sales processes. The app brings insights to these processes with a comprehensive dashboard that shows details about opportunities, quotes, and orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Developer edition and for an extra cost in Enterprise, Performance, and Unlimited editions.</td></tr></tbody></table>

## Embed the Home Dashboard

You can embed and access the Home dashboard in Lightning Experience pages and Salesforce Classic experiences.

For general instructions on embedding dashboards, see [Embed Dashboards Everywhere](https://help.salesforce.com/s/articleView?id=analytics.bi_embed.htm&release=264.0.0&type=5 "Embed CRM Analytics dashboards in every Salesforce experience.") in Salesforce Help.

For instructions on filtering embedded dashboards, see [Filter and Selection Syntax for Embedded Dashboards](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_filters.htm&release=264.0.0&type=5 "To specify filters or dashboard selections that require JSON strings, use the Filter attribute of the LWC CRM Analytics Dashboard component or the Filter String attribute of the embedded CRM Analytics Dashboard Aura component.") in Salesforce Help.

## Navigate the Dashboard

The dashboard is divided into two panes that allows you to select an area of interest and click for more details.

![The CRM Analytics for Communications- Business Home dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_templates_comms_tour.png)

 
| Section | Description |
| --- | --- |
| ( 1.) Opportunities, Quotes, and Orders | The top pane gives high-level information about three primary aspects of your Communications sales processes: opportunities, quotes, and orders. At a glance, you can see the closed-won amount, the number of quotes presented for approval, and the number of orders fulfilled. Hovering over the bar gives you even more details. |
| ( 2.) Opportunities detailed view | The bottom pane shows a detailed view of your opportunities. If this pane isn’t open, click **View Details**. |
| ( 3.) Quotes detailed view | To view information about your quotes, click **View Details**. The bottom pane populates with details about your quotes. |
| ( 4.) Orders detailed view | To view information about your orders, click **View Details**. The bottom pane populates with details about your orders. |

## Understand Your Opportunities

![The CRM Analytics for Communications- Business Home dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_templates_comms_numbered.png)

 
| Section | Description |
| --- | --- |
| ( 1.) Opportunities | Displays the closed won amount. You can also see the percentage of your quota attainment if you uploaded quota data. To understand your opportunities, click the **View Details** button. |
| ( 2.) Top Products | Displays the products you selected when creating the opportunity sorted by dollar amount. This metric can help you understand which products to focus on. |
| ( 3.) Top Accounts | Displays the accounts with the most opportunities stacked by dollar amount. This metric can help you determine which accounts to focus on. |
| ( 4.) Top Open Opportunities | Displays your current opportunities stacked by dollar amount. This metric helps surface the opportunities to help meet your quota. |

## KPI Calculations

- % Quota attainment: Sum of Quota Amount / Amount as %.
- Opportunities Closed Won: Sum of amount.
- Top Products chart: Sum of amount by Product Name.
- Top Accounts chart: Sum of amount by Account Name.
- Top Open Opportunities chart: Sum of amount by Opportunity Name.
- Top Open Opportunities: Sum of Amount.

## Understand Your Quotes

![The CRM Analytics for Communications- Business Home dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_templates_comms_quotes.png)

 
| Section | Description |
| --- | --- |
| ( 1.) Quotes | Details about your quotes with emphasis on the most important milestones or status. To understand your quotes, click the **View Details** button. |
| ( 2.) Top Accounts with Pending Quotes | The top accounts with quotes not yet been presented to the customer. |
| ( 3.) # quotes presented | The number of quotes presented to the customer. To see a detailed chart of the presented quotes, including the margin and the number of days since presented to the customer, hover over the number. |
| ( 4.) Quote Amount | The pending quotes presented but not yet accepted or denied by the customer. This metric helps you to see where you must follow up on a presented quote. |
| ( 5.) Top draft quotes | The quotes in draft that haven’t yet been presented to customers, stacked by dollar amount. A proposal hasn’t been generated or sent to a supervisor for approval. |
| ( 6.) Days to Quote | The time it took to configure your quotes compared to the average time it’s taken you in the past. The quotes that have the longest days to quote are the ones that need your attention. |

## KPI Calculations

- %Quotes Accepted: Sum of Accepted Quotes / Total Quotes as %.
- Top Account with Pending Quotes Chart: Sum of vlocity\_cmt\_\_EffectiveQuoteTotal\_\_c by Account Name.
- #Quotes Presented: Count of Rows.
- Tooltip Days presented: Now() - LastModifiedDate.
- Top draft quotes: Count of Rows.
- \# Days to Quote Chart: Now() - CreatedDate.

## Understand Your Orders

![The CRM Analytics for Communications- Business Home dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_templates_comms_orders.png)

 
| Section | Description |
| --- | --- |
| ( 1.) Orders | Details about your ordering process. To understand your orders, click the **View Details** button. |
| ( 2.) Total # Orders | Orders and their fulfillment status. Use this metric to understand the status of all of your orders and how many orders need attention. |
| ( 3.) Accounts by # failed activations | Accounts that had issues with activation, sorted by most to least issues. You can check this section before presenting orders to customer so that you don’t attempt to sell to an account that is experiencing issues. |
| ( 4.) Pending orders for submission | Orders that haven’t yet been submitted, sorted by the highest to lowest dollar amount. The sum of the effective total order is the calculated total value of the entire order. |

## KPI Calculations

- % Orders Fulfilled / Fulfillment Rate: Sum of Activated Orders / Total Orders as %.
- Orders Fulfilled: Sum of vlocity\_cmt\_\_EffectiveOrderTotal\_\_c.
- Total # Orders: Count of Rows.
- Total Orders by status: Count of Rows by vlocity\_cmt\_\_OrderStatus\_\_c.
- Accounts by # failed activations chart: Count of Rows by Parent Account Name.
- Pending orders for submission: Count of rows.
- Pending orders for submission chart: Sum of vlocity\_cmt\_\_EffectiveOrderTotal\_\_c by Order Number.