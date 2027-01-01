---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ddd8c3b39cd7b222659b16e7cb2f38e3fa886ce4d8da633d4219130556314f9
title: Create the Audience Segment in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_mobile_push_create_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_mobile_push_create_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4559c4188aa4530ae3b7b0d203fa858fdbc77db1cc5f5ae12355d2ecccb6ae9c
description: In Data 360 create an audience segment for a gold status notification campaign.
products:
  - Data 360
release: "264"
---
# Create the Audience Segment in Data 360

In Data 360 create an audience segment for a gold status notification campaign.

1. Log in to Data 360.
2. From the **Segments** tab, click **New**.
3. To base the new audience segment, select the Unified Individual DMO.
4. Name the segment Push Loyalty Campaign, add a description, and select a publish schedule of 24 hours.
5. Add a start date and time and an expiration date, and click **Save**.
6. From the related attributes list, select **Loyalty Program Member** and select **Loyalty Program Tier**.
7. Drag the **Loyalty Member Tier Change** attribute to the canvas.
8. Set Aggregation to **Count**, Operator to **At Least**, and Value to **1**.
9. Under Attribute, set the Operator to **Is Equal To** and Value to **T** for true.
10. Drag the **Loyalty Tier** attribute to the canvas.
11. Under Attribute, set the Operator to **Is Equal To** and Value to **Gold**.
12. Drag the **Loyalty Member Tier Benefit** attribute to the canvas.
13. Under Attribute, set the Operator to **Is Equal To** and Value to **Not-Redeemed** for true.
    
    ![Loyalty Program Member attributes for the new segment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/cdp_mobile_push_use_case_loyalty_member.jpg)
14. Click **Done** and then click **Save**.