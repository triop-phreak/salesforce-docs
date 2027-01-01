---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1966faa65e504907555be46ab03b6226d7a93ae59c94341e3f7e1d1f48603342
title: Approximate Segment Population
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_approximate_segment_population.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_approximate_segment_population.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2b1fbf4641f018fdbc61368c347f529d8c437b6fce1db3ea78b1c78404cb276
description: When building a segment in Data 360, use the Approximate Segment Population field to quickly check that the segment count meets your expectations. The approximate count provides an estimated segment population, represented as a range of possible values with 95% confidence. When the segment population is small, or when the record count for Segment On is low, the actual population can differ from the estimated range. You can then adjust your segment rules. The exact population appears after you publish the segment. To use this feature, enable Approximate Segment Population in Feature Manager.
products:
  - Data 360
release: "264"
---
# Approximate Segment Population

When building a segment in Data 360, use the Approximate Segment Population field to quickly check that the segment count meets your expectations. The approximate count provides an estimated segment population, represented as a range of possible values with 95% confidence. When the segment population is small, or when the record count for Segment On is low, the actual population can differ from the estimated range. You can then adjust your segment rules. The exact population appears after you publish the segment. To use this feature, enable Approximate Segment Population in Feature Manager.

To calculate the Approximate Segment Population, we use a subset of your profile dataset, compute filters on this dataset, count the population, and then normalize this data against the sampling percentage. This calculation provides an estimate of the segment population, which is a range of possible population values at a 95% confidence level.

When **Automatic Segment Population Count** is on, the population is counted when you create a segment or save its rules. When **Automatic Segment Population Count** is off, click **Recount** to update the population. If Approximate Segment Population is also enabled, **Recount** returns an approximate population.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

- Approximate count works with zero copy, except when the profile data being segmented on is itself external. In that case, we fall back to the exact count instead of the approximate count.
- When approximate segment Population is enabled, filter level and container level counts also return approximate count.

#### See Also

- [_Salesforce Help_: Segment Your Data with Attributes](https://help.salesforce.com/s/articleView?id=data.c360_a_segmentation_interface.htm&release=264.0.0&type=5 "After you create a segment, narrow your data based on related or direct attributes on the segment canvas interface. Narrow down a subset of the population from a filtered audience to see who’s included and excluded. Segment exclusion is optional.")
- [_Salesforce Help_: Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&release=264.0.0&type=5 "You can enable Data 360 features using the Feature Manager. This screen is visible only when there are one or more features to enable or disable.")