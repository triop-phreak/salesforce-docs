---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e97c72a76bef4432a827e7147073732157d8c0048f6e4ff67764ab7df119f15a
title: Integrate Agents with Platform Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/platform-events/platform-events.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/platform-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b285d29d26018a54d94ef4fcfa141b05c1ad5295670e726881208656ffb9d21e
products:
  - Agentforce
---
# Integrate Agents with Platform Events

Use platform events to connect Agentforce agents to the event-driven integrations and automations that you've already built in your org. Agents can publish events to the Salesforce Event Bus, subscribe to events published by Apex, Flow, and external systems, and exchange events with other agents. After reading this guide, you can expose event-publishing Apex or Flow as an agent action and invoke an agent from an event subscriber.

## Why Use Events with Agents

Event-driven architectures and the [publish/subscribe pattern](https://architect.salesforce.com/decision-guides/event-driven#Publish___Subscribe) enable you to build decoupled, asynchronous systems that span multiple services. This architecture can absorb spikes in traffic, process messages in near real time, and take on new capabilities without redesigning existing integrations.

When you integrate agents through events, you can avoid scale bottlenecks. Async features, such as [Platform Events](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm) and [Change Data Capture](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm), help you to avoid the sObject transaction limits that can challenge high-scale use cases.

Think of agents as a natural extension of the eventing flows and Apex in your org. The agentic layer extends the business logic that you define in Apex and Flow with the generative and reasoning capabilities of large language models (LLMs).

![Diagram showing Agentforce and external agents as an agent layer that publishes events to and subscribes to events from the Salesforce Event Bus](https://developer.salesforce.com/media/platform-events/platform-events-agent-layer.png '{"class": "image-lg"}')

## Choose Between Events and External Services

- **Synchronous use cases**: If your agent must interact with an external system or agent in real time, skip events and expose that system with [External Services](https://help.salesforce.com/s/articleView?id=platform.external_services_custom_agent_actions.htm&type=5).
- **High-volume use cases**: For high-volume workloads, async event-driven integrations are a better pattern.

## Prerequisites

Before you integrate an agent with platform events, make sure that you have:

- A [platform event](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm) defined in your org, such as `Order_Escalation__e`.
- An [Agentforce agent](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm&type=5) in your org.
- Permission to create Apex classes, flows, and agent actions, and permission to publish and subscribe to the platform event.

## Publish Events from an Agent

Agents publish events to the Salesforce Event Bus through Apex and Flow. To implement this pattern, convert the Apex or flows that publish events into [custom agent actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_custom.htm&type=5).

### Example: Publish an Event with Apex

This invocable method publishes an `Order_Escalation__e` platform event and reports the result back to the agent. It assumes that the event defines `Order_Id__c` and `Reason__c` fields. Pay attention to the `EventBus.publish()` call and the `SaveResult` check, which is how the agent learns whether the publish succeeded.

```apex
public with sharing class PublishOrderEscalation {

    public class Request {
        @InvocableVariable(required=true label='Order ID' description='ID of the order to escalate')
        public String orderId;

        @InvocableVariable(required=true label='Reason' description='Why the order is being escalated')
        public String reason;
    }

    public class Result {
        @InvocableVariable(label='Published' description='True if the event was published')
        public Boolean isPublished;

        @InvocableVariable(label='Message' description='Details about the publish result')
        public String message;
    }

    @InvocableMethod(
        label='Publish Order Escalation'
        description='Publishes an Order_Escalation__e platform event to the Salesforce Event Bus.')
    public static List<Result> publish(List<Request> requests) {
        List<Order_Escalation__e> events = new List<Order_Escalation__e>();
        for (Request req : requests) {
            events.add(new Order_Escalation__e(
                Order_Id__c = req.orderId,
                Reason__c = req.reason));
        }

        List<Database.SaveResult> saveResults = EventBus.publish(events);

        List<Result> results = new List<Result>();
        for (Database.SaveResult sr : saveResults) {
            Result res = new Result();
            res.isPublished = sr.isSuccess();
            res.message = sr.isSuccess()
                ? 'Event published.'
                : sr.getErrors()[0].getMessage();
            results.add(res);
        }
        return results;
    }
}
```

To publish from a flow instead, use a Create Records element on the platform event object, and return a success or failure output to the agent.

After an agent publishes an event through a custom action, every subscriber to that event can react to it, including:

- Flows
- Apex triggers
- Lightning web components
- External systems integrated through Pub/Sub API or Event Relay

![Diagram showing agents publishing events to the Salesforce Event Bus and subscribers receiving those events](https://developer.salesforce.com/media/platform-events/platform-events-publish.png '{"class": "image-lg"}')

### Considerations for Publishing Events

- **Return the publish result to the agent.** Return success or failure from the action, as in the example, so the agent can tell the user or retry when a publish fails.
- **Delivery is asynchronous.** A successful publish means the event reached the Event Bus, not that subscribers have processed it. The agent can't assume that downstream work is complete.
- **Check publish behavior.** The platform event's publish behavior setting determines whether the event is published immediately or after the transaction commits. Choose the setting that matches how the agent action is used.
- **Watch allocations and limits.** Platform event publishing counts against event allocation and Apex governor limits. See [Platform Event Allocations](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm) for current values.

For a demo of a Pub/Sub API client that consumes events published by an agent, see [this video](https://www.youtube.com/watch?v=ZnciZgvDLOA).

To learn more, see:

- [Publish Event Messages with Apex](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_publish_apex.htm)
- [Publish Event Messages with Flows](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_publish_flow.htm)
- [Create a Custom Agent Action](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_custom.htm&type=5)

## Subscribe to Events with an Agent

On the subscriber side, a platform event can invoke an agent in either of these ways:

- A platform event-triggered [flow](https://help.salesforce.com/s/articleView?id=ai.agent_custom_invocable_action_flow_set_up.htm&type=5) that invokes the agent.
- An [Apex](https://help.salesforce.com/s/articleView?id=ai.agent_custom_invocable_action_apex_example.htm&type=5) platform event trigger that invokes the agent.

Agentforce can then react to events published by flows and Apex in your org, and by external integrations that publish events through APIs such as Pub/Sub API.

![Diagram showing publishers such as Apex and Flow publishing events to the Salesforce Event Bus, and subscribing Apex and flows invoking agents](https://developer.salesforce.com/media/platform-events/platform-events-subscribe.png '{"class": "image-lg"}')

To learn more, see:

- **Flow**
  - [Subscribe to Platform Event Messages with Flows](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_subscribe_flow.htm)
  - [Set Up a Custom Agent Invocable Action in Flow Builder](https://help.salesforce.com/s/articleView?id=ai.agent_custom_invocable_action_flow_set_up.htm&type=5)
- **Apex**
  - [Subscribe to Platform Event Notifications with Apex Triggers](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_subscribe_apex.htm)
  - [Custom Agent Invocable Action: Example Apex Class](https://help.salesforce.com/s/articleView?id=ai.agent_custom_invocable_action_apex_example.htm&type=5)

## Integrate with Other Agents Using Events

You can also use events to integrate Agentforce with agents running in other systems.

For real-time interactions with an external system or agent, see [Choose Between Events and External Services](#choose-between-events-and-external-services).

### Example: Agentforce and Amazon Bedrock Agents

[Event Relay](https://help.salesforce.com/s/articleView?id=platform.ev_relay_intro.htm&type=5) is a no-code way to deliver events from the Salesforce Event Bus to Amazon EventBridge for event-driven integration with AWS. For more information, see [this Medium article](https://medium.com/salesforce-architects/achieve-architectural-efficiency-with-event-relays-c8d4ec7f07af).

This example assumes that you've already configured Event Relay and an Amazon EventBridge event bus. In a multi-agent integration with Agentforce, Amazon Bedrock Agents, and platform events:

1. An Agentforce agent publishes a platform event to the Salesforce Event Bus.
2. Event Relay delivers the event to Amazon EventBridge.
3. EventBridge routes the event to AWS services such as Lambda, S3, and Bedrock Agents.
4. The Bedrock agents react to the event. They can then drive custom apps in AWS or send data back to update Salesforce through Pub/Sub API.

![Diagram showing agents in Salesforce and AWS integrated through platform events, Event Relay, EventBridge, Lambda, and Pub/Sub API](https://developer.salesforce.com/media/platform-events/platform-events-aws-integration.png '{"class": "image-lg"}')

In the diagram, a Lambda function invokes the Bedrock agent. A second Lambda function then publishes an event back to the Salesforce Event Bus through Pub/Sub API. A flow or Apex invokes Agentforce to take action on that event.

For more details, watch the TDX '25 talk [Integrate AWS and Agentforce with Platform Events](https://www.salesforce.com/plus/experience/tdx_2025/series/developers_at_tdx_2025/episode/episode-s1e21).

## Tips

- Expose your existing event-driven flows and Apex to agents as custom actions instead of rebuilding that logic.
- Make subscribers idempotent. Event delivery can include replays, so a subscriber that invokes an agent should handle the same event more than once safely.
- Keep event payloads small. Include record IDs and key fields, and let the agent or subscriber look up the rest.
- Use a dedicated platform event for each agent use case so that subscribers can filter and react without parsing a generic payload.

## See Also

- [Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm)
- [Event Relay Help documentation](https://help.salesforce.com/s/articleView?id=platform.ev_relay_intro.htm&type=5)
- [Pub/Sub API Developer Guide](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/intro.html)
- [Salesforce Architects Decision Guide: Event-Driven Architecture](https://architect.salesforce.com/decision-guides/event-driven#Publish___Subscribe)
- [Create a Custom Agent Action](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_custom.htm&type=5)
