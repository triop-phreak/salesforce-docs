---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb766e47e975f9cff146ab57018073b587f08e359dc5d940c0d37b8569562ea8
title: Considerations and Limitations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-html-expressions-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-expressions-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc3b1ac257dbad59da46e28a6b7d34d1c113cfd6ffcd7a926aac048d1e8abaed
products:
  - Salesforce Platform
---
# Considerations and Limitations

It’s important to remember that the purpose of template expressions is to help you write maintainable code. Keeping presentation-only expressions in the component template is a good way to do this, but not if your expressions are so complex you can’t read them. Use your best judgement for what works for you and your development team, both today, and six weeks after the last time you looked at your markup.

Additionally, while template expressions offer enhanced capabilities, certain limitations exist to maintain performance and security.

## Version Requirement

Complex template expressions are supported for components with API version 66.0 and later. Components with API versions before 66.0 in their `js-meta.xml` file don’t support complex expressions. Expression evaluation falls back to basic property binding. Attempting to use a complex expression on a component with a lower API version will result in compiler errors.

## Managed Packages

Complex template expressions aren't currently supported in managed packages. For components in managed packages, use only [simple property binding](https://developer.salesforce.com/docs/platform/lwc/js-props/js-props-getter.md) in your templates.

## `this` Keyword

The `this` keyword isn’t allowed in template expressions.

```html
<!-- ❌ Invalid -->
<div>{this.property}</div>
<!-- Error: 'this' is not allowed in template expressions -->

<!-- ✅ Valid - direct property access -->
<div>{property}</div>
```

```javascript
import { LightningElement } from "lwc";

export default class ThisKeywordComponent extends LightningElement {
  property = "value";
}
```

## Function Declarations

Only arrow functions are supported, not function declarations.

```html
<!-- ❌ Invalid -->
<div>{function getName() { return 'John'; }()}</div>
<!-- Error: Function declarations are not allowed in template expressions -->

<!-- ✅ Valid -->
<div>{(() => 'John')()}</div>
```

## Block Body Arrow Functions

Arrow functions with block bodies aren’t supported.

```html
<!-- ❌ Invalid -->
<div>{items.map(item => { return item.name; })}</div>
<!-- Error: Arrow functions with block bodies are not allowed -->

<!-- ✅ Valid -->
<div>{items.map(item => item.name)}</div>
```

```javascript
import { LightningElement } from "lwc";

export default class BlockBodyComponent extends LightningElement {
  items = [{ name: "Item 1" }, { name: "Item 2" }, { name: "Item 3" }];
}
```

## Async Arrow Functions

Async arrow functions aren’t supported.

```html
<!-- ❌ Invalid -->
<div>{async () => await fetchData()}</div>

<!-- ✅ Use component methods instead -->
<div>{asyncData}</div>
```

```javascript
import { LightningElement } from "lwc";

export default class AsyncArrowComponent extends LightningElement {
  asyncData = "Loading...";

  connectedCallback() {
    this.loadData();
  }

  async loadData() {
    this.asyncData = await this.fetchData();
  }

  async fetchData() {
    // Simulate async operation
    return "Data loaded";
  }
}
```

## Await Expressions

Asynchronous operations aren’t supported in template expressions.

```html
<!-- ❌ Invalid -->
<div>{await fetchData()}</div>

<!-- ✅ Use component methods instead -->
<div>{asyncData}</div>
```

```javascript
import { LightningElement } from "lwc";

export default class AwaitComponent extends LightningElement {
  asyncData = "Loading...";

  connectedCallback() {
    this.loadData();
  }

  async loadData() {
    this.asyncData = await this.fetchData();
  }

  async fetchData() {
    // Simulate async operation
    return "Data loaded";
  }
}
```

## Assignment Operations Outside Arrow Functions

Assignment operators aren’t allowed outside of arrow functions.

```html
<!-- ❌ Invalid -->
<div>{count = count + 1}</div>
<!-- Error: Assignment operators are not allowed outside arrow functions -->
<button>{count += 1}</button>
<!-- Error: Assignment operators are not allowed outside arrow functions -->
```

## Update Operators Outside Arrow Functions

Update operators (`++`, `--`) aren’t allowed outside of arrow functions.

```html
<!-- ❌ Invalid -->
<div>{count++}</div>
<!-- Error: Update operators are not allowed outside arrow functions -->
<button onclick="{foo++}"></button>
<!-- Error: Update operators are not allowed outside arrow functions -->
```

## New Operator

The `new` operator isn’t supported for creating instances.

```html
<!-- ❌ Invalid -->
<div>{new Date()}</div>
<!-- Error: 'new' operator is not allowed in template expressions -->
<button onclick="{() => new Day()}">Set Day</button>
<!-- Error: 'new' operator is not allowed in template expressions -->

<!-- ✅ Use component methods instead -->
<div>{currentDate}</div>
```

