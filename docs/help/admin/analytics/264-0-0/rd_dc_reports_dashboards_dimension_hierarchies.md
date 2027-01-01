---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0351c4b74d82b9614b628e428f201048728b445cd4ac2244248bfbb78f03cd9f
title: Dimension Hierarchies in Data 360 Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_reports_dashboards_dimension_hierarchies.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_dimension_hierarchies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de66f85c23f15c9e6a5aab4c605a3bb1008fe43bc40b6b5f3748d613c373eafd
description: Hierarchies in Data 360 Reports improve data exploration and reporting efficiency. By structuring related data fields, hierarchies save you from manually selecting each field and help you find answers faster.
products:
  - Cross Cloud
release: "264"
---
# Dimension Hierarchies in Data 360 Reports

Hierarchies in Data 360 Reports improve data exploration and reporting efficiency. By structuring related data fields, hierarchies save you from manually selecting each field and help you find answers faster.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Data 360 in <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

With dimension hierarchies, you drill down or roll up through hierarchical levels directly in your reports. For example, a sales dataset includes dimensions like Product Category, Product Subcategories, and Product Name. Date fields also have an implicit hierarchy, so you can drill down from year to quarter, quarter to month, and month to day.

Keep these considerations in mind when working with hierarchies.

- Dimension hierarchies are available only in Data 360 reports built on semantic data models.
- For sorting, levels in the hierarchy act as independent fields.
- In charts based on these reports, dimension hierarchy fields behave like standard fields. You can't drill down or roll up through the hierarchical levels directly in the chart.

- **[Add Dimensional Hierarchies to Data 360 Reports](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_add_dimension_hierarchies.htm&release=264.0.0&type=5)**  
    Explore data across different levels of granularity by using dimension hierarchy in your Data 360 reports. Drill down or roll up your data structure to uncover the exact insights you need.