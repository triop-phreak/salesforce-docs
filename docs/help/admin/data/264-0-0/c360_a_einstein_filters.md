---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd7cfb4ed73790523953b6d35a88957a7dc289312b8dc7edb3d7a022d9af9278
title: Einstein Engagement Score Filters in Data 360 Segments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_einstein_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_einstein_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fac1d4d3a42d99c6085800c24c0e8d5eda191e01f2b34d043f3947474393da5b
description: Here are some examples of common Einstein Engagement Score use cases.
products:
  - Data 360
release: "264"
---
# Einstein Engagement Score Filters in Data 360 Segments

Here are some examples of common Einstein Engagement Score use cases.

## Find Most Engaged Individuals Who Made a Previous Purchase

Filter for individuals who made a purchase greater than $500 this year and who are most likely to click an email.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Sales Order | Count | At Least | 1
- Grand Total Amount | Is Greater Than | 500
- AND
- Order Start Date | This Year

AND

- Einstein Email Engagement Score | Count | At Least | 1
- Email Click Likelihood | Is Equal To | Most Likely

![Use Case - Filter for most engaged individuals who made a previous purchase](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_einstein_most_engaged_previous_purchase.png)

## Find Individuals with High Engagement and Low Conversion for a Specific Brand

Filter for individuals who have a high engagement rate but low conversion rate from brand BU 829302. High engagement means an email click predictive score of 0.2 or more.

Low conversion means a conversion likelihood of least likely and no purchases from the brand.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Einstein Email Engagement Score | Count | At Least | 1
- Email Click Score | Is Greater Than | 0.2
- AND
- Conversion Likelihood | Is Equal To | Least Likely
- AND
- Internal Organization | Is Equal To | 829302

![Einstein - Filter for highly engaged individuals and low conversion](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_einstein_high_engagement_low_conversion.png)

## Find Highly Engaged Individuals with Large Purchase Sums

Filter for individuals with a high engagement rate who have made at least 5 purchases each over $500. High engagement means a mobile open predictive score of 0.8 or more and conversion likelihood of most likely for BU 20392.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Einstein Push Engagement Score | Count | At Least | 1
- Direct Open Score | Is Greater Than | 0.8
- AND
- Conversion Likelihood | Is Equal To | Most Likely
- AND Internal Organization | Is Equal To | 20392

AND

- Sales Order | Count | At Least | 5
- Grand Total Amount | Is Greater Than | 500

![Einstein - Find Highly Engaged Individuals with Large Purchase Sums](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_einstein_high_engagement_large_purchase_sums.png)

[1](#fntarg_1)

[1](#fnsrc_1) Rights of ALBERT EINSTEIN are used with permission of The Hebrew University of Jerusalem. Represented exclusively by Greenlight.