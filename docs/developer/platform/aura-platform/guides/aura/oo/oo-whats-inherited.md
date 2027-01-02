---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df04c59f127ab1675158836575ef04588c70984bf7e8b8762ef7f1735d95e051
title: What is Inherited?
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/oo/oo-whats-inherited.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/oo-whats-inherited.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1053717373bf7ff492f26dd7b54f2d4b045b693884de8c26fefe6feb8731948c
products:
  - Salesforce Platform
---

# What is Inherited?

This topic lists what is inherited when you extend a definition, such as a component.

When a component contains another component, we refer in the documentation to parent and child components in the containment hierarchy. When a component extends another component, we refer to sub and super components in the inheritance hierarchy.

## Component Attributes

A sub component that extends a super component inherits the attributes of the super component. Use `<aura:set>` in the markup of a sub component to set the value of an attribute inherited from a super component.

## Events

A sub component that extends a super component can handle events fired by the super component. The sub component automatically inherits the event handlers from the super component.

The super and sub component can handle the same event in different ways by adding an `<aura:handler>` tag to the sub component. The framework doesn't guarantee the order of event handling.

## Helpers

A sub component's helper inherits the methods from the helper of its super component. A sub component can override a super component's helper method by defining a method with the same name as an inherited method.

## Controllers

A sub component that extends a super component can call actions in the super component's client-side controller. For example, if the super component has an action called `doSomething`, the sub component can directly call the action using the `{!c.doSomething}` syntax.

**note:** We don't recommend using inheritance of client-side controllers as this feature may be deprecated in the future to preserve better component encapsulation. We recommend that you put common code in a helper instead.

**See Also**  


-   [Favor Composition Over Inheritance](https://developer.salesforce.com/docs/platform/aura-platform/guide/oo-favor-composition.md)
-   [Component Attributes](https://developer.salesforce.com/docs/platform/aura-platform/components/components-attributes.md)
-   [Communicating with Events](https://developer.salesforce.com/docs/platform/aura-platform/events/events-intro.md)
-   [Sharing JavaScript Code in a Component Bundle](https://developer.salesforce.com/docs/platform/aura-platform/js/js-helper.md)
-   [Handling Events with Client-Side Controllers](https://developer.salesforce.com/docs/platform/aura-platform/js/js-client-side-controller.md)
-   [aura:set](https://developer.salesforce.com/docs/platform/aura-platform/ref/ref-set-intro.md)

