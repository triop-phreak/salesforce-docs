---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 721cc0a4c3c947c98d687f4894d60bd87d1a240ad96681c4e46c2c6ef709b2e8
title: Style Components with CSS Stylesheets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/css/create-components-css.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 815608306aa2665ee5cebc5fdcc25f949d2973b78681a57d438b33108c7eb70a
products:
  - Salesforce Platform
---
# Style Components with CSS Stylesheets

To bundle a set of styles with a component, create a stylesheet with the same name as the component in the component’s folder. The stylesheet is automatically applied to the component. If you want to style a component with one or more stylesheets, configure the `stylesheets` static property.

You can only have one stylesheet in a component’s folder. Stylesheets use standard CSS syntax and you can use most selectors. A stylesheet can [import style rules](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-share.md) from multiple CSS modules.

In shadow DOM, styles defined in a component’s stylesheet are scoped to the component. This rule allows you to reuse a component in different contexts without losing its style. It also prevents a component’s styles from overriding styles in other parts of a page.


**note:** The video discusses CSS styling in synthetic shadow using the format `<div c-child_child>`, which is how the CSS scope tokens were generated before Winter '24.
The previous format and the current format `<div lwc-12abcdefg-host>` look different, but their purpose as CSS scope tokens is the same.

## CSS Encapsulation in Shadow DOM

This example demonstrates how the CSS styles defined in a parent component don’t reach into a child.

**note:** The examples use static values for font sizes and colors to make it easier to see CSS and shadow DOM concepts. In your component code, use global styling hooks to set CSS values instead. For example:

```css
h1 {
  font-size: var(--slds-g-font-scale-7);
}
```

There are two components, `c-parent` and `c-child`. Each component contains an `<h1>` tag. The `parent.css` stylesheet defines the `h1` style as `xx-large`. When you run the code, the style applies only to the `<h1>` tag in the parent, not to the `<h1>` tag in the nested child.

```html
<!-- parent.html -->
<template>
  <h1>To Do List (h1)</h1>
  <c-child></c-child>
</template>
```

```css
/* parent.css */
h1 {
  font-size: xx-large;
}
```

```html
<!-- child.html -->
<template>
  <h1>To Do Item (h1)</h1>
</template>
```

