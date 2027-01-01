---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57cdadb8fc54aae4f1fe66463922014490d6559e4a40f8f720f9d6f15dd346a1
title: Reducing the Number of Rows Produced with the Ecommerce Data Stream Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_ecomm_reduce.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_ecomm_reduce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88f4eabf734983889d8131436811e2ddaea1fd1bb494350d45eb02be80f38345
description: Ecommerce data contains different levels, from product to order level data. As a result, it can include a large number of rows to map to get the desired insights. (For example, you can have a woman’s dress in three colors and three sizes). When viewing this data, each level has several rows. To reduce the number of rows, you can aggregate the data on a less granular level using these options.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Reducing the Number of Rows Produced with the Ecommerce Data Stream Type

Ecommerce data contains different levels, from product to order level data. As a result, it can include a large number of rows to map to get the desired insights. (For example, you can have a woman’s dress in three colors and three sizes). When viewing this data, each level has several rows. To reduce the number of rows, you can aggregate the data on a less granular level using these options.

- Map your data at the SKU (product) level directly to the order item data model to show revenue brought from products while removing the granularity level of the orders.
- Map your data at the product category level directly to the order item data model, showing revenue on the category level.
- Aggregate your data with the Granular Data Center, create queries, and then use TotalConnect to pull it into Intelligence with any granularity level that you choose. For more information about the Granular Data Center, contact your Marketing Cloud Intelligence representative.