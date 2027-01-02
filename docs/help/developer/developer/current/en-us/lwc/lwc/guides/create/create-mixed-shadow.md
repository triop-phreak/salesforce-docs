---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f243d4b2d628191a87805742129686a880ccdebfee5d180c09bf4d78586e1b4a
title: Build Components in Mixed Shadow Mode (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-mixed-shadow.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-mixed-shadow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b34edb1c66947e3c8d7d6eb45b1532873a8f1a0608d8e5dc49a72a9393a2d130
products:
  - Salesforce Platform
---
# Build Components in Mixed Shadow Mode (Beta)

Mixed shadow mode enables a component to use native shadow DOM, even when the synthetic shadow polyfill is applied.

**note:** This feature is a Beta Service. Customer may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

All major browsers now support [shadow DOM](https://developer.salesforce.com/docs/platform/lwc/guide/create-dom.md). Salesforce maintains the [synthetic shadow polyfill](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-oss.md) for legacy browsers and is committed to migrating to native shadow DOM via mixed shadow mode. With mixed shadow mode, you gain the speed and efficiency of using native shadow as much as possible in your app. And you can more readily migrate to use native shadow fully in the future.

Our benchmarks have shown that native shadow components are up to 50% faster than their synthetic counterparts in some scenarios. In the future, removing the synthetic shadow polyfill can reduce LWC's overall JavaScript size by half. Mixed shadow mode takes us closer to being able to fully migrate to native shadow, then enabling us to remove the polyfill from LWC completely.

Native and [synthetic shadow](https://developer.salesforce.com/docs/platform/lwc/guide/create-dom-synthetic.md) have several differences, such as how they achieve encapsulation through slots versus styling. While apps rely on global stylesheets to apply styles in synthetic shadow DOM, a component's styles are added to the component bundle in native shadow. Most importantly, native shadow components are faster and more performant than synthetic shadow ones.

Here's an example of an app with mixed mode components. It has a parent `c-app` component with `c-native` and `c-synthetic` children components. When you inspect native shadow components in the web console, they appear within a `#shadow-root` tag.

```html
<!-- c-app -->
<c-app>
    <c-native>
     #shadow-root
     |  <div>This is a component in native shadow</div>
    </c-native>
    <c-synthetic>
        <div>This is a component in synthetic shadow</div>
    </c-synthetic>
</template>
```

For the purpose of this article, parent and children components are also known as ancestor and descendant components. In contrast, a component that extends another component is referred to as a subclass and its superclass.

**note:** LWC allows inheritance, but it isn’t recommended because composition is usually more effective. Inheritance doesn’t work across namespaces, and you can’t extend the `lightning` namespace.

A synthetic shadow component can contain native shadow components, but the inverse isn't supported.

```html
<!-- c-app -->
<c-app>
  #shadow-root (synthetic)
  <c-synthetic>
    #shadow-root (synthetic)
    <c-native>
      #shadow-root (native)
      <p>Content inside a native shadow root</p>
    </c-native>
  </c-synthetic>
</c-app>
```

## Enable Mixed Shadow Mode

To enable mixed shadow mode on a component, set the static `shadowSupportMode` property to `native`.

```javascript
// native.js
import { LightningElement } from "lwc";
export default class MixedModeApp extends LightningElement {
  static shadowSupportMode = "native";
}
```

Valid values for `shadowSupportMode` include:

- `any`—(Deprecated) Renders the whole component subtree in native shadow DOM where possible. If the browser doesn't support shadow DOM, the subtree renders in synthetic shadow.
- `native`- Renders the whole component subtree in native shadow DOM regardless of the `shadowSupportMode` value on the subtree components.
- `reset`—Enables a subclass to opt out of receiving the `shadowSupportMode` value from its superclass. `reset` applies only if the component's superclass is using `native` and no parent components are using `native`.

Before setting `shadowSupportMode` to `native` to enable mixed shadow mode, we recommend checking that all components in the subtree are compatible with native shadow DOM. For example, you can't use the attribute selector `[dir=""]` in a native shadow DOM subtree because the selector only works in synthetic shadow DOM. Instead, see if your browser supports the `:dir()` pseudo-class in native shadow DOM. Alternatively, you can start at the leaf components and work your way up the component tree to make sure that mixed shadow mode is working as expected.

## Work with Mixed Shadow Mode

If a parent component uses `native`, then all components in the subtree operate in native shadow regardless of its `shadowSupportMode` value. Native shadow mode components can contain native shadow mode children components only.

Slots don't count as a parent-child relationship. The slotted content is owned by the slotter, not the slottee. In this example, the slotter is `my-component` and the slottee is `c-native`.


```html
<!-- my-component.html -->
<template>
  <c-native> <!-- owned by my-component -->
    <c-synthetic></c-synthetic> <!-- owned by my-component, slotted into c-native -->
  </c-native>
</template>
```

The slot renders in the same shadow mode that its parent renders in. In other words, for the purposes of determining the shadow mode, the slot is considered a "child" of the slotter, not the slottee.

Slotted content isn’t descended from the component it’s nested in, so you can slot synthetic shadow content into a native shadow component. This also means that slotted content isn’t affected by how your browser renders the `#shadow-root` of the component containing the slot. For example, if your browser renders a native shadow component in synthetic shadow, native content slotted into that component is still rendered in native shadow.

In the next example, `<c-parent>` has a native shadow subtree with the child component, `<c-child>` and slotted content `<c-slotted>`. `<c-child>` operates in native shadow because it’s descended from `<c-parent>`, but `<c-slotted>` can be in synthetic shadow because it’s not a descendant of `<c-parent>`.


```html
<!-- c-app -->
<c-app>
  #shadow-root (synthetic)
  |  <c-parent>
  |  #shadow-root (native)
  |  |  <p>Parent component</p>
  |  |  <slot>
  |  |    <c-slotted>
  |  |    #shadow-root (synthetic)
  |  |    |  <p>Slotted content</p>
  |  |    </c-slotted>
  |  |  </slot>
  |  |  <c-child>
  |  |  #shadow-root (native)
  |  |  |  <p>Child component</p>
  |  |  </c-child>
  |  </c-parent>
</c-app>

```

On a browser that supports shadow DOM, here's how a parent and child component render in synthetic shadow when you set `shadowSupportMode` to `native` or `reset`.

```html
<!-- c-parent -->
<template>
  <c-child></c-child>
</template>
```

| Parent | Child  | Shadow Mode                      |
| ------ | ------ | -------------------------------- |
| -      | -      | synthetic                        |
| reset  | reset  | synthetic                        |
| native | native | native                           |
| native | reset  | native                           |
| reset  | native | Parent: synthetic, Child: native |
| -      | native | Parent: synthetic, Child: native |
| -      | reset  | synthetic                        |

In Lightning Experience or when the `@lwc/synthetic-shadow` polyfill is present, reset the shadow mode to the default behavior by setting `shadowSupportMode` to `reset`.

- If the polyfill is present, `reset` sets the shadow mode to synthetic shadow.
- If the polyfill isn't present, `shadowSupportMode` has no impact and components render in native shadow.

## Check if a Component is Native or Synthetic

To determine if an element has a synthetic shadow root, use `this.template.synthetic`.

```javascript
export default class extends LightningElement {
  renderedCallback() {
    console.log("Synthetic?", this.template.synthetic);
  }
}
```

In synthetic shadow, `this.template.synthetic` returns `true`. In native shadow, `this.template.synthetic` evaluates to `undefined`.

## Example: Use Native and Synthetic Shadow Components

An app can include both native and synthetic shadow components. This example assumes that the app is running in Lightning Experience or the `@lwc/synthetic-shadow` polyfill is present. The app renders in the DOM like this.


```html
<!-- c-app -->
<c-app>
  <c-native>
    #shadow-root 
    |  <div>Your content for the native shadow component</div>
  </c-native>
  <c-synthetic>
    <div>Your content for the synthetic shadow component</div>
  </c-synthetic>
</c-app>
```


Let's take a look at the app markup, which includes two components running in different modes.

```html
<!-- c-app -->
<template>
  <c-native></c-native>
  <c-synthetic></c-synthetic>
</template>
```

Here's the native shadow component.

```html
<!-- c-native -->
<template>
  <div>Your content for the native shadow component</div>
</template>
```

```javascript
// native.js
import { LightningElement } from "lwc";
export default class Native extends LightningElement {
  static shadowSupportMode = "native";
}
```

Here's the synthetic shadow component.

```html
<!-- c-synthetic -->
<template>
  <div>This is a component in synthetic shadow</div>
</template>
```

```javascript
// synthetic.js
import { LightningElement } from "lwc";
export default class Synthetic extends LightningElement {}
```

**note:** In Lightning Experience, synhetic shadow components render with CSS scope tokens like `c-child_child` or `lwc-66unc5l95ad-host`, depending on your custom component's `apiVersion`. Don't rely on these scope tokens as they are an internal implementation that can change anytime. See [Synthetic Shadow](https://developer.salesforce.com/docs/platform/lwc/guide/create-dom-synthetic.md).

## Compare Native Shadow with Synthetic Shadow

Synthetic shadow DOM doesn't support these features that are available with native shadow.

- [Server-side rendering](https://lwc.dev/guide/ssr)
- The CSS [`::part` pseudo-element](https://developer.mozilla.org/en-US/docs/Web/CSS/::part)
- Form-Associated Custom Elements
- Imperative slots

Also, the CSS [`:dir()` pseudo-class](https://developer.mozilla.org/en-US/docs/Web/CSS/:dir) uses a partial polyfill in synthetic shadow DOM that only works for `dir` attributes explicitly on the host element.

Here are additional differences between native and synthetic shadow.

### Elements and Slots

In native shadow, elements are rendered in a component's light DOM and assigned to slots in a child component's shadow DOM. Slots are created in the order that's defined in the component invoking the slotting. In synthetic shadow, LWC doesn't render elements that are passed down to child components unless they are assigned to a slot. Slots are also created in the order that's defined in the target slottable component.

For a component `c-parent` that contains `c-child`, `c-child` has a span that's not assigned to a slot. In native shadow, this span is rendered in the DOM. However, in synthetic shadow, the span doesn't exist in the DOM.

```html
<!-- c-parent -->
<template>
  <c-child>
    <span>This is some text in a span tag</span>
  </c-child>
</template>
```

```html
<!-- c-child -->
<template>
  <p>child</p>
</template>
```

To determine which slot an element is assigned to, call the `assignedSlot` API. Previously, when the synthetic shadow polyfill is loaded, [`assignedSlot`](https://developer.mozilla.org/en-US/docs/Web/API/Element/assignedSlot) returned `null` on elements assigned to slots in native shadow components. Now, the API returns the `<slot>` element for slotted elements in native shadow components.

To return an array of all elements at the specified coordinates, use the [`elementsFromPoint` API](https://developer.mozilla.org/en-US/docs/Web/API/Document/elementsFromPoint), including for synthetic shadow DOM elements that aren’t visible in the DOM. In the following example, `<c-inner>` is invisible (zero width and height), but the `<div>` that it contains is visible.

```html
<c-outer>
  #shadow-root
  <c-inner>
    #shadow-root
    <div></div>
  </c-inner>
</c-outer>
```

In synthetic shadow, calling `outer.shadowRoot.elementsFromPoint()` returns `[<div>, <c-outer>, <html>]`. In native shadow, it returns `[<c-inner>, <c-outer>, <html>]`.

### Styling

With synthetic shadow, apps rely on global stylesheets to apply styles throughout the DOM. The same isn't possible in native shadow, where a component's styles have to be added to the component bundle.

However, with synthetic shadow, a shared stylesheet at the top level of your document can style all components on a page. To allow global or shared styles to apply to child components, [use `@import` to include the shared stylesheet](https://developer.salesforce.com/docs/platform/lwc/guide/css/create-components-css-share.md) in a component that requires it.

**note:** Importing the same stylesheet in multiple components does not impact performance as LWC handles the deduplication of CSS for you.

While the CSS module import works for most shared CSS libraries, it doesn't work if the CSS contains selectors that traverse shadow boundaries. Let’s say you have a parent and child component with this CSS.

```css
.parent .child {
  color: red;
}
```

This CSS doesn't work if the `.parent` and `.child` selectors are in separate components. In this case, use [CSS custom properties](https://developer.salesforce.com/docs/platform/lwc/guide/css/create-components-css-custom-properties.md) or another technique to conditionally render children based on their parent.

For example, you can pass the `color` property to the child component.

```javascript
class Parent extends LightningElement {
  myColor = "red";
}

class Child extends LightningElement {
  @api color;
  get myStyle() {
    return `color: ${this.color}`;
  }
}
```

The color that displays in the child component is determined by the parent component.


```html
<!-- c-parent -->
<template>
  <c-child color={myColor}></c-child>
</template>

<!-- c-child -->
<template>
  <h1 style={myStyle}>My color is determined by my parent</h1>
</template>
```

Alternatively, consider migrating your components to use [light DOM](https://developer.salesforce.com/docs/platform/lwc/guide/create-light-dom.md) instead if you don't require encapsulation on your components.

### Accessibility

With synthetic shadow, you can create references across shadow boundaries by dynamically setting attributes in both the parent and child components. With native shadow, you can't do the same as element IDs are scoped to a specific component.

We recommend the following options.

- If an element references another element's ID, place both in the same component.
- If you use `aria-labelledby`, duplicate the strings across elements using `aria-label`.

Alternatively, if you're working with components that don't require encapsulation, consider using [light DOM](https://developer.salesforce.com/docs/platform/lwc/guide/create-light-dom.md). For example, you have two light DOM components as siblings within the same shadow DOM parent component, and the IDs are shared between the siblings.

### Lightning Base Components

Base components are currently not supported for mixed shadow mode. Salesforce is preparing the base components for native shadow DOM following Web Components standards. The internal structure of base components continue to change as we work on enabling future support of mixed shadow mode and native shadow DOM. Currently, styling on base components can break when they are placed within a native shadow component; native shadow renders all child components without synthetic shadow.

### Events

With synthetic shadow, listeners can handle non-composed events outside of the root LWC node if the event originates from a non-LWC component in the subtree. However, shadow DOM doesn't support this behavior.

Also, `blur` and `focus` events don't bubble or compose correctly in synthetic shadow. Let's say you have a focusable element in a component.

```html
<template>
  <input type="text" />
</template>
```

In synthetic shadow, `blur` and `focus` events don't bubble up.


```html
<lightning-component 
  onfocus={NotExecuted} 
  onblur={NotExecuted}
></lightning-component>
```

The same works as expected in native shadow.


```html
<lightning-component 
  onfocus={executedWhenInputIsFocused} 
  onblur={executedWhenInputIsFocused}
></lightning-component>
```

### Forms

In synthetic shadow, form elements like `<input>` and `<button>` are associated with the enclosing `<form>` tag, maintaining form behavior like validity states and form submission. However, the same isn't true for native shadow. [Form-Associated Custom Elements](https://web.dev/articles/more-capable-form-controls#form-associated_custom_elements) isn't currently supported.

### Lifecycle Hooks

With synthetic shadow, slotted elements are rendered if they are assigned to a slot only. For slotted elements that are never assigned to a slot, their lifecycle hooks are never invoked.

Furthermore, lifecycle hooks in synthetic shadow are invoked in the order of appearance after they are assigned. Contrastingly, in native shadow, they are invoked in the order of appearance in the template.

### Tests

In WebDriver-based tests, XPath selectors ignore synthetic shadow DOM, but respect native shadow DOM. This means that your XPath selectors may not work in native shadow DOM. You should use [UTAM](https://utam.dev/) or [kagekiri](https://github.com/salesforce/kagekiri) instead of XPath selectors.

### Web APIs

In synthetic shadow where light DOM nodes surround a shadow node, the `innerText` property doesn't hide shadow content, but it hides shadow content in native shadow. Other Web APIs like `innerHTML`, `outerHTML`, and `textContent` also display similar behavior.

Let's look at a `c-light` light DOM component that contains a `c-shadow` shadow DOM component.


```html
<c-light>
  <c-shadow>
    #shadow-root 
    |  <h1>Hello Shadow DOM</h1>
  </c-shadow>
  <c-light></c-light
></c-light>
```

In synthetic shadow, calling `innerHTML` from `c-light` returns `<c-shadow><h1>Hello Shadow DOM</h1></c-shadow>`. In native shadow, calling `innerHTML` from `c-light` light DOM component returns `<c-shadow></c-shadow>`.