![Parent text is extra large. Child text is normal size.](https://developer.salesforce.com/media/css_1.png)

A parent component can style a child component, but it styles it as a single element. A parent can’t reach into a child. Let’s add a `c-child` selector to `parent.css` that defines a border around the child component.

```css
/* parent.css */
h1 {
  font-size: xx-large;
}

c-child {
  display: block;
  border: 2px solid red;
}
```

![The child component has a red box around it.](https://developer.salesforce.com/media/css_2.png)

Now let’s style the `c-child` component from its own style sheet, `child.css`.

Before we add a selector to `child.css`, let’s remove the `c-child` selector from `parent.css` to remove the red box. It’s not a good practice to style components from both the component and its parent, because it can be confusing and yield unexpected results. Here is `parent.css` with the `c-child` removed.

```css
/* parent.css */
h1 {
  font-size: xx-large;
}
```

A component’s stylesheet can reach up and style its own element, which in this example is `c-child`.

Instead of using a `c-child` selector, use the [`:host`](https://developer.mozilla.org/en-US/docs/Web/CSS/:host) selector.

```css
/* child.css */
:host {
  display: block;
  background: yellow;
}
```

![Child component's background is yellow.](https://developer.salesforce.com/media/css_3.png)

By targeting the host element with `:host`, we’ve applied styling to `<c-child>`, from `child.css`.

The `:host` selector accepts an optional list of selectors. To match, the host element must have a class that matches the passed selector. To see how the `:host` selector works, let’s rewrite our sample code to look slightly more like a real app. We add a `<slot>` to `c-child` so we can pass the name of the item on the To Do List.

```html
<!-- child.html -->
<template>
  <h1>To Do Item</h1>
  <slot></slot>
</template>
```

Let’s style the `h1` in the child component, but make it `large`, which is a bit smaller than the `xx-large` `h1` we defined in the parent component. Let’s also make all list items light gray except the active item, which is light green.

```css
/* child.css */
h1 {
  font-size: large;
}
:host {
  display: block;
  background: lightgray;
}

:host(.active) {
  background-color: lightgreen;
}
```

In the parent, let’s add three `c-child` components and make one active. In a real app, the active component would be the selected item.

```html
<!-- parent.html -->
<template>
  <h1>To Do List</h1>
  <c-child>Buy potatoes</c-child>
  <c-child>Donate to a good cause</c-child>
  <c-child class="active">Plan a party</c-child>
</template>
```

```css
/* parent.css */

h1 {
  font-size: xx-large;
}
```

![To do list with active to do item in light green.](https://developer.salesforce.com/media/css_4.png)

## CSS Cascading and Specificity

The CSS rules on [cascading, specificity, and inheritance](https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Cascade_and_inheritance) apply to shadow DOM.

Cascading refers to the combining of CSS rules in different stylesheets that are applied to an element. For specificity, if you have a `<div>` in a component with multiple selectors with the same property, the browser uses the property that's defined the latest, or `background: red` in this example.

```css
div {
  background: green;
}

div {
  background: red;
}
```

To increase the specificity of a selector, use a CSS class or include the element that the selector appears under. ID selectors aren't supported as they are transformed into globally unique values at runtime. In this example, adding the `lightning-card` element targets the `<div>` tags and increases the specificity.

```css
lightning-card div {
  background: green;
}

div {
  background: red;
}
```

Using a CSS class selector is more specific. A `<div>` tag that uses the `.somecolor` class selector gets `background: blue;` instead of the latest definition `background:red`.

```css
.somecolor {
  background: blue;
}

lightning-card div {
  background: green;
}

div {
  background: red;
}
```

## CSS Property Inheritance

CSS inheritance applies if no cascaded value is found. Some CSS property values like `color` and `font` are inherited from parent elements. Consider this HTML markup in a component.

```html
<div>Some <span>text</span></div>
```

Given this CSS class selector, "Some text" is rendered in red because the `color` property is inherited from the `<div>` parent element.

```css
div {
  color: red;
}
```

Not all properties can inherit colors from a parent element. To check if the CSS property is inherited, review the [W3C](https://www.w3.org/TR/CSS21/propidx.html) or MDN documentation. If the property is inherited, the styles of the parent apply to the children. If it's not an inherited property, such as the `border` property, the property is set to the initial value.

## Cascaded Styles vs Inherited Styles

Shadow DOM prevents cascaded styles from affecting your component, but the same isn't true with inherited styles. Cascaded styles don't traverse the shadow boundary, while inherited values do traverse the shadow boundary.

In this example, the text in the `c-child` component is red although `c-child` renders in shadow DOM. Since `color` is an inherited property, it's inherited through the shadow DOM as well.

```html
<div>
  <c-child></c-child>
</div>
```

```css
div {
  color: red;
}
```

Additionally, [CSS custom properties](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-custom-properties.md) also traverse shadow boundaries.

## CSS Support and Performance Impact

The CSS scoping matches the [CSS Scoping Module Level 1 standard](https://drafts.csswg.org/css-scoping/), with a few exceptions.

- No support for the [`:host-context()`](https://developer.mozilla.org/en-US/docs/Web/CSS/:host-context) pseudo-class function.
- No support for the [`::part`](https://developer.mozilla.org/en-US/docs/Web/CSS/::part) pseudo-element.
- No support for ID selectors in CSS. Make sure that `id` values are unique within your HTML template. When the template renders, `id` values can transform into globally unique values. If you use an ID selector in CSS, it won’t match the transformed ID.
- LWC doesn’t reflect a component’s custom public properties into their corresponding HTML attributes. To give identity to a child element for styling, use a `class` attribute or a `data-*` attribute.

Scoped CSS affects performance, so use it with care. Each selector chain is scoped, and each compound expression that's passed to `:host()` is spread into multiple selectors. This transformation increases the size and complexity of the generated CSS. These increases mean more bits on the wire, longer parsing time, and longer style recalculation time.

To ensure CSS encapsulation, each element has an extra attribute, which also increases rendering time. For example, the `<c-parent>` element has a `c-parent_parent-host` attribute.

```html
<c-parent c-parent_parent-host>
  <h1 c-parent_parent>To Do List</h1>
  <c-child c-parent_parent c-child_child-host>
    <h1 c-child_child>To Do Item</h1>
  </c-child>
  <c-child class="active" c-parent_parent c-child_child-host>
    <h1 c-child_child>To Do Item</h1>
  </c-child>
</c-parent>
```

## Assign CSS Stylesheets to a Component

To customize a component with one or more stylesheets, add the `stylesheets` static property to the `LightningElement` constructor. This property accepts an array of stylesheets, and its default value is an empty array. You can set the `stylesheets` property for light DOM and shadow DOM components.

For example, to inject the `header-styles.css` and `button-styles.css` stylesheets into `myComponent`, configure the `stylesheets` static property in `myComponent.js`.

```ascii
myComponent/
    ├── myComponent.js
    ├── myComponent.html
    ├── myComponent.css
    ├── header-styles.css
    └── button-styles.css

```

```javascript
// myComponent.js
import { LightningElement } from "lwc";
import headerStyles from "./header-styles.css";
import buttonStyles from "./button-styles.css";

export default class Example extends LightningElement {
  static stylesheets = [headerStyles, buttonStyles];
}
```

The first stylesheet that the LWC engine injects is `myComponent.css`, as it's implicitly associated with the component’s template. Then the engine loads all the stylesheets associated with the `stylesheets` property in the order that they’re listed inside the array. Based on this configuration of `stylesheets`, `myComponent` loads its stylesheets in this order: `myComponent.css`, `header-styles.css`, and `button-styles.css`.

The LWC engine caches the `stylesheets` array for the lifetime of the application during the component class definition. If you modify `stylesheets` after the component’s code is evaluated, it won’t affect the injected stylesheets.

A subclass component doesn’t automatically inherit `stylesheets` from a superclass component. If you want to extend `stylesheets` from a superclass component to a subclass component, use `super.stylesheets` to manually merge the superclass `stylesheets` with the stylesheets for the subclass component.

```javascript
import { LightningElement } from "lwc";
import superclassStylesheet from "./superclass.css";
import subclassStylesheet from "./subclass.css";

class Superclass extends LightningElement {
  static stylesheets = [superclassStylesheet];
}

class Subclass extends Superclass {
  static stylesheets = [...super.stylesheets, subclassStylesheet];
}
```

**See Also**

- [Pass Markup into Slots](https://developer.salesforce.com/docs/platform/lwc/create-components-slots.md)
- [Shadow DOM](https://developer.salesforce.com/docs/platform/lwc/create-dom.md)
- [Anti-Patterns for Styling Components](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-antipatterns.md)
