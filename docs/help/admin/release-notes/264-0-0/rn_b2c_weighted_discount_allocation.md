---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88665f4c35398ae15a5eb0285eb67a9cc81df897ed2c5c23a2bce614f0d613e5
title: View Accurate Line Item Revenue for Order and Shipping Discounts in Reports & Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_weighted_discount_allocation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_weighted_discount_allocation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7defa3c28ca9b71f029dda1a5ffc638d967c14d0dcf68c2e8bf385f7aaadc9d4
description: Previously, reports & Dashboards showed negative revenue on line items that cost less than an equal share of an order or shipping discount. Every line item received the same share of that discount. Now, each line item receives a share that matches its value. The shares still add up to the full discount.
products:
  - Cross Cloud
release: "264"
---
# View Accurate Line Item Revenue for Order and Shipping Discounts in Reports & Dashboards

Previously, reports & Dashboards showed negative revenue on line items that cost less than an equal share of an order or shipping discount. Every line item received the same share of that discount. Now, each line item receives a share that matches its value. The shares still add up to the full discount.

**Where:** This change applies to Reports & Dashboards and to analytics data available through the B2C Commerce Intelligence Java Database Connectivity (JDBC) driver.

**When:** This change is available in the 26.10 release.

**How:** You don't configure this allocation. Line-item GMV and the allocated order and shipping discount columns reflect each line's share of the discount. These amounts stay the same:

- Order and shipping discount totals
- Product discounts
- Order-level tax allocation
- Shipping-cost allocation

#### See Also

- [_Salesforce Help_: Reports & Dashboards](https://help.salesforce.com/s/articleView?id=cc.b2c_reports_and_dashboards.htm&language=en_US)
- [_B2C Commerce Developer Guide_: Revenue Field Guide and Calculation Logic for the B2C Commerce Intelligence JDBC Driver](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/jdbc_field_guide_and_calculation_logic.html)