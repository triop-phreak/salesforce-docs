---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbc25dc818c230fa712db627109b89d170ffe9c3d11997099d1d94ddfce4515b
title: List-Based Sends for Outbound Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/outbound_engagement_list_send_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.outbound_engagement_list_send_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e8c22b47baf09be6509f32ef98da0073f505054ebf2935b2920995cc5d6ab25
description: Use list-based sends to send an outbound engagement to multiple records from a list view. List-based sends support communications such as sending account statements to selected loyalty program members, resending a communication to selected recipients, or sending an event announcement to a selected group. The action passes the selected record IDs to the outbound engagement so that the flow can use recipient data when it sends the communication.
products:
  - Marketing Cloud Next
  - Loyalty Management
  - Cross Cloud
release: "264"
---
# List-Based Sends for Outbound Engagement

Use list-based sends to send an outbound engagement to multiple records from a list view. List-based sends support communications such as sending account statements to selected loyalty program members, resending a communication to selected recipients, or sending an event announcement to a selected group. The action passes the selected record IDs to the outbound engagement so that the flow can use recipient data when it sends the communication.

## How List-Based Sends Work

Users can send messages from a list view when an outbound engagement template is configured for that object's list page placement. To make it available for another object, create a manual-send outbound engagement template with a list page placement for that object. When a list-based send starts, the system creates an outbound engagement and adds the selected recipients.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-outbound_engagement-264-0-0-production-enus/8c2c725e-0946-4487-89e6-72625504bb97/images/icon_note.png)

Note You can select a maximum of 200 records to send messages at once.

- **[Send Outbound Engagements from a List View](https://help.salesforce.com/s/articleView?id=ind.outbound_engagement_list_send_steps.htm&release=264.0.0&type=5)**  
    Send an outbound engagement to selected records from a list view without creating a new campaign for each request.