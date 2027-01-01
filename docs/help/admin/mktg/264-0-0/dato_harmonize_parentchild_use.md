---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2adef7e4a15c581070766ba6f4073e42a52de72af9f5d50111eab33f3e2a13ef
title: Parent-Child Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_harmonize_parentchild_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_parentchild_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74eee009644e44bbcb536d9121d2bc0fe2933195e3435152c0dd79e64fb519f1
description: You can use parent-child connections when there are multiple data streams that share the same keys, but have unique attributes, and you must share a hierarchy between them. Here are examples of when parent-child can be used.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Parent-Child Use Cases

You can use parent-child connections when there are multiple data streams that share the same keys, but have unique attributes, and you must share a hierarchy between them. Here are examples of when parent-child can be used.

## Use Case 1: Updating a parent data stream with measurements from a child data stream

The parent data stream contains entity keys, attributes and measurements, and the child data stream contains dimensions and measurements. You want to update the parent data stream with the measurements that exist in the child data stream to match campaign keys. This means that you can view campaign attributes from the parent data stream alongside measurements from the child data stream. To do this, select the Updates Attributes and Hierarchy option for the Parent data stream.

![Update attributes and hierarchy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_update_atts.png)

This image shows how the data appears after the settings are defined for the parent data stream and the child data stream:

![Diagram showing parent and child streams](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_update_diagram.png)

## Use Case 2: Classifying a parent data stream with attributes from a child data stream

The parent data stream contains dimensions and measurements, and the child data stream contains entity keys and attributes. You want the child data stream to update the attributes of the parent data stream, while keeping the dimension hierarchy of the parent data stream. This means that you can view attributes from the child data steam alongside measurements from the parent data stream. To do this, apply the Update Attributes option to the Child data stream.

![Update attributes for child stream](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_update_atts_1.png)

This image shows how the data appears after the settings are defined for the parent data stream and the child data stream:

![How data appears after settings defined](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_update_diagram2.png)

## Use Case 3: Entities Only

The parent data stream contains entity keys and attributes, and the child data stream contains dimensions and measurements. You want the parent data stream to update the child's attributes for the matching keys (Media Buy Key), while keeping its dimension hierarchy. This means that you can view dimensions and measurements from the child, alongside the entity keys and attributes from the parent data stream.

To do this, apply the **Inherit Attributes and Hierarchy** option to the Child data stream.

![Inherit Attributes and Hierarchy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_inherit.png)

This image shows how the data appears after the settings are defined for the parent data stream and the child data stream:

![How data appears after defining settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_update_diagram3.png)