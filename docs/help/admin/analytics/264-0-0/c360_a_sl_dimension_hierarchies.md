---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b1e3ce1b901ee46e463e4e872a751a39183cb1a82add3d1618f288b513be9ed
title: Dimension Hierarchies in Tableau Semantics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_dimension_hierarchies.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_dimension_hierarchies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f67ab851bc6e20c2da5404978a9ed694d309c20f44d56775508800010845b77
description: Create a dimension hierarchy to provide a defined analysis path for data exploration through consumption layers. Group related dimensions and build a hierarchy using fields from single or multiple objects. This structure sequences consumption layers logically for efficient data exploration, eliminating the need to manually add separate fields to a report.
products:
  - Data 360
release: "264"
---
# Dimension Hierarchies in Tableau Semantics

Create a dimension hierarchy to provide a defined analysis path for data exploration through consumption layers. Group related dimensions and build a hierarchy using fields from single or multiple objects. This structure sequences consumption layers logically for efficient data exploration, eliminating the need to manually add separate fields to a report.

For example, create a hierarchy named "Geography" composed of the Country (Level 1), Region (Level 2), and City (Level 3) dimensions. Users then have a single exploration path where they initially see data grouped by country but can drill down to get details for regions or cities, without manually adding separate fields to a report.

- **[Create a Dimension Hierarchy](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_dimension_hierarchies_create.htm&release=264.0.0&type=5)**  
    Group related dimensions using fields from single or multiple objects to create a single, navigable path for data exploration.
- **[Edit or Delete a Dimension Hierarchy](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_dimension_hierarchies_edit.htm&release=264.0.0&type=5)**  
    You can modify existing hierarchies to add new levels, reorder dimensions, or remove them.