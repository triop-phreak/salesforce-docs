---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95aa67b6800f499e7693465f2bcf4b6a458196ebe57d45cf67346f2d81f8f424
title: Relies On with Grouped Line Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_relies_on_with_grouped_line_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_relies_on_with_grouped_line_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fba92accb4f5204474cee31f48953bad7eb403ed101ec0d05c233a52f23239e1
description: You can create Relies On links between grouped line items, not just standalone products.
products:
  - Media Cloud
release: "264"
---
# Relies On with Grouped Line Items

You can create Relies On links between grouped line items, not just standalone products.

Grouping affects how links are scoped and how splitting works.

- Relationship scope stays within a group. A source product links to a related product in the same group. A group can relate to another group or to a standalone line item.
- Removing a location or subscriber from a group also removes it from the related products, so the relationship stays consistent.
- Deleting a group keeps the relationships. It unassigns its recipients but keeps the Relies On links between the line items.
- A group that has a Relies On relationship cannot be split.