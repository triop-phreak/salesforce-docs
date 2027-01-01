---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a6f2e8bee00130c1d8889f22c6357515b13fb778efb8ce0d68e8a127a3da8a4
title: Get Started
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 132a33bea7d7a90d97ce00d2b570af13584ff6bb6d0f848036fdc9eca3b022fc
description: By using Event Relay in Salesforce with Amazon EventBridge in AWS, your Salesforce event-driven apps can use AWS services to process events or send events to third-party and SaaS integrations. You can also send platform events from AWS to Salesforce, where subscribers can process them using Salesforce Platform capabilities.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Get Started

By using Event Relay in Salesforce with Amazon EventBridge in AWS, your Salesforce event-driven apps can use AWS services to process events or send events to third-party and SaaS integrations. You can also send platform events from AWS to Salesforce, where subscribers can process them using Salesforce Platform capabilities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: Government Cloud</td></tr></tbody></table>

## Bidirectional Event Flow Between Salesforce and AWS

With Event Relay, you don’t need an integration app to subscribe to events from Salesforce and publish them to AWS. After you set up an event relay, each custom platform event or change data capture event that is published to the Salesforce event bus is automatically forwarded to an event bus in Amazon EventBridge.

Also, you can publish event messages from AWS back to Salesforce using EventBridge API destinations. The bidirectional event flow between Salesforce and AWS enables your event-driven apps to use the capabilities of AWS services and the Salesforce Platform.

![Event relay for the Salesforce event bus and Amazon EventBridge](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/ev-relay-overview-diagram.png)

## Managed Event Stream

Event relay subscribes to the events in the channel and streams them from the Salesforce event bus to EventBridge. Event relay keeps track of the point in the stream where the last event was sent to EventBridge. If transient errors occur, such as connectivity issues, event relay resumes automatically after the errors are resolved. It attempts to resume the event stream from where it left off, if possible. Also, you can monitor the status of your event relays, and can change the status by starting, pausing, and stopping an event relay.

## Additional Resources

To learn more about Amazon EventBridge, see [What Is Amazon EventBridge?](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html) in the AWS documentation. To learn more about event relay and platform events, refer to these resources.

- Video: [Salesforce Platform and AWS](https://salesforce.vidyard.com/watch/e178t1pitovatPThuDCmZf). This video covers event relays and another product that integrates with Amazon DynamoDB.
- Trailhead: [Platform Events Basics](https://trailhead.salesforce.com/en/content/learn/modules/platform_events_basics)
- Trailhead: [Change Data Capture Basics](https://trailhead.salesforce.com/en/content/learn/modules/change-data-capture)
- [Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm)
- [Change Data Capture Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm)

- **[Event Integration with Amazon Eventbridge](https://help.salesforce.com/s/articleView?id=platform.ev_relay_eventbridge.htm&release=264.0.0&type=5)**  
    After creating the event relay in Salesforce, the event relay creates a partner event source in EventBridge. You associate the partner event source with an event bus. After you start the event relay in Salesforce, the event bus in EventBridge receives the events published and relayed from the Salesforce event bus. You can process the received events using AWS services.
- **[Sending Events to Salesforce using API Destinations](https://help.salesforce.com/s/articleView?id=platform.ev_relay_send_events_salesforce.htm&release=264.0.0&type=5)**  
    After processing the events in AWS, you can publish an event to Salesforce using an API destination. An API destination is an HTTP endpoint that an EventBridge rule can invoke.
- **[Event Relays in Setup](https://help.salesforce.com/s/articleView?id=platform.ev_relay_ui.htm&release=264.0.0&type=5)**  
    An event relay is a set of event configurations and a connection to a partner event source in Amazon EvenBridge. An event relay streams events from the Salesforce event bus to EventBridge. You can create an event relay in Setup.
- **[Event Channels](https://help.salesforce.com/s/articleView?id=platform.ev_relay_components.htm&release=264.0.0&type=5)**  
    An event relay uses an event channel. A channel is a stream of events in the Salesforce event bus. A single channel can contain multiple types of platform events, including real-time event monitoring events, or change data capture events.
- **[Event Relay Security](https://help.salesforce.com/s/articleView?id=platform.ev_relay_security.htm&release=264.0.0&type=5)**  
    Event relays send events to Amazon EventBridge securely using HTTP/1.1 with TLS. Event data is encrypted while in transit over the web. Salesforce is a registered partner of Amazon EventBridge and uses EventBridge Partner APIs to send events to Amazon EventBridge.
- **[Event Type, Size, and Features](https://help.salesforce.com/s/articleView?id=platform.ev_relay_feature_support.htm&release=264.0.0&type=5)**  
    Check out what event types and features are supported with event relays.
- **[Event Relay Considerations](https://help.salesforce.com/s/articleView?id=platform.ev_relay_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when using Event Relay.
- **[Event Relay Allocations](https://help.salesforce.com/s/articleView?id=platform.ev_relay_allocations.htm&release=264.0.0&type=5)**  
    Check out allocations related to the event relays that you can create and events relayed to Amazon EventBridge.