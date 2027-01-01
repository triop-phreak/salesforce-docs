---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3da2ec5776610c911b49b0b12d815bfc6fce83c925b341b8ecdcddd42f446683
title: Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ab_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ab_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f0609108777cd69f4f82d097b98526fb914044a511c18c0fdc6b2dc8f3abcf5
description: These examples apply to For Purchase or Browse Events with Product Attributes in Audience Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Examples

These examples apply to For Purchase or Browse Events with Product Attributes in Audience Builder.

- Find All attribute name = "Name-Brand Shoes" and attribute color = "red"
    - Returns all subscribers who purchased shoes regardless of color and all red items regardless of name
- Find All name = "Name-Brand Shoes" INCLUDE Color = "red"
    - Return all subs who have purchased RED Name-Brand Shoes
- Find All Color = "red"
    - Returns anything purchase or browsed with the red attribute
- Find All Name = "Name-Brand Shoes"
    - Returns anything purchased or browsed with the name "Name-Brand Shoes"

## Product Attributes - Representative Data Sample and Use Cases

  
| attribName | attribValue | SKU |
| --- | --- | --- |
| name | Name-Brand Shoes | 1234 |
| size | 12 | 1234 |
| category | shoes | 1234 |
| color | red | 1234 |
| name | Name-Brand Shoes | 1235 |
| size | 11 | 1235 |
| category | shoes | 1235 |
| color | red | 1235 |
| color | white | 1235 |
| color | blue | 1235 |
| name | Name-Brand Shoes | 1236 |
| size | 11 | 1236 |
| category | shoes | 1236 |
| color | red | 1236 |