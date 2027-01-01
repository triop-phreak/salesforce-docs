---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1344b244fd580be30a1be00ae245432a0302fc06d8347158fe984ad65fb11675
title: Hierarchical Aggregation in Segment Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_segmentation_b2b_hierarchical_aggregation.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_segmentation_b2b_hierarchical_aggregation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7566699694520f0dcc91bcddf9a3da8f105ed27f000937c8b2532014b7d493c8
description: Hierarchical aggregation provides a comprehensive view of your data by rolling up revenues for accounts and their subsidiaries. You can then define more precise segment filters based on an aggregate value across multiple levels.
products:
  - Data 360
release: "264"
---
# Hierarchical Aggregation in Segment Filters

Hierarchical aggregation provides a comprehensive view of your data by rolling up revenues for accounts and their subsidiaries. You can then define more precise segment filters based on an aggregate value across multiple levels.

Hierarchical aggregation offers several advantages:

- Accurately reflect your hierarchical account structures when performing data aggregations.
- Gain a more comprehensive view of your data by rolling up revenues for accounts and their subsidiaries. Use the aggregated values to create more precise and meaningful segment filters.

## Example

Global Corp, which oversees several regional branches and local offices, has a total opportunity value (potential sales or deals) of $300,000. The US Branch contributes $100,000 to this total, and the two EU Branch local offices each contribute $100,000.

![An illustration to explain how hierarchical aggregation works.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_b2b_hierarchy_example.png)

The total opportunity value for Global Corp is:

- $100,000 from the US Branch
- $200,000 from the EU Branch (sum of Local Office 1 and Local Office 2)

This hierarchical aggregation shows how the opportunities are structured from the top-level company down to its regional branches and local offices.

To use hierarchical aggregation, you enable it when [creating a container for segmentation](https://help.salesforce.com/s/articleView?id=data.c360_a_use_a_container.htm&language=en_US).