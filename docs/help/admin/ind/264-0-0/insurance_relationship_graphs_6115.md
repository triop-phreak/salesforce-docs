---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 293ce2aaed504a8e6bbb2ba36133d4c76ee4b33af987fb15d4120da454704fcc
title: Relationship Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_relationship_graphs_6115.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_relationship_graphs_6115.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01220d2eb6d0e495e8ab71b6abf9051702c63ecf885815001958afba8569e96c
description: Refresh Relationship Graphs programmatically, use additional filter operators, and include one-to-many relationships in Timeline graphs.
products:
  - Insurance
release: "264"
---
# Relationship Graphs

Refresh Relationship Graphs programmatically, use additional filter operators, and include one-to-many relationships in Timeline graphs.

- **[JavaScript Method for Refreshing Relationship Graphs](https://help.salesforce.com/s/articleView?id=ind.insurance_javascript_method_for_refreshing_relationship_graphs_6118.htm&release=264.0.0&type=5)**  
    If you embed a Relationship Graph in another Lightning Web Component, you can use the JavaScript refreshGraph method to refresh the Relationship Graph.
- **[Relationship Graph Node Filter Operators](https://help.salesforce.com/s/articleView?id=ind.insurance_relationship_graph_node_filter_operators_6139.htm&release=264.0.0&type=5)**  
    In previous releases, node filters had only an **equals** operator. Beginning with this release, supported operators are **equals**, **not equals**, **like**, **greater than**, **greater than or equal**, **less than**, and **less than or equal**.
- **[Timeline Graphs Support One-to-Many Relationships](https://help.salesforce.com/s/articleView?id=ind.insurance_timeline_graphs_support_one_to_many_relationships_6172.htm&release=264.0.0&type=5)**  
    In previous releases, Timeline graphs supported only many-to-many relationships. Beginning with this release, Timeline graphs also support one-to-many relationships.