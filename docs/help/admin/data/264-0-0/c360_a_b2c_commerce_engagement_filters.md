---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d570d322f7d9884a01b81c2065c191a3b7523d99b3a91d1bbdcd11322cb1a2d
title: Sales and Order Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_b2c_commerce_engagement_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_b2c_commerce_engagement_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26ca112e5b7eb42c99161a10753e6dc396311d86fb979959c12b0e683d549e0f
description: Here are some examples of common purchase order and service use cases.
products:
  - Data 360
release: "264"
---
# Sales and Order Filters

Here are some examples of common purchase order and service use cases.

## Find Loyal Customers Who Made a Recent Purchase and Without an Urgent Service Case

Filter for individuals in the Gold loyalty tier made a purchase greater than $50 in the last two days and don’t have an open urgent Service Cloud case.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Loyalty Program Member | Count | At Least | 1
- Loyalty Program Member Status | Is Equal To | Gold

AND

- Case | Count | At Most | 1
- Case Priority | Is Not Equal To | Urgent

AND

- Sales Order | Count | At Least | 1
- Grand Total Amount | Is Greater Than | 50
- Purchase Order Date | Last Number of Days | 2

![Loyalty Program Member, Case, and Sales Order filters and values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/segmentation_b2c_commerce_filters_recent_loyal_no_case.png)