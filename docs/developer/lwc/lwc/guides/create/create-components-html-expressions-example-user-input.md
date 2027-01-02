---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c14f50c433ec1cdda6e6fafe3b0ccaab928701d34b57c5c12f4941d13caa17c4
title: "Example: Handle User Input with Complex Expressions"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-html-expressions-example-user-input.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-expressions-example-user-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b20fd570ab2defe413ddc58fb6caaaabd66b19976afdecdd18abdb08cceecda5
products:
  - Salesforce Platform
---
# Example: Handle User Input with Complex Expressions

This component has an input field that asks for a name to greet. When the value of the input field changes, the component changes the value of the bound `name` property and uses complex expressions to format the output.

```html
<template>
  <input value="{name}" oninput="{handleInput}" placeholder="Enter your name" />
  <div>{name ? `Hello, ${name.trim().toUpperCase()}!` : 'Please enter your name'}</div>
  <div>{name ? `Your name has ${name.length} characters` : ''}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class UserInputComponent extends LightningElement {
  name = "";

  handleInput(event) {
    this.name = event.target.value;
  }
}
```

The `<input>` element uses the `oninput` event to listen for a change to its value. To bind the `handleInput` function to the template, we use the same syntax that we use to bind a property, `{...}`. The `handleInput` JavaScript function executes when the value of the `<input>` element changes.

When the value of the `name` property changes, the component re-renders and the following expression is evaluated.

```html
{name ? `Hello, ${name.toUpperCase()}!` : 'Please enter your name'}
```

Notice in the JavaScript class that `handleInput` is passed an `event` object. The `event` object contains information about the `input` event. The component uses the `event` object to get the value that the user enters into the input field.
