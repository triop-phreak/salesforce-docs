---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a69295cd38ad4f5b38b432b97a515d80c74e7848f4a5ec29de1570f4c69b9c0e
title: Graph View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_growthuser_graph_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_growthuser_graph_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e36fdf452a40cbab8d5ae61bd10b71dab3b555ccf48cbecaae4749a5455422d0
description: In addition to the list view, you can view Einstein’s recommended relationships in a relationship graph.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Graph View

In addition to the list view, you can view Einstein’s recommended relationships in a relationship graph.

![Graph components for relationship](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_relationship_insights-264-0-0-production-enus/13d5f9c9-68e2-4d78-a15f-e611d7cfba36/einstein_relationship_insights/images/eri_relation.png)

Each recommended relationship in a graph has these components:

- Record type icon (1): The icons in a graph indicate whether the recommendation is a person or a company.
- Record name (2): The name of the related person or company. To view the evidence that supports the relationship, click the name or the icon.
- Action icon (3): To create a record, view existing matching records, or open a record, click the appropriate action icon.
- Dotted line connections (4): Indicate recommended relationships from unstructured content like the web and news.
- Solid line connections (5): Indicate structured lookup relationships, master-detail relationships, and many-to-many relationships with junction records.

For Einstein Activity Capture users, the graph shows an extra connection (6) to designate the relationship that’s connected to Einstein Activity Capture users in your organization. Hover over the Einstein Activity Capture user to see how they’re connected to the recommended related person or company.