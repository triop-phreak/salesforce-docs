---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d6b1dbb39e63fb75f7df3aeac1ce0c84d8f1651a216e54130ee9395ee0dcbfb
title: Quote Insights Embedded Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_comms_bus_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_comms_bus_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5e45e5e453898fd1d6dca247f9737d5ca76e9b45b562be070b330b26aee0376
description: The Quote Insights dashboard is designed to be embedded wherever you track your quotes. Use it to quickly and easily understand where to put your efforts.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Quote Insights Embedded Dashboard

The Quote Insights dashboard is designed to be embedded wherever you track your quotes. Use it to quickly and easily understand where to put your efforts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Developer edition and for an extra cost in Enterprise, Performance, and Unlimited editions.</td></tr></tbody></table>

## Embed the Quote Insights Dashboard

You can embed and access the Quote Insights dashboard in Lightning Experience pages and Salesforce Classic experiences.

The Quote Insights embedded dashboard requires filters to be added when embedding the dashboard. Use the following syntax: `{"datasets":{"Quote":[{"fields":["Id"],"filter":{"operator":"in","values":["$Id"]},"locked":true,"hidden":true}],"OrderItem":[{"fields":["Id"],"filter":{"operator":"in","values":["$Id"]},"locked":true,"hidden":true}],"QuoteMember":[{"fields":["Id"],"filter":{"operator":"in","values":["$Id"]},"locked":true,"hidden":true}]}}`

For general instructions on embedding dashboards, see [Embed Dashboards Everywhere](https://help.salesforce.com/s/articleView?id=analytics.bi_embed.htm&release=264.0.0&type=5 "Embed CRM Analytics dashboards in every Salesforce experience.") in Salesforce Help.

For instructions on filtering embedded dashboards, see [Filter and Selection Syntax for Embedded Dashboards](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_filters.htm&release=264.0.0&type=5 "To specify filters or dashboard selections that require JSON strings, use the Filter attribute of the LWC CRM Analytics Dashboard component or the Filter String attribute of the embedded CRM Analytics Dashboard Aura component.") in Salesforce Help.

## Understand Your Quotes

![The CRM Analytics for Communications for Business - Quote Insights Embedded Dashboard dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_templates_comms_quote1.png)

![The CRM Analytics for Communications for Business - Quote Insights Embedded Dashboard dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_templates_comms_quote1a.png)

 
| Section | Description |
| --- | --- |
| ( 1.) Current Margin | The current margin for all your quotes for a given account (including quotes accepted and quotes presented). |
| ( 2.) vs account avg | The current margin for the account vs. the average margin for the account. This metric helps you to understand if you’re working above or below the margin rates for a given account. |
| ( 3.) Days Since Quote Presented | The number of days since the quote was presented to the customer. You can use this metric to determine whether you must quickly follow up with a customer. |
| ( 4.) Days Quote in Draft | The days that your quote has been in draft. You can present quotes to customers or follow up on presented quotes if there are a number of quotes in draft. |

## KPI Calculations

- Current Margin:Sum of vlocity\_cmt\_\_QuoteMarginTotal\_\_c.
- % change of Current margin v Account Average: for Account Average Margin: Avg of vlocity\_cmt\_\_QuoteMarginTotal\_\_c for % change: absolute value of (Sum of vlocity\_cmt\_\_QuoteMarginTotal\_\_c - Account Average Margin) / Account Average Margin as %.
- \# Days Since Quote Presented:Now() - LastModifiedDate.
- \# Days Quote in Draft:Now() - CreatedDate.

## Which Quotes Need My Attention?

From the dashboard, click the right arrow to open the Quotes details page. Use this page to see which quotes need your attention.

![The CRM Analytics for Communications for Business - Quote Insights Embedded Dashboard dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_templates_comms_quote2.png)

Hover over the unquoted members for a detail table.

![The CRM Analytics for Communications for Business - Quote Insights Embedded Dashboard dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_templates_comms_quote2a.png)

 
| Section | Description |
| --- | --- |
| ( 1.) #Unquoted Members | Members of a given account that haven’t accepted a quote. For example, if World Telecommunications has members in California and Texas, and you have quoted California members, the Texas members represent the unquoted members. You can see where the members have denied the quotes. Hover over the unquoted members number to see the details. |
| ( 2.) Total # Order Items | Total Order Items represents the total of order line items. For example, if your customer, World Telecommunications, has purchased 951 cable boxes, then the total Order Items is 951. Out of those orders, you can see how many orders are ready to be activated and how many are already activated. |

## KPI Calculations

- \# Unquoted Members: Unique of Name.
- \# Unquoted Members by Status chart:Count of Rows by Quote.Status.
- Total # Order Items:Count of rows.
- \# Order Items by Status chart:Count of Order Items by Order.vlocity\_cmt\_\_OrderStatus\_\_c.