---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab4197eb1a277e7b59c9d1eb2e1b8a70b5f6ec10ca5d129868fdeeb88307e760
title: Common Error Messages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-html-expressions-errors.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-expressions-errors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51bd561a977d7b3a143af02d77b5d580156d924bc1c2f914e922667859ed2f2b
products:
  - Salesforce Platform
---
# Common Error Messages

Here are some common error messages you may encounter when using complex template expressions:

- **"Template syntax error: Expected quoted attribute value"** — Complex expression in attribute without quotes
- **"Template syntax error: Unexpected token"** — HTML non-compliant character (like `<`) in text node, or malformed expression
- **"'this' is not allowed in template expressions"** — Using `this` keyword
- **"'new' operator is not allowed in template expressions"** — Using `new` operator
- **"Function declarations are not allowed in template expressions"** — Using function declaration instead of arrow function
- **"Arrow functions with block bodies are not allowed"** — Using block body in arrow function
- **"Assignment operators are not allowed outside arrow functions"** — Assignment outside arrow function
- **"Update operators are not allowed outside arrow functions"** — Update operator (`++`, `--`) outside arrow function

## HTML Compliance Errors in Text Nodes

Using HTML non-compliant characters like `<` in text node expressions will cause parsing errors.

```html
<!-- ❌ Error: < character in text node -->
<div>{age < 18 ? 'Minor' : 'Adult'}</div>
<!-- Error: Template syntax error: Unexpected token -->

<!-- ❌ Error: <= operator in text node -->
<div>{count <= 10 ? 'Low' : 'High'}</div>
<!-- Error: Template syntax error: Unexpected token -->

<!-- ✅ Valid - use HTML-compliant alternatives -->
<div>{age >= 18 ? 'Adult' : 'Minor'}</div>
<div>{count > 10 ? 'High' : 'Low'}</div>
```

## Syntax Errors in Expressions

Malformed expressions will result in syntax errors.

```html
<!-- ❌ Error: Missing closing parenthesis -->
<div>{formatCurrency(price}</div>
<!-- Error: Expected closing parenthesis -->

<!-- ❌ Error: Missing closing brace in template literal -->
<div>{`Hello ${name`}</div>
<!-- Error: Expected closing brace in template literal -->

<!-- ❌ Error: Invalid operator usage -->
<div>{foo && && bar}</div>
<!-- Error: Unexpected token -->

<!-- ✅ Valid expressions -->
<div>{formatCurrency(price)}</div>
<div>{`Hello ${name}`}</div>
<div>{foo && bar}</div>
```

```javascript
import { LightningElement } from "lwc";

export default class SyntaxErrorsComponent extends LightningElement {
  price = 99.99;
  name = "World";
  foo = true;
  bar = "value";

  formatCurrency(price) {
    return `$${price.toFixed(2)}`;
  }
}
```
