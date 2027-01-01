---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6f10129372b2717d841b00a176c65207e0fb0d714306d5fefa1c17f63c84b7e
title: Logical Views in Tableau Semantics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_logical_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_logical_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 217e58a7f18f1bcba373403cf49fd9e56389270ff3eb4508e1f6df635cf53113
description: A logical view is a data object that combines objects using joins or unions rather than relationships. Although a logical view is a separate object type in the semantic model, it functions like any data model object (DMO) or data lake object (DLO). Use logical views in relationships, calculated fields, metrics, and other semantic definitions.
products:
  - Data 360
release: "264"
---
# Logical Views in Tableau Semantics

A logical view is a data object that combines objects using joins or unions rather than relationships. Although a logical view is a separate object type in the semantic model, it functions like any data model object (DMO) or data lake object (DLO). Use logical views in relationships, calculated fields, metrics, and other semantic definitions.

**Use Case**: Add complicated logic that can’t be achieved using other semantic layer features. For example, create a logical view called Awarded Books which is composed of a Books DMO and an Awards DMO that are joined using an inner join. The result is a new data object that you can see in the Semantic Model Builder Canvas (called “Awarded Books”) and you can create relationships between this object and other data objects.

- **[Create a Logical View](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_logical_view_create.htm&release=264.0.0&type=5)**  
    A logical view connects data objects. There are a few steps you need to complete to create the logical view. You first have to define the properties, next select the data object for the logical view, and then you can configure the logical view.
- **[Unions in Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_unions.htm&release=264.0.0&type=5)**  
    In a logical view, use a union to combine and unify multiple data model objects. You can merge datasets that share similar structures, providing a more holistic analysis of data. Appending ‌values from one object to another results in a comprehensive dataset that integrates information across sources.
- **[Remove an Object from a Logical View](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_logical_view_remove_obj.htm&release=264.0.0&type=5)**  
    You can remove an object from the logical view if no fields are in a relationship or if the object is not connected via a join. Removing the object removes any joins between this object and other objects in the logical view.