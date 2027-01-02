---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f2ac6f947a4e2fc2e38304590ab8906716f050aacfa2c11a1f78a8f9b3bd0ea
title: Spread Properties on Child Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-spread-properties.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-spread-properties.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1aa5ca8e52230362460e970c14cdff2958c3876b875624faab67fff8749df41f
products:
  - Salesforce Platform
---
# Spread Properties on Child Components

Pass a set of properties in an object to a child component using the `lwc:spread` directive. `lwc:spread` also enables elements to accept an object that's bound as properties at runtime.

You don't have to manually define each attribute or property in your template like this.


```html
<!-- Replace this with lwc:spread -->
<c-mycomponent name={config.name} country={config.country}></c-mycomponent>
```

`lwc:spread` makes it easier to work with large config or objects. You can dynamically pass multiple attributes or properties. However, it only spreads top-level properties. Nested objects won't be automatically spread.

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has an `apiSpread` component that demonstrates the `lwc:spread` directive.

The `lwc:spread` directive accepts one object.


```html
<!-- app.html -->
<template>
  <c-child lwc:spread={childProps}></c-child>
</template>
```

Use an object with key-value pairs, where the keys are property names.

```javascript
// app.js
import { LightningElement } from "lwc";

export default class extends LightningElement {
  childProps = { name: "James Smith", country: "USA" };
}
```

In your child component, use the properties in your template.

```html
<!-- child.html -->
<template>
  <p>Name: {name}</p>
  <p>Country : {country}</p>
</template>
```

Use the `@api` decorator to expose your properties to the parent component.

```javascript
// child.js
import { LightningElement, api } from "lwc";

export default class Child extends LightningElement {
  @api name;
  @api country;
}
```

`lwc:spread` is always applied last, so it overrides any properties that are directly declared in the template. Only one `lwc:spread` instance can be used on a directive.


```html
<!-- app.html -->
<template>
  <c-child name="lwc" lwc:spread={childProps}></c-child>
</template>
```

In this example, `c-child` passes `name` as `Lightning Web Components` even though the parent component is passing in `name="lwc"`. Ultimately, the child component takes the `"Lightning Web Components"` name.

```javascript
// app.js
import { LightningElement } from "lwc";

export default class extends LightningElement {
  childProps = { name: "Lightning Web Components" };
}
```

## Use `lwc:spread` With an Event Handler

`lwc:spread` doesn't bind the component to the event handlers defined in the template. For example, you can pass in an `onclick` handler in the object as the property name.


```html
<!-- app.html -->
<template>
  <c-child lwc:spread={simpleProps}></c-child>
</template>
```

Here, `c-child` passes `name` as `LWC`. When the c-child element is clicked, `spreadClick()` replaces `name` with `Lightning Web Components`.

```javascript
// app.js
import { LightningElement } from "lwc";

export default class extends LightningElement {
  simpleProps = { name: "LWC", onclick: this.spreadClick.bind(this) };
  spreadClick() {
    this.simpleProps = { name: "Lightning Web Components" };
  }
}
```

Although we don't include `onclick` in `spreadClick()`, the element contains `onclick` as previously assigned to it via the `simpleProps` object.

## Reflect HTML Attributes on a Child Component

Most of the HTML attributes are [reflected as properties](https://developer.salesforce.com/docs/platform/lwc/js-props/js-props-html-attributes.md). For example, `class` attribute is reflected as `className` property.

Let's say you pass properties to a child component.


```html
<!-- app.html -->
<template>
  <c-child lwc:spread={spanProps}></c-child>
</template>
```

As a result, the `spanProps` property causes the element to be rendered as `<c-child class="spanclass" id="mySpan"></c-child>`.

```javascript
// app.js
import { LightningElement } from "lwc";

export default class extends LightningElement {
  spanProps = { className: "spanclass", id: "myspan" };
}
```

**See Also**

- [HTML Template Directives](https://developer.salesforce.com/docs/platform/lwc/reference/reference-directives.md)
- [Add Event Listeners Dynamically on Children](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-spread-dynamic.md)
