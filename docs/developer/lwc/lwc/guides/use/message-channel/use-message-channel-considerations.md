---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4f621d19d956b07ae07823093ff646ba7a597000811a5dadd9fda8b03e7b72c
title: Lightning Message Service Limitations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/message-channel/use-message-channel-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13cfb0e9969fa733fa9fe5de66f801e1c0acbd2bf64f2255b0cf04017cdbec72
products:
  - Salesforce Platform
---
# Lightning Message Service Limitations

Keep the following in mind when working with Lightning message service.

Lightning message service supports only the following experiences:

- Lightning Experience standard navigation
- Lightning Experience console navigation
- Salesforce mobile app for Aura and Lightning Web Components, but not for Visualforce pages
- Lightning components used in Aura and LWR-based Experience Builder sites.

  **note:** Lightning Message Service doesn't work with Salesforce Tabs + Visualforce sites or with Visualforce pages in Experience Builder sites.

In containers that don’t support Lightning messaging service, use the `pubsub` module. Download the module from [github.com/developerforce/pubsub](https://github.com/developerforce/pubsub).

**note:** The `pubsub` module is not officially supported or actively maintained.

When including message channels in packages that you publish on AppExchange, 1GP and 2GP packages are supported.

For Lightning web components, you can define the scope of where subscribing components receive messages in your application only when using `@wire(MessageContext)`.

If your component uses Lightning message service to publish a message, that message is constrained by the iframe boundary. To work around this limitation, use the [`sforce.one.subscribe()` and `sforce.one.unsubscribe()` methods](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/message_channel_subscribe.htm).
