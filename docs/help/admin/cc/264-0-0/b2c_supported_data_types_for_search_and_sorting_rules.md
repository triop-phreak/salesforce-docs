---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 120a95bd63b28c9fd771a8fd437fa1f9a76aa4d9f37f346fea859b30d249fe1c
title: Supported Data Types for Search and Sorting Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_supported_data_types_for_search_and_sorting_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_supported_data_types_for_search_and_sorting_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbfde5d2a18ce49ab63d16c0309a6d2adf619da0f9d4547fcbc7fc56249ea7da
description: Use B2C Commerce product attributes for searching, giving you considerable flexibility in how products are identified.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Supported Data Types for Search and Sorting Rules

Use B2C Commerce product attributes for searching, giving you considerable flexibility in how products are identified.

There are three ways that you use product attributes for searching:

- Queryable Attributes
    
    Attributes that can be searched for in Business Manager. Queryable attributes are usually attributes that you expect to use to identify a range of products to work on. For example, to be able to identify products to put on sale by color or size, make them queryable attributes.
- Searchable Attributes
    
    Attributes that are indexed and a customer can use them to search in the storefront. For example, if you want customers to be able to search by brand and model number, make them searchable attributes.
- Sorting Rule Attributes
    
    Attributes used in sorting rules are used to sort search results, however they aren’t necessarily searchable. For example, you can sort by profit margin or availability, but not let customers search based on these attributes.

## Allowed Data Types for Searchable and Sorting Attributes

While most attributes can be included in both searchable and sorting attributes, sometimes the data types are treated differently. Dynamic attributes that are used in sorting rules support fewer data types than other attributes used in sorting rules. Because the value of a dynamic attribute is calculated from the values of two or more underlying attributes, the data types are boolean or numeric. Boost and bury criteria can use supported product attribute data types, including boolean, integer, number, date, and date-time values. For rule criteria details, see [Boost and Bury Rules for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_boost_and_bury_rules.htm&release=264.0.0&type=5 "Boost and bury rules influence product ranking in search keyword and category results while preserving standard relevance and sorting logic.").

    
| Data Type | Allowed as Dynamic Attributes | Allowed in Sorting Rules | Allowed in Searchable Attributes | Sort and Search Treated Differently? |
| --- | --- | --- | --- | --- |
| String | N | Y | Y |   |
| Enum of string | N | Y | Y |   |
| Date + Time | N | Y | N |   |
| Image | N | N | N |   |
| HTML | N | N | N |   |
| Boolean | N | Y | N | Y |
| Quantity | N | N | N |   |
| Text | N | N | Y | Y |
| Integer | Y | Y | Y |   |
| Number | Y | Y | Y |   |
| Date | N | Y | N | Y |
| email | N | N | N |   |
| Password | N | N | N |   |
| Set of string | N | N | Y | Y |
| Set of integer | N | N | Y | Y |
| Set of number | N | N | Y | Y |
| Enum of Integer | N | Y | N | Y |