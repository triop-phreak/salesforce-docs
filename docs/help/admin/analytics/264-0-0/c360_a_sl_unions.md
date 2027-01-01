---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68d1ef39d30f39923fb2645a720a422939020550748d0c5d507b8cacabc2739e
title: Unions in Tableau Semantics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_unions.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_unions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f257eaa614c34453859b02d0378d8784bc7c2434af22b3fd8ff7cefcd56d8bb
description: In a logical view, use a union to combine and unify multiple data model objects. You can merge datasets that share similar structures, providing a more holistic analysis of data. Appending ‌values from one object to another results in a comprehensive dataset that integrates information across sources.
products:
  - Data 360
release: "264"
---
# Unions in Tableau Semantics

In a logical view, use a union to combine and unify multiple data model objects. You can merge datasets that share similar structures, providing a more holistic analysis of data. Appending ‌values from one object to another results in a comprehensive dataset that integrates information across sources.

**Use Case**: You have engagement data from different marketing channels stored in separate tables. To get a complete view of how your audience is engaging with your marketing efforts across all these channels, you create a union of these datasets to view all activities, making it easier to see how well your marketing strategy is doing and find trends across your entire plan.

Before you can create a union, you must create a logical view. See [Create a Logical View](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_logical_view_create.htm&release=264.0.0&type=5 "A logical view connects data objects. There are a few steps you need to complete to create the logical view. You first have to define the properties, next select the data object for the logical view, and then you can configure the logical view.").

- **[Create a Union](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_unions_create.htm&release=264.0.0&type=5)**  
    Merge datasets that share similar structures in a logical view. You can create one union per logical view. You cannot combine unions and joins.
- **[Delete an Object from a Union](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_unions_obj_delete.htm&release=264.0.0&type=5)**  
    You can remove an object from the unified table if it is not connected to another object or if it is not being used by another semantic definition. For example, if the object is being used in a calculated field, you cannot remove it from a union. You can also delete the entire union. Removing an object affects the selected matching fields. If only two matching fields exist, removing the DMO eliminates the match entirely, because a single field cannot remain matched.