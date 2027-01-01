---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 524a1eb67951a471b4cc7d55b52922762ee933d5d423674084082f9cc1b6984b
title: Count Segment Populations On Demand to Control Credit Consumption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_segment_run_count.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_segment_run_count.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c43dbd6ec7908d55b8d7cf4448122cce0d58a34861af4a495bf2f2eeae14069d
description: Counting segment populations on demand gives you more control over processing time and credit usage, especially for complex segments. By default, Automatic Segment Population Count is on and calculates the population whenever you create a segment or save its rules. To calculate population counts only when needed, turn off the setting and update the population manually. You can publish a segment before a count runs.
products:
  - Cross Cloud
release: "264"
---
# Count Segment Populations On Demand to Control Credit Consumption

Counting segment populations on demand gives you more control over processing time and credit usage, especially for complex segments. By default, Automatic Segment Population Count is on and calculates the population whenever you create a segment or save its rules. To calculate population counts only when needed, turn off the setting and update the population manually. You can publish a segment before a count runs.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting in December 2026.

**How:** In Feature Manager, turn off **Automatic Segment Population Count**. Then, in the segment canvas, click **Recount**.

#### See Also

- [_Salesforce Help_: Segment Your Data with Attributes](https://help.salesforce.com/s/articleView?id=data.c360_a_segmentation_interface.htm&language=en_US)
- [_Salesforce Help_: Approximate Segment Population](https://help.salesforce.com/s/articleView?id=data.c360_a_approximate_segment_population.htm&language=en_US)
- [_Salesforce Help_: Billing Considerations for Segmentation](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_segmentation.htm&language=en_US)