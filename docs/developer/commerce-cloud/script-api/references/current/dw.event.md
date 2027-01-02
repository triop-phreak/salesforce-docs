---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c900a0a33a10d8a2965a2d6225107adc9c8641b63f20713b18f0bd3cf1227656
title: Package dw.event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.event.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab21629195cf72ab30f5176b32cd6d586e7a715903bdfb11e6e3d991d3fb8fa5
products:
  - B2C Commerce
---
# Package dw.event

## Classes

| Class                                                                          | Description                                                                                               |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| [EventManager](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.event.EventManager.md)                                       | Sends custom events to the endpoints configured for them in the Business Manager Event Routing screen.    |
| [EventQueueFullException](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.event.EventQueueFullException.md)                 | Thrown when an event cannot be accepted for asynchronous delivery because the event queue is at capacity. |
| [EventRateLimitExceededException](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.event.EventRateLimitExceededException.md) | Thrown when an event send exceeds the configured rate limit.                                              |
