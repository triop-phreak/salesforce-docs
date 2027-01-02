---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73c6c49ac6a66defa12e3635a1b4189563d951877d98ad83aaebc22b090fa053
title: Use HTML Templates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-html-use.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-use.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eff7c4cf0e8447c2a05f66ffb9823314b5f5cff35d6b02c54994d35f9e71ba46
products:
  - Salesforce Platform
---
# Use HTML Templates

Write templates using standard HTML and a few directives that are unique to Lightning Web Components.

When a component renders, the `<template>` tag is replaced with the name of the component, `<namespace-component-name>`.

```html
<!-- myComponent.html -->
<template>
  <div class="slds-var-m-around_medium">Hello World</div>
</template>
```

For example, in the browser console, a component with the template `myComponent.html` renders as `<c-my-component>`, where `c` is the default namespace.

```html
<c-my-component>
  <div class="slds-var-m-around_medium">Hello, World!</div>
</c-my-component>
```

HTML templates also render data to the DOM. Use simple syntax to declaratively bind a component’s template to data in the component’s JavaScript class.

## Nested Templates

A template can include nested `<template>` tags with directives.

Directives are special HTML attributes, like `lwc:if` and `for:each`, which give you more power to manipulate the DOM in markup.

Nested `<template>` tags must include one of the following directives: `for:each`, `iterator:iteratorname`, `lwc:if`, `lwc:else`, `lwc:elseif`, or `if:true|false`.

**note:** Nested `<template>` tags can't be used with other directives or HTML attributes. Invalid template usage is ignored—the template and its children aren't rendered in the DOM, and a warning is returned when you load the component.

For example, instead of using the `class` attribute on a nested `<template>` tag, use the `class` attribute on a `<div>` or `<span>` tag instead.

## HTML Template Considerations

Your components can throw an error or a warning for an invalid HTML syntax. If you use VS Code, we recommend installing the [Salesforce Extensions Pack](https://developer.salesforce.com/tools/vscode/en/getting-started/install#salesforce-extensions-for-visual-studio-code). This extension flags malformed or incorrect code while you type, which is helpful when working with template directives.

For more information on which directives are supported on the root or nested `<template>` tag, see [HTML Template Directives](https://developer.salesforce.com/docs/platform/lwc/reference/reference-directives.md).

**See Also**

- [Render DOM Elements Conditionally](https://developer.salesforce.com/docs/platform/lwc/guide/create-conditional.md)
- [Render Lists](https://developer.salesforce.com/docs/platform/lwc/guide/create-lists.md)
- [HTML Template Errors](https://developer.salesforce.com/docs/platform/lwc/reference/reference-template-errors.md)
