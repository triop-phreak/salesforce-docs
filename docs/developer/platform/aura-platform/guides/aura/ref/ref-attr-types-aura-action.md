---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d039d0b4a57d9c345464f903db9e64e5bf80665834eae4e9aba93433497e3c4c
title: Using the Aura.Action Attribute Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref/ref-attr-types-aura-action.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-attr-types-aura-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d0ef280497d71fc8daded26402575408f5c6a6d03724b7f1c107612fa32925f
products:
  - Salesforce Platform
---

# Using the Aura.Action Attribute Type

An `Aura.Action` is a reference to an action in the framework. If a child component has an `Aura.Action` attribute, a parent component can pass in an action handler when it instantiates the child component in its markup. This pattern is a shortcut to pass a controller action from a parent component to a child component that it contains, and is used for `on*` handlers, such as `onclick`.

**warning:** Although `Aura.Action` works for passing an action handler to a child component, we recommend registering an event in the child component and firing the event in the child’s controller instead. Then, handle the event in the parent component. The event approach requires a few extra steps in creating or choosing an event and firing it, but events are the standard way to communicate between components.

`Aura.Action` shouldn’t be used for other use cases. Here are some known limitations of `Aura.Action`.

- Don’t use `cmp.set()` in JavaScript code to reset an attribute of `type="Aura.Action"` after it’s previously been set. Doing so generates an error.

  ```nolang
  Unable to set value for key 'c.passedAction'. Value provider does not implement 'set(key, value)'. : false
  ```

- Don’t use `$A.enqueueAction()` in the child component to enqueue the action passed to the `Aura.Action` attribute.


This example demonstrates how to pass an action handler from a parent component to a child component.

Here’s the child component with the `Aura.Action` attribute. The `onclick` handler for the button uses the value of the `onclick` attribute, which has type of `Aura.Action`.

```nolang
<!-- child.cmp -->
<aura:component>
    <aura:attribute name="onclick" type="Aura.Action"/>

    <p>Child component with Aura.Action attribute</p>
    <lightning:button label="Execute the passed action" onclick="{!v.onclick}"/>
</aura:component>
```

Here’s the parent component that contains the child component in its markup.

```nolang
<!-- parent.cmp -->
<aura:component>
    <p>Parent component passes handler action to c:child</p>
    <c:child onclick="{!c.parentAction}"/>
</aura:component>
```

When you click the button in `c:child`, the `parentAction` action in the controller of `c:parent` is executed.

Instead of an `Aura.Action` attribute, you could use `<aura:registerEvent>` to register an `onclick` event in the child component. You’d have to define the event and create an action in the child’s controller to fire the event. This event-based approach requires a few extra steps but it’s more in line with standard practices for communicating between components.

**See Also**

- [Framework-Specific Types](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-attr-types-aura.md)
- [Handling Events with Client-Side Controllers](https://developer.salesforce.com/docs/platform/aura-platform/js/js-client-side-controller.md)
