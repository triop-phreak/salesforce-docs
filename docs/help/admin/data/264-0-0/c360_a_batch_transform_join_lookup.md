---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd80bd5153b73b5408a037ed71c40b413222eeac0a76f703ff38a1d706e54e46
title: Lookup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_join_lookup.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_join_lookup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a89281db17131c6f33f69dde92f35e43a67649a74199830e3c180f18f57bad6
description: A lookup returns all rows from the left input data source object and only matching rows from the right object, the lookup source. To ensure that the grain of the results doesn’t change, the lookup output data includes one row for each row in the left object.
products:
  - Data 360
release: "264"
---
# Lookup

A lookup returns all rows from the left input data source object and only matching rows from the right object, the lookup source. To ensure that the grain of the results doesn’t change, the lookup output data includes one row for each row in the left object.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

Our company's marketing team captures demographic data in an external data source for opportunities stored in Salesforce. To help create more targeted campaigns, the team is building a dashboard that segments our current opportunities by the customers demographics. Let’s use a lookup to add the demographic data to each opportunity record.

Consider the following two input data sources. The left object contains opportunity records. The right contains demographic data. Both objects contain unmatched rows and duplicate keys.

![The left Data 360 object shows the opportunity ID, customer name, and opportunity amount. The right object shows the opportunity ID and educational level.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_recipeTransformations_lookup_dataStreams.png)

To return a single match when multiple matches are found, the lookup produces the following results based on the matching keys.

![The output data contains columns from both objects.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_recipeTransformations_lookup_results.png)

All rows from the left, including rows without a match, are included in the results. Although `Cust_ID` 1 has two matches on the right, the lookup returns only the first matching record. Also, because `Cust_ID` 4 doesn’t have a match, the `Cust_id` and `Education Level` fields are null and `Average Income` is 0 for that record. Unmatched dimensions are set to null. Unmatched measures are set to 0.