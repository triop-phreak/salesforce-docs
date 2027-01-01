---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2b610255b289d82163197178aa263bbcdf952cf6a116e16cf4c41300a185e81
title: MDP Reducing the Number of Rows Produced with the Ecommerce Data Stream Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_stream_types_ecomm_reduce.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types_ecomm_reduce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e6e178a3424f509408941de660ead7876fa828fd3d486b964f683f547064bd3
description: Ecommerce data contains different levels, from product to order level data. As a result, it can include a large number of rows to map to get the desired insights. For example, you can have a woman’s dress in three colors and three sizes. When viewing this data, each level has several rows. To reduce the number of rows, you can aggregate the data on a less granular level using these options.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Reducing the Number of Rows Produced with the Ecommerce Data Stream Type

Ecommerce data contains different levels, from product to order level data. As a result, it can include a large number of rows to map to get the desired insights. For example, you can have a woman’s dress in three colors and three sizes. When viewing this data, each level has several rows. To reduce the number of rows, you can aggregate the data on a less granular level using these options.

- Map your data at the SKU (product) level directly to the order item data model to show revenue brought from products while removing the granularity level of the orders.
- Map your data at the product category level directly to the order item data model, showing revenue on the category level.