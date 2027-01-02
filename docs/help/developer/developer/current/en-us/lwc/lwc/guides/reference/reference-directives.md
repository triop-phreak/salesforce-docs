---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57b1c369a9c7af8a5cc10cf2f4cafbb9c76767d0a582b7afd93e54121ef0a6b3
title: HTML Template Directives
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-directives.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-directives.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7551fc42f926eb4777da4025f688aafff6658c0ae08ee78179ba49d8d85e16bf
products:
  - Salesforce Platform
---
# HTML Template Directives

A directive is a special attribute that adds dynamic behavior to an HTML template. You can use certain directives on a root `<template>` tag, a nested `<template>` tag, or an HTML element such as a `<p>` tag. Some directives are supported for use with different tags.

This page lists guidelines for using HTML template directives.

## Directives for Root Templates

A root `<template>` tag is the first element in a component's HTML template. It supports the following directives.

### `lwc&colon;preserve-comments`

Preserves HTML comments so that they are rendered in the DOM. For example, you can use [conditional comments](https://developer.salesforce.com/docs/platform/lwc/guide/%3Chttps://docs.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/compatibility/ms537512(v=vs.85)>) to improve design and styling in specific browsers.


```html
<template lwc:preserve-comments>
  <!-- This comment is preserved in the DOM -->
  <h2>Hello HTML comments!</h2>
  <template lwc:if={display}>
    <!-- More comments in a nested template -->
    Hello again!
  </template>
</template>
```

When `lwc:preserve-comments` is enabled, you can’t place comments between sibling conditional directives.


```html
<!-- Invalid -->
<template lwc:preserve-comments>
  <template lwc:if={property}></template>
  <!-- Remove this comment -->
  <template lwc:else></template>
</template>
```

### `lwc&colon;render-mode='light'`

Renders a component using [light DOM](https://developer.salesforce.com/docs/platform/lwc/create/create-light-dom.md), which enables third-party tools to traverse the DOM using standard browser query APIs such as `querySelector`.

## Directives for Nested Templates

A component's template can include nested `<template>` tags with certain directives. These nested `<template>` tags support only the following directives.

### `for&colon;each={array}`

Iterates over an array and renders a list. `for:each={array}` can be used with nested templates and HTML elements. See [Render Lists](https://developer.salesforce.com/docs/platform/lwc/create/create-lists.md).

### `for&colon;item=''currentItem''`

Accesses the current item.

The `currentItem` placeholder is an identifier that the model injects into the current scope.

### `for&colon;index=''index''`

Accesses the current item's zero-based index.

The `index` placeholder is a new identifier that the model injects into the current scope.

### `if&colon;true|false={expression}`

**important:** The `if:true` and `if:false` directives are no longer recommended. They may be deprecated and removed in the future. Use `lwc:if`, `lwc:elseif`, and `lwc:else` instead.

`if:true|false={expression}` conditionally renders DOM elements in a template, calling the expression for each of `if:true` and `if:false`. In cases where you chain `if:true` and `if:false` directives, they are not as performant nor as lightweight as the `lwc:if`, `lwc:elseif`, and `lwc:else` directives. See [Render DOM Elements Conditionally](https://developer.salesforce.com/docs/platform/lwc/create/create-conditional.md).

The `expression` can be a JavaScript identifier (for example, `person`) or dot notation that accesses a property from an object (`person.firstName`).

The engine doesn’t allow computed expressions (`person[2].name['John']`). To compute the value of `expression`, use a [getter](https://developer.salesforce.com/docs/platform/lwc/js-props/js-props-getter.md) in the JavaScript class.

### `lwc&colon;if|elseif={expression}` and `lwc&colon;else`

Conditionally render DOM elements in a template. `lwc:if`, `lwc:elseif`, and `lwc:else` supersede the `if:true` and `if:false` directives.

Use the conditional directives on nested `<template>` tags, `<div>` tags or other HTML elements, and on your custom components tags like `<c-custom-cmp>`.

Both `lwc:elseif` and `lwc:else` must be immediately preceded by a sibling `lwc:if` or `lwc:elseif`.


```html
<template lwc:if={expression}></template>
<template lwc:else></template>
```

Both `lwc:if` and `lwc:elseif` must evaluate an expression. However, `lwc:else` must not have an attribute value.


```html
<template lwc:if={expression}></template>
<template lwc:elseif={expression_elseif1}></template>
<template lwc:elseif={expression_elseif2}></template>
<template lwc:else></template>
```

The expression passed in to `lwc:if` and `lwc:elseif` supports simple dot notation. Complex expressions like `!condition`, `object?.property?.condition` or `sum % 2 === 1` aren't supported. To compute such expressions, use a [getter](https://developer.salesforce.com/docs/platform/lwc/js-props/js-props-getters-setters.md) in the JavaScript class.

**note:** The expressions and property getters are only accessed once per instance of an `lwc:if` or `lwc:elseif`. In the above case, if `expression` is truthy, then none of the other property getters are accessed.

You can't precede `lwc:elseif` or `lwc:else` with text or another element. Whitespace is ignored between the tags when the whitespace is a sibling of the conditional directive. For example you can't have a `<div>` tag that comes after `lwc:if` and before `lwc:else`.


```html
<!-- Invalid -->
<template lwc:if={expression}></template>
This text node makes the pattern invalid
<div>This div tag makes the pattern invalid</div>
<template lwc:else></template>
```

Code comments can be included as a sibling of the conditional directive only if `lwc:preserve-comments` isn't enabled.

To check for a [falsy](https://developer.mozilla.org/en-US/docs/Glossary/Falsy), pass in the negation operator in your getter's return value so the `expression` is `true`.


```html
<template lwc:if={notCondition}></template>
```

```javascript
get notCondition() {
    return !this.condition;
}
```

**note:** `lwc:if`, `lwc:elseif`, and `lwc:else` can't be applied to the same element and they cannot be combined with the `if:true` and `if:false` directives.

### `iterator&colon;iteratorname={array}`

Applies special behavior to the first or last item in an array and renders a list. `iterator:iteratorname={array}` can be used with nested templates and HTML elements. `iteratorname` must be lowercase. See [Render Lists](https://developer.salesforce.com/docs/platform/lwc/create/create-lists.md).

Accesses these properties on the `iteratorname`:

- `value`—The value of the item in the list. Use this property to access the properties of the array. For example, `iteratorname.value.propertyName`.
- `index`—The index of the item in the list.
- `first`—A boolean value indicating whether this item is the first item in the list.
- `last`—A boolean value indicating whether this item is the last item in the list.

### `lwc&colon;slot-data`

Links the scoped slot fragment in a parent component to the `lwc:slot-bind` directive in a child component. The child component must use [light DOM](https://developer.salesforce.com/docs/platform/lwc/create/create-light-dom.md).

Add `lwc:slot-data` to the `<template>` element in the parent component and set the value of `lwc:slot-data` to a string literal.

The `<template lwc:slot-data>` element must be a direct child of a custom element. For example, the `<template lwc:slot-data>` element is nested in the custom element `<c-child>`.

The string literal for `lwc:slot-data` and the variable used by the corresponding `lwc:slot-bind` don’t have to share the same name.

A `<template>` element can have only one instance of `lwc:slot-data`. A scoped slot fragment binds to only one child component.

## Directives for Slots

A `<slot>` tag supports the following directives.

### `lwc&colon;slot-bind`

This directive binds data to the scoped slot in a child component. The child component must use [light DOM](https://developer.salesforce.com/docs/platform/lwc/create/create-light-dom.md).

Add `lwc:slot-bind` to the `<slot>` element of the child component and set the value of `lwc:slot-bind` to a variable name.

The `<slot lwc:slot-bind>` element can only be used in a light DOM element’s HTML `<template>`.

You can add only one instance of `lwc:slot-bind` to a `<slot>` element. A scoped slot can bind to only one source of data.

## Directives for HTML Elements

You can use certain directives on an HTML element, such as on a `<p>` tag, a base component, or your own custom component.

The `lwc:if`, `lwc:elseif`, and `lwc:else` directives in the previous section are also supported for use with HTML tags, a base component, or your own custom component.

### `for&colon;each={array}`

Iterates over an array and renders a list, using `for:item={currentItem}` and `for:index={index}`. Also supported for use with nested templates, as described in the previous section.

### `iterator&colon;iteratorname={array}`

Applies special behavior to the first or last item in an array and renders a list. Also supported for use with nested templates, as described in the previous section.

### `key={uniqueId}`

Improves rendering performance by assigning a unique identifier to each item in a list. Use this directive with `iterator:iteratorname={array}` or `for:each={array}`.

The `key` must be a string or a number, it can’t be an object. The engine uses the keys to determine which items have changed. See [Render Lists](https://developer.salesforce.com/docs/platform/lwc/create/create-lists.md).

### `lwc&colon;dom=''manual''`

Add this directive to a native HTML element to call `appendChild()` on the element from the owner’s JavaScript class and preserve styling.

If a call to `appendChild()` manipulates the DOM, styling isn’t applied to the appended element. Using JavaScript to manipulate the DOM isn’t recommended when programming Lightning web components, but some third-party JavaScript libraries require it.

### `lwc&colon;external`

Enables a third-party web component or custom element to be rendered as a native web component in an LWC template. See [Third-Party Web Components](https://developer.salesforce.com/docs/platform/lwc/create/create-use-third-party-intro.md).

### `lwc&colon;on={eventHandlers}`

Adds event listeners to an element dynamically.

```html
<template>
  <lightning-button lwc:on="{eventHandlers}" label="Click Me"></lightning-button>
</template>
```

The `lwc:on` directive uses the properties of the `eventHandlers` object to set up event listeners on the element. Each property key in the object specifies an event type to listen for.

```javascript
import { LightningElement } from "lwc";

export default class EventHandlersExample extends LightningElement {
  eventHandlers = {
    focus: function (event) {
      console.log("Button focused");
    },
    click: function (event) {
      console.log("Button clicked");
    },
  };
}
```

See [Add Event Listener Dynamically on Children](https://developer.salesforce.com/docs/platform/lwc/create/create-components-spread-dynamic.md).
### `lwc&colon;ref=''uniqueId''`

Refs locate DOM elements without a selector and query elements in a specified template only.

To use refs, add the `lwc:ref` directive to your element and assign it a value. To call that reference, use `this.refs`. In this example, `this.refs` references the directive `lwc:ref="myDiv"` to access the `<div>` at runtime.

```html
<template>
  <div lwc:ref="myDiv"></div>
</template>
```

```javascript
export default class extends LightningElement {
  renderedCallback() {
    console.log(this.refs.myDiv);
  }
}
```

We recommend that you use `this.refs` instead of `this.template.querySelector()` in shadow DOM or `this.querySelector()` in light DOM. For shadow DOM components, `this.refs` refers to elements inside of the shadow DOM. For light DOM components, `this.refs` refers to elements inside of the light DOM. If `lwc:ref` is not defined in the template, then `this.refs` returns undefined.

See [Access Elements the Component Owns](https://developer.salesforce.com/docs/platform/lwc/create/create-components-dom-work.md).

### `lwc&colon;spread={childProps}`

Spreads properties to a child component, enabling elements to accept an object that’s bound as properties at runtime. Define your properties in your component's JavaScript. To dynamically add an event handler, use [`lwc:on`](#lwccolononeventhandlers)instead.

```javascript
// c/myComponent.js
import { LightningElement } from "lwc";

export default class MyComponent extends LightningElement {
  childProps = {
    name: "My child property",
  };
}
```

Apply *childProps* as a property to the child component. Only one instance of `lwc:spread` on an element is allowed.


```html
<template>
  <a lwc:spread={childProps}></a>
</template>
```

See [Spread Properties on Child Components](https://developer.salesforce.com/docs/platform/lwc/create/create-components-spread-properties.md).

## Directives for Dynamic Components

To instantiate a component dynamically, use the `<lwc:component>` managed element with the `lwc:is` directive in a component's HTML file.

Here's an HTML template that uses `<lwc:component>`.


```html
<template>
    <div class="container">
        <lwc:component lwc:is={componentConstructor}></lwc:component>
    </div>
</template>
```

For more information, see [Dynamically Instantiate Components](https://developer.salesforce.com/docs/platform/lwc/js/js-dynamic-components.md).

**See Also**

- [Use HTML Templates](https://developer.salesforce.com/docs/platform/lwc/create/create-components-html-use.md)
- [Use Third-Party JavaScript Libraries](https://developer.salesforce.com/docs/platform/lwc/js/js-third-party-library.md)
