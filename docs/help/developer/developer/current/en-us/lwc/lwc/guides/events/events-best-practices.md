---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7dcaf9ee55997921fb516d4dd71634b53cbe089cf9fb6b52d3cccda36880ea5
title: Events Best Practices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/events/events-best-practices.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/events-best-practices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db7a4938719682e6a530f9c955cf37727b4e0bc738f78870e341089bc8adbd5f
products:
  - Salesforce Platform
---
# Events Best Practices

We recommend following these best practices when working with events.

- `CustomEvent.detail`

  - : To communicate data to elements in the same shadow tree, don’t add `myProperty` into `event.detail`. The consumer of the event can use the `event.target.myProperty`.

    To communicate data to elements that aren’t in the same shadow tree, use `event.detail`. In these cases, `event.target.*` doesn’t work because the real target isn’t visible to the listener. (When an event bubbles up the DOM, if it crosses the shadow boundary, the value of `Event.target` changes to match the scope of the listener. The event is retargeted so the listener can’t see into the shadow tree of the component that dispatched the event.)

    If you do use `detail`, use [primitive](https://developer.mozilla.org/en-US/docs/Glossary/Primitive) types. JavaScript passes all data types by reference except for primitives. If a component includes an object in its `detail` property, any listener can mutate that object without the component’s knowledge, which is a bad thing!

    It is possible to avoid leaking internal state when using a non-primitive type. Before you add data to the `detail` property, copy it to a new object or array. Copying the data to a new object ensures that you’re sending only the data you want, and that the receiver can’t mutate your data.

    Don’t include the non-primitive from `@api` or `@wire` in `detail`. These values are wrapped in a read-only membrane. [In IE 11](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-supported-browsers.md), when crossing the LWC to Aura bridge, the read-only membrane is lost, which means that mutation can occur.

- Event Propagation

  - : Use events configured with `bubbles: false` and `composed: false` because they're the least disruptive. These events don’t bubble up through the DOM and don’t cross the shadow boundary.

    Bubbling and composed events are not recommended because they bubble up the entire DOM tree, across shadow boundaries, and through parent components (unless stopped). If you configure an event with `bubbles: true` and `composed: true`, the event type becomes part of the component’s public API. It also forces the consuming component and all of its ancestors to include the event as part of their APIs. It's a big API contract to sign up for. If you do use this configuration, the event type should be globally unique.

**See Also**

- [Create and Dispatch Events](https://developer.salesforce.com/docs/platform/lwc/events/events-create-dispatch.md)
- [Configure Event Propagation](https://developer.salesforce.com/docs/platform/lwc/events/events-propagation.md)
- [_MDN web docs_: CustomEvent.detail](https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent/detail)
