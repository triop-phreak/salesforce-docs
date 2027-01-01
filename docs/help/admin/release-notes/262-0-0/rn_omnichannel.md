---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccc4bea0d2152369e52c55dbb89f04c8380890d19a6945f405597bcfdb571aa6
title: Routing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_omnichannel.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_omnichannel.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1f42a95fa5298afab73b5670f09a983a3eb9aba4ecf7c794680a65dd0130295
description: Save time and effort by automatically routing work items with Omni-Channel. Take advantage of the latest features to achieve optimal results.
products:
  - Cross Cloud
release: "262"
---
# Routing

Save time and effort by automatically routing work items with Omni-Channel. Take advantage of the latest features to achieve optimal results.

- **[Transfer Your Salesforce Voice Agentforce Agent Conversations to a Service Rep in Agentforce Contact Centers](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnichannel_AI_afcc_convo.htm&release=262.0.0&type=5)**  
    Make sure that your customers always get the help they need by escalating complex issues from an AI agent to a service rep in Salesforce Voice channels. By using the Escalation topic and an outbound Omni-Channel flow, your Agentforce agents can now easily route Salesforce Voice conversations along with their full history to the right destination. Agentforce Contact Centers in the Salesforce Voice (Native Telephony) model now fully support these escalation capabilities.
- **[Control Queue Access for Superiors in the Role Hierarchy](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnichannel_queues_hierarchies.htm&release=262.0.0&type=5)**  
    To better control record sharing, use the Grant Access Using Hierarchies setting on queues to choose whether records shared with queue members are also shared with their superiors. Previously, superiors were always added to queues by default and often received too many email notifications.
- **[Standard Omni-Channel Is Scheduled for Retirement](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnichannel_stnd_eol.htm&release=262.0.0&type=5)**  
    Standard Omni-Channel is scheduled for retirement in Summer ‘26. To make sure that your users maintain their routing workflows and gain access to the latest features, Salesforce automatically upgrades your org to Enhanced Omni-Channel during the Summer ‘26 rollout.
- **[Schedule Work Items to Route at a Specific Date and Time](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnichannel_schedule_work.htm&release=262.0.0&type=5)**  
    You can now set a specific date and time for work items to to be routed in the future instead of adding them immediately to the routing backlog. This change helps your teams manage callbacks and follow-ups by matching work with available reps only when the scheduled time passes. Supervisors can also track these scheduled items directly within the Command Center for Service backlog.
- **[Route Work Based on Original Request Date](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnichannel_custom_requested_date.htm&release=262.0.0&type=5)**  
    Prioritize work items based on when they were first requested instead of when they entered a queue. Use original record timestamps to keep older tasks at the front of the queue. This helps you prioritize transferred work items or callback retries based on their initial request time.
- **[Stabilize Rep Experience by Preventing Calls Before Reps Are Ready](https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_connector_readiness.htm&release=262.0.0&type=5)**  
    Keep Omni-Channel from assigning work to your service reps before their telephony connector has fully loaded. Voice Connector Readiness Check lets reps know that Salesforce is still working to make them available and prevents them from receiving work. After single sign-on (SSO) is complete and their Voice connector is ready, the calls come rolling in. By default, an additional base-level check makes sure that reps are accurately configured for the contact center before they can access voice or blended (voice plus other channel) presence statuses.
- **[Connect Your Users to AI Agents and Enhanced Bots Faster](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnichannel_connect_users_to_ai_agents_faster.htm&release=262.0.0&type=5)**  
    Eliminate unnecessary communication steps when routing to bots to make routing more efficient. Conversations now skip the pending service request process and move directly to an accepted state. Your users receive immediate responses because bots join conversations without waiting for synchronous confirmation.
- **[Customize Your Supervisor Experience with Command Center for Service V2](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnichannel_cc_for_service_v2.htm&release=262.0.0&type=5)**  
    Transform how your supervisors monitor contact center operations. Build custom layouts that display real-time and historical metrics side-by-side with other Lightning App Builder components. Command Center for Service V2 introduces a flexible and modular workspace that you can configure using the Lightning App Builder.
- **[Filter by Team in Command Center for Service V2](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnichannel_filter_team_ccv2.htm&release=262.0.0&type=5)**  
    Use the Teams filter in Command Center for Service V2 to narrow your views by team. Available in any Command Center for Service V2 Live Cards and In-Progress Work component that supports filtering, supervisors can use it to focus on segments like Tier 1 Support, Escalations, or Sales.
- **[Monitor Customer Sentiment in the In-Progress Work Component](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnichannel_monitor_sentiment.htm&release=262.0.0&type=5)**  
    View real-time customer sentiment in the In-Progress Work component with the User Sentiment column. Supervisors can quickly identify interactions requiring attention by viewing sentiment indicators (Positive, Neutral, or Negative) alongside active work items.
- **[Monitor Wait Time and Presence Status with Live Cards](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnichannel_wait_time_presence_status.htm&release=262.0.0&type=5)**  
    Track customer wait times and service rep availability with Live Card metrics in Command Center for Service V2. Use Wait Time to see wait times of all work items in the backlog and Presence Status to understand count of service reps with the indicated presence status.