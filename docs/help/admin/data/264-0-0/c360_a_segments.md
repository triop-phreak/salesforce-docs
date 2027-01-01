---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 882ae09593def3cbbab00aaee8f8065cda5fdc3a18141f676d6173fc4780e99a
title: Create Segments in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_segments.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 944c380a99f9d814fb46452de1ff4922430966f5f4783bf9fb877ae64dde954e
description: Use segmentation in Data 360 to break down your data into useful segments to understand, target, and analyze your customers. After you create a segment, you can publish it to an activation target.
products:
  - Data 360
release: "264"
---
# Create Segments in Data 360

Use segmentation in Data 360 to break down your data into useful segments to understand, target, and analyze your customers. After you create a segment, you can publish it to an activation target.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

You can create segments on objects from your data model, and then publish them on a chosen schedule or as needed. Whether basic or complex, segments are crucial in using Data 360. Learn about building segments with the attribute library, extending segments with calculated insights, and filtering your segment data.

Limitations with Composite Keys:

- The Segment Canvas relies on predefined relationships to join data. Because these relationships currently support only a single field, Data 360 can't automatically join data using all fields in a composite key. This can lead to inaccurate population counts or segments that randomly select only one field for the join.
- Composite keys function correctly only when users write manual queries where every field in the composite key is explicitly defined in the join logic.
- To ensure consistent and accurate results in segmentation, use data model objects (DMOs) with a single, unique primary key.

- **[About the Data 360 Marketing Agent](https://help.salesforce.com/s/articleView?id=data.c360_a_marketing_agent.htm&release=264.0.0&type=5)**  
    The Data 360 Marketing Agent helps you with segmentation in Data 360. Describe what you want in natural language, and the agent works in the Agentforce panel to complete the request.
- **[Create a Standard Segment in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&release=264.0.0&type=5)**  
    Create a standard segment based on a data model object and then publish the segment to activation targets.
- **[Reimagined Segment Builder (Beta)](https://help.salesforce.com/s/articleView?id=data.c360_a_reimagined_segment_builder.htm&release=264.0.0&type=5)**  
    Build a standard segment in an easy-to-use builder. Add filters from shortcuts, fields from your data, another segment, or a score or metric (calculated insight), and keep your include and exclude criteria on one canvas.
- **[Create a Real-Time Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_realtime_segment.htm&release=264.0.0&type=5)**  
    Create a real-time segment that completes on demand in milliseconds. To make the segment available in your real-time data graph, add the Segment ID and Timestamp fields from the segment membership DMO object to the real-time data graph. You can’t use a real-time segment with exclusion criteria and nested batch segments. You also can't use segment counts and manual publish with a real-time segment.
- **[Create a Waterfall Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_waterfall_segment.htm&release=264.0.0&type=5)**  
    If you’re running a campaign with multiple offers, use a waterfall segment to process a list of existing segments in a priority order. The primary goal is to ensure that an individual who qualifies for more than one segment is placed only into the highest-priority segment they match. This creates a series of mutually exclusive audiences, which is ideal for campaigns where you want to send customers only one, most-relevant offer.
- **[Create a Dynamic Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_dynamic_segment.htm&release=264.0.0&type=5)**  
    Create a dynamic segment based on a Data Model Object (DMO) and run segment queries without persisting data in Segment Membership DMOs. Define attribute filters with placeholders that accept dynamic values at execution time.
- **[Create a Segment from a Data Kit](https://help.salesforce.com/s/articleView?id=data.c360_a_create_segment_from_data_kit.htm&release=264.0.0&type=5)**  
    Instead of creating a segment from scratch in Data 360, use a predefined segment from a data kit. You can edit and fine-tune the segment.
- **[Segment Canvas](https://help.salesforce.com/s/articleView?id=data.c360_a_segment_canvas_interface.htm&release=264.0.0&type=5)**  
    Use the segment canvas in Data 360 to select direct and related attributes to narrow down a created segment to your target audience.
- **[Troubleshoot Segment Errors](https://help.salesforce.com/s/articleView?id=data.c360_a_segmentation_troubleshooting.htm&release=264.0.0&type=5)**  
    Get tips for solving the most common segment errors in Data 360.
- **[Segmentation Filter Examples](https://help.salesforce.com/s/articleView?id=data.c360_a_examples_of_segmentation_filters.htm&release=264.0.0&type=5)**  
    Review examples of filters for various types of segmentation use cases. Use these examples as a starting point for your segments, which you can tailor by adding more filters to fit your campaigns.
- **[Einstein Segments in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_segment_einstein.htm&release=264.0.0&type=5)**  
    Create segments with Einstein Segment Creation generative AI. Enter a high-level description of your segment and receive a suggested segment and all its attributes. Easily draft another segment by changing the description, or edit the segment’s attributes to make adjustments. After you’re satisfied with your segment, publish and activate it.
- **[Billing Considerations for Segmentation](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_segmentation.htm&release=264.0.0&type=5)**  
    Segmentation uses Data 360 for processing and publishing segment data. Use of segmentation impacts the consumption of credits in these usage types.