---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04c3cc3dea5563cb47cc5100f21d44ac6ff2dc077258a976d4d9e26fadda4be0
title: Activating Subsegments in a Data 360 Waterfall Segment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_activate_waterfall_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_activate_waterfall_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 580ca72180dd1c2236abfe1489ad4b0c9b29d8c523427f2f4a1e56746cb19ab9
description: You can activate an individual subsegment in a waterfall segment or all subsegments at one time. Including all subsegments in a waterfall segment in a single data extension eliminates the need for multiple activations and additional post-activation stitching. When you activate the data extension, all the users are entered into the journey but directed down different paths based on their subsegments. It improves marketing campaign effectiveness and efficiency. After creating a waterfall segment, activate the segment to the Marketing Cloud Engagement activation target or any file storage target.
products:
  - Data 360
release: "264"
---
# Activating Subsegments in a Data 360 Waterfall Segment

You can activate an individual subsegment in a waterfall segment or all subsegments at one time. Including all subsegments in a waterfall segment in a single data extension eliminates the need for multiple activations and additional post-activation stitching. When you activate the data extension, all the users are entered into the journey but directed down different paths based on their subsegments. It improves marketing campaign effectiveness and efficiency. After creating a waterfall segment, activate the segment to the Marketing Cloud Engagement activation target or any file storage target.

When selecting the subsegments within the waterfall segment for activation, you have the option to select ‘All Segments’ or individual subsegments. The activation outcome depends on your selection.

For example, your waterfall segment contains subsegments A, B, and C. You activate all three segments to the target by selecting All Segments . Later, when you add subsegments D and E to the waterfall segment, they’re automatically included for activation in the next publish.

However, if you activate subsegments A, B, and C individually, subsegments that you add later to the waterfall aren’t included automatically in the next publish. Instead, you must manually select these subsegments for activation.

#### See Also

- [_Salesforce Help_: Create a Waterfall Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_waterfall_segment.htm&release=264.0.0&type=5 "If you’re running a campaign with multiple offers, use a waterfall segment to process a list of existing segments in a priority order. The primary goal is to ensure that an individual who qualifies for more than one segment is placed only into the highest-priority segment they match. This creates a series of mutually exclusive audiences, which is ideal for campaigns where you want to send customers only one, most-relevant offer.")
- [_Salesforce Help_: Create an Activation for File Storage Targets](https://help.salesforce.com/s/articleView?id=data.c360_a_add_activation_target.htm&release=264.0.0&type=5 "After you create a segment in Data 360, you can publish it to an activation target.")
- [_Salesforce Help_: Create an Activation for Marketing Cloud Engagement Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_marketing_cloud_activation.htm&release=264.0.0&type=5 "After you create a segment in Data 360, you can publish it to an activation target.")