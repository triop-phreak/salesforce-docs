---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67e4fd7245c5f92343471dc45d6be12746856ba151c9f19b6e641d7e401ab155
title: Order Management Report Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_management_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_management_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 083f20cda8d3e7916fa7f46228aa28b39c1115dd2b54fa76c8b101a4384427fb
description: Your Salesforce admin defines report types that determine the reports that you can create.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Management Report Types

Your Salesforce admin defines report types that determine the reports that you can create.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

You define report types using primary objects. Not all objects in the Order management data model are available as primary objects. These primary objects are available for defining Order Management report types.

- Credit Memo
- Invoice
- Fulfillment Order
- Order Payment Summary
- Order Summary
- Return Order

The primary objects are associated with other objects in the Order Management data model. You can include up to four objects in each report by building on these associations. Consider the lowest level data you need in your report to determine what primary object to start with.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note To get you started, Order Management includes five prebuilt report templates.

With Order Management reports, you can:

- Build reports based on the report types that you define, or clone and modify the prebuilt reports.
- Add fields from other objects using lookups.
- Remove fields that aren’t needed.
- Filter the report using any field in the report.
- Group rows and columns to create custom views.
- Add charts.
- Share your reports with your team or other users.

For more information, see [Reports and Dashboards](https://help.salesforce.com/s/articleView?id=analytics.analytics_overview.htm&type=5&language=en_US).

#### See Also

- [Reports for Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_reports.htm&release=264.0.0&type=5 "Use reports to retrieve and analyze order, fulfillment, and payment information to help you optimize service delivery and keep your order workflow running smoothly.")