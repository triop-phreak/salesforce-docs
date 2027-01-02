---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0ee38deb24b0f454e77b39af209bf93beb00b96fdec9137cec5592ea1b4c376
title: Bind HTML Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-class-binding.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-class-binding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 179505344941ca38ad796c46ed0783c5d660af3e4ea50a2d188e15025702842c
products:
  - Salesforce Platform
---
# Bind HTML Classes

| AVAILABLE API VERSIONS               |
| ------------------------------------ |
| Available in LWC API v62.0 and later |

Manipulate a component or an element's class list easily using its `class` attribute. You can use class object binding instead of string concatenation to generate complex class names.

Here's an example that evaluates multiple classes on an element.


```html
<template>
  <h1>Class Object Binding Demo</h1>
  <div class={computedClassNames}>Evaluate some classes here</div>
</template>
```

Pass in your class object to the getter.

```javascript
import { LightningElement } from "lwc";

export default class extends LightningElement {
  position = "left";
  fullWidth = true;
  hidden = false;

  get computedClassNames() {
    return [
      "div__block",
      this.position && `div_${this.position}`,
      {
        "div_full-width": this.fullWidth,
        hidden: this.hidden,
      },
    ];
  }
}
```

Your element renders like this.

```html
<div class="div__block div_left div_full-width">Evaluate some classes here</div>
```

## Class Binding Considerations

In LWC API v62.0 and later, use an array or an object to bind multiple styles to an element's `class` attribute.

- An array is evaluated based on its individual items based on class object binding semantics. For example, if you pass in `["highlight", "yellow"]`, the element renders `class="highlight yellow"`.
- An object is evaluated based on class object binding semantics. LWC iterates over the enumerable string properties on the object, excluding symbols and properties on the proto-chain. It applies the classes with the keys associated with a truthy value. For example, if you pass in `{ highlight: true, hidden: false }`, the element renders `class="highlight"`.

In LWC API v62.0 and later, booleans, numbers, and functions are removed instead of converted to a string. For example, if you pass in `true`, `false`, or `10`, the element renders `class=""`. LWC ignores all other values, like primitive and complex objects.

To render a boolean or numerical value as a string, such as `class="false"` or `class="1"`, convert the value to a string using `String(value)`.

**note:** Before LWC API v62.0（equivalent to LWC OSS v7.0.0), the `class` attribute rendered booleans, numbers, functions, arrays, and objects differently. See [_LWC v7.0.0_: Class object binding](https://github.com/salesforce/lwc/releases/tag/v7.0.0#class-object-binding).

## Class Binding Examples

These examples show the differences between LWC API v62.0 and previous versions.

| Type     | Example                                                 | Output in LWC API v62.0        | Output in LWC API v61.0                   |
| -------- | ------------------------------------------------------- | ------------------------------ | ----------------------------------------- |
| String   | `"note highlight"`                                      | `class="note highlight"`       | `class="note highlight"`                  |
| Boolean  | false                                                   | `class=""`                     | `class="false"`                           |
| Number   | 10                                                      | `class=""`                     | `class="10"`                              |
| Function | `() => {}`                                              | `class=""`                     | `class="() => {}"`                        |
| Array    | `["note", "highlight"]`                                 | `class="note highlight"`       | `class="note,highlight"`                  |
|          | `[false, 'note', null]`                                 | `class="note"`                 | `class="false,note,"`                     |
|          | `['block', { note: true }, ['highlight']]`              | `class="block note highlight"` | `class="block,[object Object],highlight"` |
| Object   | `{block: true, hidden: false, 'note highlight': true }` | `class="block note highlight"` | `class="[object Object]"`                 |

**See Also**

- [Bind Inline Styles](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-style-binding.md)
- [Anti-Patterns for Component Styling](https://developer.salesforce.com/docs/platform/lwc/guide/css/create-components-css-antipatterns.md)
