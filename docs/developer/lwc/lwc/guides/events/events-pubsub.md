---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7964e53eeee29e117d6f5bbb5ac281a51b3579c0e6ae394c12fee04df9bfc6c0
title: Communicate Across the DOM
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/events/events-pubsub.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/events-pubsub.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b2304e792aef9e2dd08a000d15efeb4b55128651ac83069bb8f5ebcb8e52fb3
products:
  - Salesforce Platform
---
# Communicate Across the DOM

The easiest way to communicate between components that aren’t in the same DOM tree is to use Lightning message service (`lightning/messageService`). Consider using the publish-subscribe mechanism with the `pubsub` module only if you're working in containers that don't support Lightning Message Service. The `pubsub` module is no longer officially supported or actively maintained.

## Use Lightning Message Service

To communicate between components in a single Lightning page or across multiple pages, set up a Lightning message channel. The advantage over the publish-subscribe mechanism is that message channels aren’t restricted to a single page. Any component in a Lightning Experience application that listens for events on a message channel updates when it receives a message. It works between Lightning web components, Aura components, and Visualforce pages in any tab or in any pop-out window in Lightning Experience. It also works across namespaces.

To use Lightning Message Service:

1. [Declare a message channel using the LightningMessageChannel metadata type.](https://developer.salesforce.com/docs/platform/lwc/use/message-channel/use-message-channel-intro.md)
2. [Publish a message using the publish() function from the @salesforce/messageChannel module.](https://developer.salesforce.com/docs/platform/lwc/use/message-channel/use-message-channel-publish.md)
3. [Subscribe and unsubscribe to a message using the subscribe() and unsubscribe() functions from the @salesforce/messageChannel module.](https://developer.salesforce.com/docs/platform/lwc/use/message-channel/use-message-channel-subscribe.md)

## Use the `pubsub` Module

In containers that [don’t support](https://developer.salesforce.com/docs/platform/lwc/use/message-channel/use-message-channel-considerations.md) Lightning Messaging Service, use the `pubsub` module. Download the module from [github.com/developerforce/pubsub](https://github.com/developerforce/pubsub).

In a publish-subscribe pattern, one component publishes an event. Other components subscribe to receive and handle the event. Every component that subscribes to the event receives the event. The `pubsub` module restricts events to a single page. You must also manually unregister all components that are registered to `pubsub`.

**note:** The `pubsub` module is not officially supported or actively maintained.

**See Also**

- [_Salesforce Developers Blog_: Inter-Component Communication Patterns for Lightning Web Components](https://developer.salesforce.com/blogs/2021/05/inter-component-communication-patterns-for-lightning-web-components)
- [_Salesforce Developers Blog_: Step Up Your LWC Skills](https://developer.salesforce.com/blogs/2020/10/step-up-your-lwc-skills-part-1)
