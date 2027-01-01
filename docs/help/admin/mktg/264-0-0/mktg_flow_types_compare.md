---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8416c4015f92081d439583683bfed24206779f722c34a688fe6813035c3aee12
title: Comparison of Marketing-Oriented Flow Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_flow_types_compare.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_flow_types_compare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f17c8b705545a8d9618ee7c2197e4def90eab1c0594565bff9e8d741ecf543f
description: With Marketing Cloud Next, you can create several types of flows that help you implement your marketing use cases. When you add flows to your campaigns, it’s important to understand the abilities and usage considerations for each flow type.
products:
  - Marketing
release: "264"
---
# Comparison of Marketing-Oriented Flow Types

With Marketing Cloud Next, you can create several types of flows that help you implement your marketing use cases. When you add flows to your campaigns, it’s important to understand the abilities and usage considerations for each flow type.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

## Activation-Triggered Flow

An [activation-triggered flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_activation_triggered_flow.htm&language=en_US) runs when an activation is published. For example, if a customer receives an email but doesn’t open it, an activation-triggered flow can send their information to Google Ads via an activation so that they receive a targeted ad.

Records are added to an activation-triggered flow based on the segment publishing schedule. Depending on how the segment is configured, a refresh can happen as often as every 10 minutes for an incremental refresh to every 24 hours for a standard refresh. You can also trigger a refresh manually.

## Automation Event-Triggered Flow

An [automation event-triggered flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_automation_event_triggered_flow.htm&language=en_US) runs when an event occurs. For example, use an automation event-triggered flow to add a customer to a welcome flow after they submit a registration form. Alternatively, use [engagement signals](https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals_configure.htm&language=en_US) to define custom events.

For built-in automation events and custom events, the flow is executed within about 15 minutes after the triggering event occurs.

## Broadcast Flow

A [broadcast flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_broadcast_flow.htm&language=en_US) uses dynamic segments to determine eligibility. Segment membership is determined after the broadcast flow starts.

For example, use a broadcast flow to send a daily promotional email to a dynamic segment of all customers in a region by specifying a postal code in an API call to update the segment.

Execute a broadcast flow programmatically by issuing an [API request](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_rest.htm&language=en_US) or [Apex call](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_apex_invoke_a_flow_from_apex.htm&language=en_US). Broadcast flows can also be [executed by another flow](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_subflow.htm&language=en_US).

## On-Demand Flow

An on-demand flow is triggered as-needed for high-priority use cases.

For example, use an on-demand flow to send an order confirmation email after a customer makes a purchase. An API request that triggers an on-demand flow can include information about the event, such as the order ID or purchase amount.

Execute an on-demand flow programmatically by issuing an [API request](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_rest.htm&language=en_US) or [Apex call](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_apex_invoke_a_flow_from_apex.htm&language=en_US).

## Audience Flow

An [audience flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_audience.htm&language=en_US&type=5) targets a specific group of people: segment members, list members, campaign members, or a subgroup based on record criteria.Audience flows run on a schedule or can be executed immediately.

For example, use a segment- flow to send a monthly preferred customer email to all customers who have made over $1,000 in purchases over the past 12 months.

A scheduled audience flow can run once or on a recurring basis. A recurring audience flow can run as often as every hour.

For scheduled segment flows, you can configure the start step to publish the target segment immediately before running the flow. This option helps ensure that segment membership is as up to date as possible.If you don't republish before running the flow, the segment defaults to its defined publishing schedule.

#### See Also

- [_Salesforce Help_: Automate Data Delivery with Activation-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_activation_triggered_flow.htm&language=en_US)
- [_Salesforce Help_: Create a Broadcast Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_broadcast_flow.htm&language=en_US)
- [_Salesforce Help_: Build Automation Event-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_automation_event_triggered_flow.htm&language=en_US)
- [_Salesforce Help_: On-Demand Flows](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_on_demand.htm&language=en_US)
- [_Salesforce Help_: Segment-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_trigger_segment.htm&language=en_US)