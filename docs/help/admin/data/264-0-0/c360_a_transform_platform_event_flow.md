---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3090929f91e666cc5f232534717884915a5bbd1b5f5eb33f6a2308dbd2172615
title: Create a Data Transform Platform Event Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_transform_platform_event_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_transform_platform_event_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13a561c847e69db95e6461b9695d1df9a2797997eba2fc0aeaccb881076ebb7b
description: Create a platform-triggered flow for data transform event actions.
products:
  - Data 360
release: "264"
---
# Create a Data Transform Platform Event Flow

Create a platform-triggered flow for data transform event actions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note In some cases, running a platform event for data transforms can result in duplicate actions being performed. To prevent duplicate actions when running a platform event for data transforms, consider it in a decision condition, or alternatively create a data transform record event flow.

1. In Data Cloud, select **Setup**.
2. In the Quick Find box, enter Flows, and select **Flows**.
3. Click **New Flow**.
4. Select **View All**, then click **Platform Event—Triggered Flow**.
5. In the right pane, from the Choose Platform Event drop-down, select **Data Transform Event**.
    
    ![Choose Data Transform Event for flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_transform_flow1.png)
6. Under Advance Setting, choose the workflow user.
7. From the left pane, click to add an element. For example, add a decision action.
8. In the right pane, enter a label for the action.
9. Define the outcome details and condition requirements. You can add more conditions as needed.
    
    ![Define the outcome details and condition requirements.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_transform_flow2.png)
10. From the left pane, add an element to trigger the flow action based on the conditions. For example, you can select Run Batch Data Transform if the conditions are met and send an email if the conditions are not met.
    
    ![Choose an element to trigger the flow action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_transform_flow3.png)
11. Enter the details for the action.
    
    ![Search Actions for Run Batch Data Transform.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_transform_flow4.png)
12. Click **Save**.
13. Enter the flow label, click **Save**, and then click **Activate**.