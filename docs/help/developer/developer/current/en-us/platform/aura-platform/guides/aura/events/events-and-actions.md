---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb21999a65dcb5893e5e8644444c3fb13372831452788500141bea42b968b1b1
title: Actions and Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/events/events-and-actions.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/events-and-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe0a719d337430f28c59e986caa7bb33bf5eafff68a5df6ec5ac9309b7d8ee4a
products:
  - Salesforce Platform
---

# Actions and Events

The framework uses events to communicate data between components. Events are usually triggered by a user action.

## Actions

User interaction with an element on a component or app. User actions trigger events, but events aren’t always explicitly triggered by user actions. This type of action is _not_ the same as a client-side JavaScript controller, which is sometimes known as a controller action. The following button is wired up to a browser `onclick` event in response to a button click.

```nolang
<lightning:button label = "Click Me" onclick = "{!c.handleClick}" />
```

Clicking the button invokes the `handleClick` method in the component’s client-side controller.

## Events

A notification by the browser regarding an action. Browser events are handled by client-side JavaScript controllers, as shown in the previous example. A browser event is not the same as a framework _component event_ or _application event_, which you can create and fire in a JavaScript controller to communicate data between components. For example, you can wire up the click event of a checkbox to a client-side controller, which fires a component event to communicate relevant data to a parent component.

Another type of event, known as a _system event_, is fired automatically by the framework during its lifecycle, such as during component initialization, change of an attribute value, and rendering. Components can handle a system event by registering the event in the component markup.

The following diagram describes what happens when a user clicks a button that requires the component to retrieve data from the server.

![Events can be triggered by actions or other events.](https://developer.salesforce.com/media/aura-platform/actionsNevents.png)

1.  User clicks a button or interacts with a component, triggering a browser event. For example, you want to save data from the server when the button is clicked.
2.  The button click invokes a client-side JavaScript controller, which provides some custom logic before invoking a helper function.
3.  The JavaScript controller invokes a helper function. A helper function improves code reuse but it’s optional for this example.
4.  The helper function calls an Apex controller method and queues the action.
5.  The Apex method is invoked and data is returned.
6.  A JavaScript callback function is invoked when the Apex method completes.
7.  The JavaScript callback function evaluates logic and updates the component’s UI.
8.  User sees the updated component.

**See Also**

- [Handling Events with Client-Side Controllers](https://developer.salesforce.com/docs/platform/aura-platform/js/js-client-side-controller.md)
- [Detecting Data Changes with Change Handlers](https://developer.salesforce.com/docs/platform/aura-platform/js-cb/js-cb-data-change.md)
- [Calling a Server-Side Action](https://developer.salesforce.com/docs/platform/aura-platform/controllers-server/controllers-server-actions-call.md)
- [Events Fired During the Rendering Lifecycle](https://developer.salesforce.com/docs/platform/aura-platform/components/components-lifecycle.md)