```javascript
import { LightningElement } from "lwc";

export default class NewOperatorComponent extends LightningElement {
  currentDate = new Date().toLocaleDateString();
}
```

## Delete Operator

The `delete` operator isn’t supported.

```html
<!-- ❌ Invalid (Use component methods instead) -->
<button onclick="{() => delete baz}"></button>
```

## Throw Statements

Throw statements aren’t supported in template expressions.

```html
<!-- ❌ Invalid -->
<button onclick="{() => throw 'oh no!'}"></button>

<!-- ✅ Use component methods instead -->
<button onclick="{handleError}">Handle Error</button>
```

```javascript
import { LightningElement } from "lwc";

export default class ThrowComponent extends LightningElement {
  handleError = () => {
    try {
      throw new Error("oh no!");
    } catch (error) {
      console.error(error.message);
    }
  };
}
```

## Yield Expressions

Yield expressions aren’t supported.

```html
<!-- ❌ Invalid -->
<div>{yield bar}</div>

<!-- ✅ Use component methods instead -->
<div>{generatedValue}</div>
```

```javascript
import { LightningElement } from "lwc";

export default class YieldComponent extends LightningElement {
  bar = "value";
  generatedValue = "computed value";
}
```

## Super Keyword

The `super` keyword isn’t supported.

```html
<!-- ❌ Invalid -->
<button onclick="{super('duper')}"></button>
```

## Import Statements

Import statements aren’t supported in template expressions.

```html
<!-- ❌ Invalid -->
<button onclick="{() => import('foo').then(doThingWithFoo)}"></button>
```

## Import.meta

The `import.meta` object isn’t supported.

```html
<!-- ❌ Invalid -->
<button onclick="{() => doThing(import.meta.env.SSR)}"></button>
```

## Class Expressions

Class expressions aren’t supported.

```html
<!-- ❌ Invalid -->
<div>{class Bar { method() {} }}</div>
```

## Regular Expression Literals

Regular expression literals aren’t supported.

```html
<!-- ❌ Invalid -->
<div>{/wannabe/g}</div>

<!-- ✅ Use component properties instead -->
<div>{regexPattern}</div>
```

```javascript
import { LightningElement } from "lwc";

export default class RegexComponent extends LightningElement {
  regexPattern = /wannabe/g;
}
```

## BigInt Literals

BigInt literals aren’t supported.

```html
<!-- ❌ Invalid -->
<div>{1n}</div>
<div>{transformBigInt(1n)}</div>

<!-- ✅ Use component methods instead -->
<div>{bigIntValue}</div>
```

```javascript
import { LightningElement } from "lwc";

export default class BigIntComponent extends LightningElement {
  bigIntValue = BigInt(1).toString();

  transformBigInt(value) {
    return value.toString();
  }
}
```

## Comments Inside Expressions

Comments aren’t allowed inside template expressions.

```html
<!-- ❌ Invalid -->
<div>{/* what do you think ? */ someValue}</div>
```

## Comma Operator

The comma operator isn’t supported.

```html
<!-- ❌ Invalid -->
<button onclick="{(one(), two(), three())}"></button>

<!-- ✅ Use component methods instead -->
<button onclick="{executeSequence}">Execute Sequence</button>
```

```javascript
import { LightningElement } from "lwc";

export default class CommaOperatorComponent extends LightningElement {
  executeSequence = () => {
    this.one();
    this.two();
    this.three();
  };

  one() {
    alert("one");
  }
  two() {
    alert("two");
  }
  three() {
    alert("three");
  }
}
```

## Unquoted Expressions in Attributes

Template expressions in attributes must be quoted. Using unquoted template expressions will result in compilation or runtime errors.

```html
<!-- ❌ Error: Complex expression without quotes -->
<div class={isActive ? 'active' : 'inactive'}></div>
<!-- Error: Template syntax error: Expected quoted attribute value -->

<!-- ❌ Error: Function call without quotes -->
<button onclick={handleClick()}>Click me</button>
<!-- Error: Template syntax error: Expected quoted attribute value -->

<!-- ❌ Error: Method call without quotes -->
<input value={user?.getName() ?? 'Enter name'}>
<!-- Error: Template syntax error: Expected quoted attribute value -->

<!-- ✅ Valid - quoted complex expressions -->
<div class="{isActive ? 'active' : 'inactive'}"></div>
<button onclick="{handleClick}">Click me</button>
<input value="{user?.getName() ?? 'Enter name'}">
```

```javascript
import { LightningElement } from "lwc";

export default class QuotingErrorsComponent extends LightningElement {
  isActive = true;
  user = {
    getName() {
      return "John Doe";
    },
  };

  handleClick() {
    console.log("Clicked");
  }
}
```
