---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f46d9f2495abea0d76168a9d8a6d17eb5b2e3938594b7fc165cc395e9e3dd5f7
title: Event Integration with Amazon Eventbridge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ev_relay_eventbridge.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ev_relay_eventbridge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe0984ae2e1dfe48bca55586dd5983862b7b5130cc631ae8020ba85d189fc245
description: After creating the event relay in Salesforce, the event relay creates a partner event source in EventBridge. You associate the partner event source with an event bus. After you start the event relay in Salesforce, the event bus in EventBridge receives the events published and relayed from the Salesforce event bus. You can process the received events using AWS services.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Event Integration with Amazon Eventbridge

After creating the event relay in Salesforce, the event relay creates a partner event source in EventBridge. You associate the partner event source with an event bus. After you start the event relay in Salesforce, the event bus in EventBridge receives the events published and relayed from the Salesforce event bus. You can process the received events using AWS services.

![Event relay connection to a partner event source in Amazon EventBridge](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/ev-relay-partner-event-source.png)

For more information, see [Amazon EventBridge Partner Onboarding Guide](https://docs.aws.amazon.com/eventbridge/latest/onboarding/amazon_eventbridge_partner_onboarding_guide.html) in the AWS documentation.

## Process Events in Amazon EventBridge Using Rules

When you publish an event to the Salesforce event bus, Salesforce relays the event to AWS using the connection that is set up through the event relay configuration. After events are received in Amazon EventBridge from Salesforce, you can process the received events in EventBridge using rules.

Rules match incoming events in an event bus and assign them to targets. Use targets, such as AWS services, to perform actions on events. You can add one or more targets to a rule. With rules, you can filter on the payload so that you can send specific events to specific targets. For more information, see [Amazon EventBridge rules](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rules.html) and [Amazon EventBridge targets](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-targets.html) in the AWS documentation.

![Amazon EventBridge rules can have one more targets to process events](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/ev-relay-rules-targets.png)