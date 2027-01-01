---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7499ec2233d6ea6c7e92d81aafe8007c0bf6418fdda3c6bfb8575f4feae70973
title: Sending Events to Salesforce using API Destinations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ev_relay_send_events_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ev_relay_send_events_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1f192ab1dfe56051dc21827a94d375d9b89e0f4838bd75531711f65aab8399e
description: After processing the events in AWS, you can publish an event to Salesforce using an API destination. An API destination is an HTTP endpoint that an EventBridge rule can invoke.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Sending Events to Salesforce using API Destinations

After processing the events in AWS, you can publish an event to Salesforce using an API destination. An API destination is an HTTP endpoint that an EventBridge rule can invoke.

To publish an event to Salesforce, the API destination configuration contains the REST API endpoint of the platform event and performs a POST request to this endpoint. It uses the Salesforce org authentication credentials that you set. The sent event must be defined as a custom platform event in Salesforce. Subscribers that have been set up for this platform event, such as a flow or an Apex trigger, receive the sent platform event and can process it.

#### See Also

- [_AWS Documentation_: API Destinations](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-api-destinations.html)