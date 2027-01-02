---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1e3e8868bd7f7904164a94bf0708d77210a8ce66be8f705c649a2e72767c08b
title: Abortable Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/controllers-server/controllers-server-abortable-actions.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-abortable-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c447ec38a9e3aad92589e8d0b54a6819d236ecded491df5e12b12b1bc9599324
products:
  - Salesforce Platform
---

# Abortable Actions

Mark an action as abortable to make it potentially abortable while it's queued to be sent to the server. An abortable action in the queue is not sent to the server if the component that created the action is no longer valid, that is `cmp.isValid() == false`. A component is automatically destroyed and marked invalid by the framework when it is unrendered.

**note:** We recommend that you only use abortable actions for read-only operations as they are not guaranteed to be sent to the server.

An abortable action is sent to the server and executed normally unless the component that created the action is invalid before the action is sent to the server.

A non-abortable action is always sent to the server and can't be aborted in the queue.

If an action response returns from the server and the associated component is now invalid, the logic has been executed on the server but the action callback isn’t executed. This is true whether or not the action is marked as abortable.

## Marking an Action as Abortable

Mark a server-side action as abortable by using the `setAbortable()` method on the `Action` object in JavaScript. For example:


```javascript
var action = cmp.get("c.serverEcho");
action.setAbortable();

```

**See Also**  


-   [Events Fired During the Rendering Lifecycle](https://developer.salesforce.com/docs/platform/aura-platform/components/components-lifecycle.md)
-   [Creating Server-Side Logic with Controllers](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-intro.md)
-   [Queuing of Server-Side Actions](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-queue.md)
-   [Calling a Server-Side Action](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-call.md)

