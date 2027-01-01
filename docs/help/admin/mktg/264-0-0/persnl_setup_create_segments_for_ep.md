---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 742274c91db4742a9222e7df0b63fe0a9253f9cb0766b18c52a199dbcb6bae6f
title: Create a Segment for Salesforce Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_create_segments_for_ep.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_create_segments_for_ep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 212dad9538bccdfaf3000977dfb2ab4482ae88a5cb1c4f7562b2d6e02068522e
description: You can create standard or real-time segments to use for decision targeting.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Create a Segment for Salesforce Personalization

You can create standard or real-time segments to use for decision targeting.

To create a standard segment, see [Create a Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&language=en_US).

To create real-time segments for Salesforce Personalization, use these instructions.

1. In Data 360, go to the Segments tab and click **New**.
2. Select **Create with Visual Builder**, and select **Real-Time Segment**.
3. Click **Next**.
4. Enter the segment details.
    1. Select the data space that the source data graph for this new segment is assigned to.
        
        You can’t assign a segment to a different data space than its source data object.
    2. For Segment On, select the real-time data graph that you’re basing the segment on.
        
        You can select attributes to filter segment membership from the fields in the data graph.
    3. Give your segment a unique, easily identifiable name.
    4. Click **Next**.
5. Set the time period over which the real-time segment can be built, and click **Next**.
6. Select the data graph fields on which segment membership is filtered.
7. Save your work.