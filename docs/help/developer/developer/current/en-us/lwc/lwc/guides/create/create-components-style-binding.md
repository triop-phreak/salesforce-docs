---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8a5d23be29c4f7afd40e6d598afb3d6ca1cf9427faf2502d843e8ce70147224
title: Bind Inline Styles
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-style-binding.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-style-binding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63990cb307667c03970750e7713d444384c0e14bae5f7b662c5f3f4486d5910d
products:
  - Salesforce Platform
---
# Bind Inline Styles

Append a class or multiple classes on an element or component using its [`style` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/style).


```html
<div class="block" style={inlineStyles}></div>
```

This example uses a [getter](https://developer.salesforce.com/docs/platform/lwc/js-props/js-props-getters-setters.md) to set inline styles on an element. To provide multiple styles, separate the styles using a semi-colon. Also, use standard kebab-cased CSS property keys like `font-size`.

```javascript
import { LightningElement } from "lwc";

export default class extends LightningElement {
  percentage = 80;

  get inlineStyles() {
    return `width: ${this.percentage}%; font-size: 20px`;
  }
}
```

When binding inline styles, follow the [`style` global attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/style) guidelines. Consider using the `class` attribute with a stylesheet in your component bundle for reusability first. Using inline styles can be helpful when you need to compute properties to generate different styles based on a condition. For example, this function appends a background color that depends on the value `this.iconName`.

```javascript
get computedStyles() {
    if (this.iconName) {
        const color = getIconColor(this.iconName);
        if (color) {
            return `background-color: ${color}`;
        }
    }
    const fallbackColor = '#eee';
    return `background-color: ${fallbackColor}`;
}
```

Here's an example that uses an input field to change the size of a chart bar with an inline style. The `c-input` parent component assigns the `percentage` property based on user input. It uses the property to pass a value down to the child `c-chart` component. The child component evaluates the inline style based on the value that's passed down.


```html
<!-- c-input -->
<template>
    <div>
        Percentage:
        <input
            type="number"
            min="0"
            max="100"
            value={percentage}
            onchange={handlePercentageChange}
        ></input>
        <c-chart percentage={percentage}></c-chart>
    </div>
</template>
```

When the number in the input field changes, the `handlePercentageChange` event handler assigns the new value to `this.percentage`.

```javascript
// c-input
import { LightningElement } from "lwc";

export default class Input extends LightningElement {
  percentage = 50;

  handlePercentageChange(event) {
    const percentage = event.target.value;
    this.percentage = percentage <= 100 ? percentage : 100;
  }
}
```

The `c-chart` child component displays the `percentage` value, which is passed down from `c-input`.


```html
<!-- c-chart -->
<template>
    <div class="container">
        <div class="text">{percentage}%</div>
        <div class="bar" style={style}></div>
    </div>
</template>
```

`c-chart` evaluates the inline styles based on the `percentage` property.

```javascript
// c-chart
import { LightningElement, api } from "lwc";

export default class ChartBar extends LightningElement {
  @api percentage;

  get style() {
    return `width: ${this.percentage}%`;
  }
}
```

**See Also**

- [Style Components with CSS Stylesheets](https://developer.salesforce.com/docs/platform/lwc/create/css/create-components-css.md)
- [Share CSS Style Rules](https://developer.salesforce.com/docs/platform/lwc/create/css/create-components-css-share.md)
- [Anti-Patterns for Component Styling](https://developer.salesforce.com/docs/platform/lwc/create/css/create-components-css-antipatterns.md)
