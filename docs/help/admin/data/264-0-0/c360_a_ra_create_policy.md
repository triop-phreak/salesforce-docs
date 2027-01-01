---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c92a9f3376dae4b065377ed9255089bb63012ba35ad9f49355365ddd00801697
title: Create the Policy Segment in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ra_create_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ra_create_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4ea6bd0ffa544d7506096ba234fdc237f895c39e6cbb4e7dab914daba054411
description: Create an audience segment for the auto policy welcome journey.
products:
  - Data 360
release: "264"
---
# Create the Policy Segment in Data 360

Create an audience segment for the auto policy welcome journey.

1. Log in to Data 360.
2. From the **Segments** tab, click **New**.
3. Select the Unified Individual DMO to base the new audience segment on.
4. Name the segment New Auto Policy Holders, add a description, and select a publish schedule of 24 hours.
5. Add a start date and time and an expiration date, and click **Save**.
6. To build the segment, click **Edit Rules**.
7. From the attributes list, select **RA\_PolicyInformation\_02** and select **Starting Date**.
8. Drag the **Starting Date** attribute to the canvas.
9. Set the Operator to **Last Number of Days** and add 30 in the Number of Days field.
10. Click **Done**.
11. From the attributes list, select **Has a Policy** and drag the attribute to the canvas.
12. Select Aggregation to **Count**, Operator to **At Least**, and Value to **1**.
13. Set the Operator to **Is Equal To** and Value to **TRUE**.
    
    ![Add Attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/SegmentFilter.png)
14. Click **Done** and then **Save**.

#### See Also

- [_Salesforce Help_: Segmentation Filters vs. Activation Filters](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_vs_segmentation_filters.htm&release=264.0.0&type=5 "Segmentation and activation use different filters for different purposes. Apply filters to a segment to narrow your audience. Use activation filters to narrow down relevant values with related attributes that personalize messages.")
- [_Salesforce Help_: Create a Segment in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&type=5&language=en_US)
- [_Salesforce Help_: Segment Your Data with Attributes](https://help.salesforce.com/s/articleView?id=data.c360_a_segmentation_interface.htm&type=5&language=en_US)