---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 649367a1110698be475ef7334e62b7a8efee35da32829c4c43fdfece7cf2ffdd
title: Send Mass Notifications or Wait for Events with Asynchronous Broadcast Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_builder_broadcast_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_broadcast_flows.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 024f029e2fff1d4255aa913b803b7e09db3800c32f4e0d88fe907d0cfb18fb76
description: You can now set broadcast flows to run asynchronously. By running the flow asynchronously, you can send notifications to larger audiences or to add Wait elements to the flow. That means you can resume the flow after a certain event triggers, like if a customer opens an email.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Send Mass Notifications or Wait for Events with Asynchronous Broadcast Flows

You can now set broadcast flows to run asynchronously. By running the flow asynchronously, you can send notifications to larger audiences or to add Wait elements to the flow. That means you can resume the flow after a certain event triggers, like if a customer opens an email.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions. Broadcast flows are also available for Marketing Cloud Growth and Marketing Cloud Advanced editions with Data 360.

**How:** To run a broadcast flow asynchronously, in the Start element, select **Async** as the run type. With asynchronous broadcast flows you can add Wait elements to the flow. If an asynchronous broadcast flow is referenced in another flow through a subflow element, the asynchronous broadcast flow starts in a separate transaction while the parent flow continues.

#### See Also

- [_Salesforce Help_: Create a Broadcast Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_broadcast_flow.htm&language=en_US)