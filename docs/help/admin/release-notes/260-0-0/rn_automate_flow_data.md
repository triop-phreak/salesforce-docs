---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7edb3d21a5b4ebdb7d585dc8808278b278ce56821c5d45492ced0560272ed92
title: Flow Data 360 Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_data.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f413224cd48be7998a65115a8e14d3dbd18e96ee3948cc45bbdacd7622d38936
description: Send messages to large audiences and use Wait elements with asynchronous broadcast flows. Use decisions, exit rules, reentry conditions, and more in activation-triggered flows. Access segment-triggered, automation event-triggered, and on-demand flows with a Data 360 license.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Flow Data 360 Updates

Send messages to large audiences and use Wait elements with asynchronous broadcast flows. Use decisions, exit rules, reentry conditions, and more in activation-triggered flows. Access segment-triggered, automation event-triggered, and on-demand flows with a Data 360 license.

- **[Send Mass Notifications or Wait for Events with Asynchronous Broadcast Flows](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_broadcast_flows.htm&release=260&type=5)**  
    You can now set broadcast flows to run asynchronously. By running the flow asynchronously, you can send notifications to larger audiences or to add Wait elements to the flow. That means you can resume the flow after a certain event triggers, like if a customer opens an email.
- **[Use Decisions, Add Exit Rules, and More with Enhancements to Activation-Triggered Flows](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_activation_triggered_flows.htm&release=260&type=5)**  
    In activation-triggered flows, you can now use the Decision element, add exit and reentry conditions, pause an active flow, and in the Transform element, map activation data up to 5 levels deep.
- **[Use Flows with Data 360 Licenses and Increased Rate Limits](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_marketing_cloud_data_360_license_rate_limits.htm&release=260&type=5)**  
    Use segment-triggered, automation event-triggered, and on-demand flows in Data 360 with a Data 360 license. For example, create flows that trigger on segments or events or trigger flows via API from external systems. Create and use custom automation events in your flows. Data 360, Marketing Cloud Growth, and Marketing Cloud Advanced customers can now process up to 15 million actions per hour per org.
- **[Label for Custom Real-Time Data Graph Event Was Changed](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_marketing_cloud_data_graph_label_change.htm&release=260&type=5)**  
    The label for the Custom Real-Time Data Graph Event automation event is now Real-Time Data Graph Record Change.

#### See Also

- [_Release Notes_: Trigger Data 360 Activations Directly from a Flow (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_API_Activation.htm&release=260&type=5 "Create an API activation in Data 360 and trigger it from Flow Builder by using an API call. API activation expands where and how you can initiate activations. You can trigger activations mid-flow, precisely when they’re most impactful, independent of how a flow is triggered. This gives you the flexibility to start activations based on any Salesforce event, independent of a segment publish schedule.")