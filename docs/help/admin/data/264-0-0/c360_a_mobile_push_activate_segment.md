---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f12f5afceab4401d3368678180fec09bffcf2404edead1f63fc79facf6a51c3
title: Activate the Segment and Add Related Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_mobile_push_activate_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_mobile_push_activate_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01418cccee7529f90f740c72260cdf0c16745a916332d38473bdf19d2ff3a793
description: When your segment is complete, the next step is to activate it, add, and filter related attributes in Data 360.
products:
  - Data 360
release: "264"
---
# Activate the Segment and Add Related Attributes

When your segment is complete, the next step is to activate it, add, and filter related attributes in Data 360.

Set up a Marketing Cloud Engagement activation target before creating an activation.

1. On the Data 360 Segment tab, select the **Push Loyalty Campaign** segment.
2. In the Activations section of the segment record, click **New**.
    
    ![Push Loyalty Campaign segment record and orange box around the New button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_NewActivation_RA.jpg)
3. For the destination of the segment data (the activation target), select **MC\_Activation**.
4. Confirm that the activation membership is Unified Individual and click **Continue**.
5. Click the **\+ Select** button for Mobile App (MobilePush) as the contact point (channel) for the campaign and then click **Next**.
6. The campaign has placeholders for personalization to include the customer’s first name and previous and new tier levels. To send this information to Marketing Cloud Engagement, click **Add Attributes**.
    
    ![New Activation screen with orange box around Add Attributes button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/cdp_NewActivation_AddRA.png)
7. From the direct attribute list, drag **First Name** to the canvas.
8. From the related attribute list, navigate to Loyalty Program Member and select the attribute **Program Name** and select a path.
9. For Loyalty Member Tier, select the **Loyalty Tier** and **Previous Loyalty Tier** attributes.
    
    ![Add Attributes to activation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/AddAttributes_rel_guide_Jan2023.png)
10. Confirm and click **Save**.
11. Click **Add Filters** to further define the campaign.
    1. To see only members whose loyalty tier has changed in a certain number of days, drag the **Last Modified Date** attribute to the canvas.
    2. For Operator, select **Last Number of Days**, and enter 7 for the number of days.
    3. To see members who have Loyalty Member Tier of Gold, drag the **Loyalty Member Tier** attribute to the canvas.
    4. For Operator, select **Is Equal To**, and enter Gold.
    5. Finally, to see members who haven't redeemed their rewards yet, drag the **Loyalty Member Tier Benefit** attribute to the canvas.
    6. For Operator, select **Is Equal To**, and enter Not-Redeemed.
12. Click **Done** and then **Save**.
13. To reduce the number of results, set a limit of the applicable attributes relevant to this campaign. Set Max. # of Attribute Values to 1.
14. For Sort By field, select **Last Modified Date**, and select **Most Recent** to define how to sort the date.
15. Click **Next**.
16. Name the activation Loyalty Tier Change Benefits, and click **Done**.

The activation is sent to Marketing Cloud Engagement.