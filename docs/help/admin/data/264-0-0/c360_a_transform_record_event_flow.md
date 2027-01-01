---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bd15fb4891bfea2838ac8a16dd074cede8c9b251e722162c94e4e4c404cdfbc
title: Create a Data Transform Record Event Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_transform_record_event_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_transform_record_event_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cc43be265e496afeceb33f617b34bf4ddd8aceea0428905fb8454a7a0e1a1b1
description: Create a record-triggered flow for data transform event actions. With a record-triggered flow, you can update another record, send a notification, or initiate a process.
products:
  - Data 360
release: "264"
---
# Create a Data Transform Record Event Flow

Create a record-triggered flow for data transform event actions. With a record-triggered flow, you can update another record, send a notification, or initiate a process.

1. In Data Cloud, select **Setup**.
2. In the Quick Find box, enter Flows, and select **Flows**.
3. Click **New Flow**.
4. Select **View All**, then click **Record-Triggered Flow**.
5. In the right pane, from the Select Object drop-down, select the Data Transform object.
6. Select when to trigger the flow.
7. From the Condition Requirements dropdown, select **All Conditions Are Met (AND)**.
8. Define the condition. In this example, the transform CleanEngagementRecord is specified and the Data Transform Status value is set to Error. You can then add an action based on the condition requirements.
    
    ![Configure the record-triggered flow for data transform event actions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_transform_flow5.png)