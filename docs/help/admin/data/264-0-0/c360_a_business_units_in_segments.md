---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 288d4ec46348f819b9749fc761dbb1428a67345bc714571a9e3e992209205b03
title: Multiple Marketing Cloud Engagement Business Units in Segments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_business_units_in_segments.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_business_units_in_segments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e828909f210f6caecad5b682501808a6d17779f86c1829f3cb3f9c04be8226c8
description: Filter segments by business unit (BU) to determine the true size of segments for campaign planning. If segments aren’t filtered by business unit, the difference between a Data 360 segment population and Marketing Cloud Engagement data extension count can be significant.
products:
  - Data 360
release: "264"
---
# Multiple Marketing Cloud Engagement Business Units in Segments

Filter segments by business unit (BU) to determine the true size of segments for campaign planning. If segments aren’t filtered by business unit, the difference between a Data 360 segment population and Marketing Cloud Engagement data extension count can be significant.

- In Data 360 Setup, make sure that Allow Profile Business Unit Mapping Data is enabled.

1. For new and existing segments, add another rule.
2. Select the Affiliation entity from the attribute library under Related Attributes.
3. Drag the Affiliated To attribute to the segmentation canvas.
4. Use an Is Equal To operator and enter a Business Unit Value (MID) for the segment.