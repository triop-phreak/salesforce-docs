---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1b474fa624bcb6a9e9a3e9fb3aa9d905f8bfdf36ef54ec19af5d17a9f74f285
title: Actionable Segmentation for Crisis Support Center Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_crisis_center_actionable_segmentation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_crisis_center_actionable_segmentation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69c573d08c844fb3f0b616a6e45826ece7a597a9d678b182548e01558fde2c4d
description: Create follow-up lists of providers and clients using actionable list definitions and actionable lists. Actionable list definitions use Data Processing Engine to create datasets using information from different objects. Then, you can create actionable lists for follow-ups using these datasets.
products:
  - Health
release: "264"
---
# Actionable Segmentation for Crisis Support Center Management

Create follow-up lists of providers and clients using actionable list definitions and actionable lists. Actionable list definitions use Data Processing Engine to create datasets using information from different objects. Then, you can create actionable lists for follow-ups using these datasets.

Crisis center counselors follow up with clients and providers for a number of reasons. For example, a counselor has an agreement with multiple clients to periodically check in with them on specific dates. Using an actionable list definition created from Account, Case, and other required objects, you can create an actionable list that has a list of all the clients that need follow-ups. Then, you can select the fields you want to display as columns in the actionable list so counselors have a comprehensive view of the clients they need to follow up with.

Here are other scenarios where you can benefit from actionable lists in Crisis Support Center Management:

- Create a follow-up list of clients who have high suicide or self-harm risk levels.
- Create a follow-up list of facilities that have confirmed referral requests to coordinate the care of a client.
- Create a follow-up list of facilities that haven’t confirmed bed availability for referrals, so counselors can confirm the bed availability themselves and ensure timely care for a client.

To learn more about Actionable Segmentation and set it up in Crisis Support Center Management, see [Actionable Segmentation](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The linked Actionable Segmentation documentation provides steps to assign permission sets to users. Health Cloud users can ignore these steps as the Health Cloud Platform license comes with the Actionable Segmentation for Health Cloud permission set.

- **[Assign Permission Set for Actionable Segmentation in Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_crisis_center_assign_permission_set_for_actionable_segmentation.htm&release=264.0.0&type=5)**  
    Provide crisis center counselors and managers with the permission set required to use Actionable Segmentation in Crisis Support Center Management.