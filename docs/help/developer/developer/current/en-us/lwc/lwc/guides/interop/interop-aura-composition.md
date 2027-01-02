---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3674625be17da7d37f82916a78b2e6ef2a6da77e1d8029a2bec533a0f23b7fc4
title: Compose Aura Components from Lightning Web Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/interop/interop-aura-composition.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/interop-aura-composition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90c13dc8e9e85c9f2a0af4a50e96f00ea42b4a7df171b967f3868ffd93e7c571
products:
  - Salesforce Platform
---
# Compose Aura Components from Lightning Web Components

You can compose Aura components from Lightning web components, but not the other way around. To communicate down the hierarchy, parents set properties on children. To decide when and how to nest a Lightning web component in an Aura component, it’s important to understand facets and slots.

In an Aura component, to refer to either Aura components or Lightning web components, use camel case with a colon separating the namespace and the component name.

This Aura component is composed of `lightning:card`, which is a base component, and `c:lwcHelloWorld`, which is a custom component you can create.

```html
<!-- auraComponent.cmp file -->
<aura:component implements="flexipage:availableForAllPageTypes">
  <lightning:card title="Aura Hello World" iconName="custom:custom30" />
  <c:lwcHelloWorld name="Earthling" />
</aura:component>
```

The `lwcHelloWorld` code displays a classic greeting. It also references the `lightning-card` component. Most base components are available for Aura and LWC.

```html
<!-- lwcHelloWorld.html -->
<template>
  <lightning-card title="LWC Hello World" icon-name="custom:custom14">
    <div class="slds-card__body slds-card__body_inner">Hello, {name}!</div>
  </lightning-card>
</template>
```

The component has a public `name` property, which the Aura component sets using the `name` attribute.

```javascript
// lwcHelloWorld.js
import { LightningElement, api } from "lwc";

export default class HelloWorld extends LightningElement {
  @api name;
}
```

![A Lightning web component nested inside an Aura component.](https://developer.salesforce.com/media/aura_hello_world.png)

**tip:** In the [trailheadapps/pure-aloe](https://github.com/trailheadapps/purealoe-lwc) sample app, see the Aura [`irrigationWrapperManager`](https://github.com/trailheadapps/purealoe-lwc/tree/master/force-app/main/default/aura/irrigationManagerWrapper) component, which sets properties on the child [`irrigationManager`](https://github.com/trailheadapps/purealoe-lwc/tree/master/force-app/main/default/lwc/irrigationManager) Lightning web component.

## Facets and Slots

In Aura components and Lightning web components, you can add components into the body of another component. In Aura, you add components into facets. In Lightning web components, you add components into [slots](https://developer.salesforce.com/docs/platform/lwc/create/create-components-slots.md).

In Aura, the `body` attribute is a facet. A facet is any attribute of type `Aura.Component[]`, which is just a fancy way of saying you can set an array of components for the attribute.

In even less fancy terms, think of a facet as a sandwich. You can stuff as many ingredients (components) as you’d like into your sandwich (facet).

```html
<aura:component>
  <!-- start of component body facet-->
  <p>Feeling hungry?</p>
  <c:bacon />
  <c:lettuce />
  <c:tomato />
  <!-- end of component body facet -->
</aura:component>
```

## Build an Aura Component or a Lightning Web Component?

You’re probably hungry for more information and maybe even lunch after reading about facets in Aura. Now, let’s see where facets factor into whether you decide to build an Aura component or a Lightning web component.

If you’re building a new Lightning web component that expects other subcomponents in its body, those subcomponents must also be Lightning web components. Remember that Lightning web components can’t contain Aura components.

Imagine a Lightning web component that’s the outermost component in a tree of nested components. Think of the Lightning web component as the biggest doll in a matryoshka doll, also known as a Russian nesting doll. A matryoshka doll contains a set of nested dolls, each containing a smaller doll. If the biggest doll is a Lightning web component, none of the smaller nested dolls can be an Aura component.

## Example: Pass a Component into a Slot

Consider a `c-wrapper` Lightning web component that allows other components in its body. The `<slot>` tag is a placeholder that an owner component can pass markup into.

```html
<!-- wrapper.html -->
<template>
  <slot></slot>
</template>
```

The `c-app` Lightning web component passes a `lightning-card` component into the slot.

```html
<!-- app.html -->
<template>
  <c-wrapper>
    <lightning-card>
      <lightning-icon icon-name="utility:connected_apps"></lightning-icon>
      Card Title
      <p class="slds-p-horizontal_small">Card Body</p>
    </lightning-card>
  </c-wrapper>
</template>
```

**important:** If a Lightning web component contains a slot, you can nest it in an Aura component but you can't use the slot.

## Call a Child Lightning Web Component Method from a Parent Aura Component

To call a method defined in a Lightning web component from an Aura component, give the Lightning web component an `aura:id` and use `cmp.find()`, just as you do to reference an Aura component. For example, `cmp.find('childLwc').childLwcMethod()`.

Lightning web components aren’t created until your Aura component renders. You can’t invoke a method on your Lightning web component before that time (for example, during your Aura component's initialization).

**See Also**

- [Pass Markup into Slots](https://developer.salesforce.com/docs/platform/lwc/create/create-components-slots.md)
- [Use Custom Aura Tokens](https://developer.salesforce.com/docs/platform/lwc/create/css/create-components-css-aura.md)
