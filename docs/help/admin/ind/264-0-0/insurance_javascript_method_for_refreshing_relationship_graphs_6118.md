---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac20c5169b54dd5331c0ed7af0ab556ec92cb8455818d08f5b101eb337cc4ec8
title: JavaScript Method for Refreshing Relationship Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_javascript_method_for_refreshing_relationship_graphs_6118.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_javascript_method_for_refreshing_relationship_graphs_6118.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f74e9891214cd97cacd5ef3fdbcf6a9c0ea29225e01c04e9de523c3995f17ed6
description: If you embed a Relationship Graph in another Lightning Web Component, you can use the JavaScript refreshGraph method to refresh the Relationship Graph.
products:
  - Insurance
release: "264"
---
# JavaScript Method for Refreshing Relationship Graphs

If you embed a Relationship Graph in another Lightning Web Component, you can use the JavaScript refreshGraph method to refresh the Relationship Graph.

Where: Available in Vlocity Health and Insurance Spring '21 and later releases.

Who: Lightning Web Component developers can use this method in .js files.

Why: If another embedded Lightning Web Component lets you change data that might affect the graph, that Lightning Web Component component can refresh the graph after any such change.

How: In the Lightning Web Component's .html file, embed the Relationship Graph component. In the .js file, call the refreshGraph method.