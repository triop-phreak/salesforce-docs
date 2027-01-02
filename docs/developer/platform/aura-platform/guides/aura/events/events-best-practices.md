---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bc1550822a7989012a031cebc72ada3497bfd64a68cd1ef8446b8d6f2a4330d
title: Events Best Practices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/events/events-best-practices.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/events-best-practices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f849a693f1c7dffc9384dd20821bace08e40fb73cc39125743ecc90947bd55f7
products:
  - Salesforce Platform
---

# Events Best Practices

Here are some best practices for working with events.

## Use Component Events Whenever Possible

Always try to use a component event instead of an application event, if possible. Component events can only be handled by components above them in the containment hierarchy so their usage is more localized to the components that need to know about them. Application events are best used for something that should be handled at the application level, such as navigating to a specific record. Application events allow communication between components that are in separate parts of the application and have no direct containment relationship.

## Separate Low-Level Events from Business Logic Events

Handle low-level events, such as a click, in your event handler and refire them as higher-level events, such as an `approvalChange` event or whatever is appropriate for your business logic.

## Dynamic Actions Based on Component State

To invoke a different action on a click event depending on the state of the component, try this approach:

1.  Store the component state as a discrete value, such as New or Pending, in a component attribute.
2.  Put logic in your client-side controller that determines the next action to take.
3.  Put logic in the helper if you want to reuse it in the component bundle.

For example:

1.  Your component markup contains `<lightning:button label="do something" onclick="{!c.handleClick}" />`.
2.  In your controller, define the `handleClick` function, which delegates to the appropriate helper function or potentially fires the correct event.

## Using a Dispatcher Component to Listen and Relay Events

If you have a large number of handler component instances listening for an event, identify a dispatcher component to listen for the event. The dispatcher component can perform some logic to decide which component instances receive further information, and fire another component or application event targeted at those component instances.

**See Also**  


-   [Handling Events with Client-Side Controllers](https://developer.salesforce.com/docs/platform/aura-platform/js/js-client-side-controller.md)
-   [Events Anti-Patterns](https://developer.salesforce.com/docs/platform/aura-platform/guide/events-anti-patterns.md)

