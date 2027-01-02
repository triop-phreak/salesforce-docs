---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc61a872a3593f419595c17f64adc2445a2692d92c6b009c314cd37416581e85
title: Boolean Properties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/js-props/js-props-boolean.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/js-props-boolean.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bd092e5cc546bc84dcbee6245b7335b3d6f8b35e4be43919d1ca1cc021bd262
products:
  - Salesforce Platform
---
# Boolean Properties

Boolean attributes on standard HTML Elements are set to `true` by adding the attribute to the element. The absence of the attribute defaults the attribute to `false`. Therefore, the default value of an attribute is always `false`. Lightning web components use the same principle for boolean properties.

## Set a Property Statically

Always set the default value for a boolean public property to `false`. If you set the default value to `true` instead in `bool.js`, there’s no way to statically toggle the value to `false` in markup.

```javascript
// bool.js
import { LightningElement, api } from "lwc";

export default class Bool extends LightningElement {
  @api show = false;
}
```

Here’s the HTML file.

```html
<!-- bool.html -->
<template>
  <p>show value: {show}</p>
</template>
```

The parent component includes `c-bool`, which displays the default value of `false` because the `show` attribute isn’t added to `<c-bool>`.

**important:** The only way to specify `false` in markup is to omit the boolean attribute. Setting `show="false"` in markup evaluates to `true`.

```html
<!-- parent.html -->
<template>
  <c-bool></c-bool>
</template>
```

To set the `show` property to `true`, add a `show` attribute with an empty value to the markup. This version of `c-parent` displays a value for `true` for the `show` property.

```html
<!-- parent.html -->
<template>
  <c-bool show></c-bool>
</template>
```

The value of `show` is `true`, but a `show` attribute isn’t reflected in the rendered HTML unless you explicitly reflect it by calling `setAttribute`. See [Reflect JavaScript Properties to HTML Attributes](https://developer.salesforce.com/docs/platform/lwc/js-props/js-props-html-attributes.md).

**note:** When a boolean attribute’s value is `true`, the rendered HTML is `<my-component my-attribute>`.

## Set a Property Dynamically

To toggle the value dynamically, pass down a dynamic computed value from the parent component. For example:


```html
<!-- parent.html -->
<template>
  <c-bool show={computedValue}></c-bool>
</template>
```

Use a JavaScript getter in `parent.js` to return the value of `{computedValue}`.

**See Also**

- [Data Binding in a Template](https://developer.salesforce.com/docs/platform/lwc/js-props/js-props-getter.md)
