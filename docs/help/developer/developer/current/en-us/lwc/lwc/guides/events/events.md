---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2dc584db39bc519b5ce4c556ccc1513cd5036fe9a396ad5759dffe54b0d935c
title: Communicate with Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/events/events.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dc471f08019d2c0c2eda9d394c7edbd5f087b3a958475d0649b47d27e509817
products:
  - Salesforce Platform
---
# Communicate with Events

Lightning web components dispatch standard DOM events. Components can also create and dispatch custom events. Use events to communicate up the component containment hierarchy. For example, a child component, `c-todo-item`, dispatches an event to tell its parent, `c-todo-app`, that a user selected it.

Events in Lightning web components are built on [DOM Events](https://dom.spec.whatwg.org/#events), a collection of APIs and objects available in every browser.

The DOM events system is a programming design pattern that includes these elements.

- An event name, called a type
- A configuration to initialize the event
- A JavaScript object that emits the event

To create events, we strongly recommend using the `CustomEvent` interface. In Lightning web components, `CustomEvent` provides a more consistent experience across browsers. It requires no setup or boilerplate, and it allows you to pass any kind of data via the `detail` property, which makes it flexible.

Lightning web components implement the `EventTarget` interface, which allows them to dispatch events, listen for events, and handle events. Learn more about events in this section:

- [Create and Dispatch Events](https://developer.salesforce.com/docs/platform/lwc/guide/events-create-dispatch.md)
- [Handle Events](https://developer.salesforce.com/docs/platform/lwc/guide/events-handling.md)
- [Configure Event Propagation](https://developer.salesforce.com/docs/platform/lwc/guide/events-propagation.md)
- [Communicate Across the DOM](https://developer.salesforce.com/docs/platform/lwc/guide/events-pubsub.md)
- [Events Best Practices](https://developer.salesforce.com/docs/platform/lwc/guide/events-best-practices.md)
- [Dynamic Event Listeners Considerations](https://developer.salesforce.com/docs/platform/lwc/guide/events-dynamic-considerations.md)

**tip:** To communicate down the component containment hierarchy, pass properties to the child via HTML attributes, or call its public methods. To communicate between components, use [Lightning message service](https://developer.salesforce.com/docs/platform/lwc/use/message-channel/use-message-channel.md) or a [publish-subcribe](https://developer.salesforce.com/docs/platform/lwc/events/events-pubsub.md) utility.

**See Also**

- [Send Events to an Enclosing Aura Component](https://developer.salesforce.com/docs/platform/lwc/events/events-sending-to-aura-components.md)
- [_Salesforce Developers Blog_: How Events Bubble in Lightning Web Components](https://developer.salesforce.com/blogs/2021/08/how-events-bubble-in-lightning-web-components)
