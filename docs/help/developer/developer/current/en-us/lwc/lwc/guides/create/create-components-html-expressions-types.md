---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39fa1d20c8ace1e43469f222b35ebf6e843aa6ec380d28d3a703951e41900a29
title: Supported Expression Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-html-expressions-types.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-expressions-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad9f11954f20103153342d79b269c722307036da788c3747e7b7d98ebea1abd3
products:
  - Salesforce Platform
---
# Supported Expression Types

Template expressions can contain any JavaScript expression that is valid in a template context. This topic enumerates and provides a wide range of examples of supported expression types. For some restrictions on expressions in an HTML template, see [HTML Syntax Compatibility](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-expressions-compatibility.md).

## Literals

All JavaScript literal types are supported in template expressions.

### String Literals

While you don't need an expression to display a simple string in a template, string literals can be useful when composing user interface messages. See [Template Literals](#template-literals).

```html
<template>
  <div>{'Hello World'}</div>
</template>
```

### Numeric Literals

All numeric literal formats are supported:

```html
<template>
  <!-- Integer literals -->
  <div>{42}</div>

  <!-- Float literals -->
  <div>{42.42}</div>

  <!-- Binary literals -->
  <div>{0b1001011}</div>

  <!-- Octal literals -->
  <div>{0o42}</div>

  <!-- Hexadecimal literals -->
  <div>{0x42}</div>

  <!-- Exponentiation -->
  <div>{2 ** 3}</div>
</template>
```

### Boolean Literals

```html
<template>
  <div>{true}</div>
  <div>{false}</div>
</template>
```

### Null Literal

```html
<template>
  <div>{null}</div>
</template>
```

## Template Literals

Template literals allow you to embed expressions inside string literals using `${}` syntax.

```html
<template>
  <div>{`User: ${firstName} ${lastName}`}</div>
  <div>{`Status: ${isActive ? 'Active' : 'Inactive'}`}</div>
  <div>{`Price: $${price.toFixed(2)}`}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class TemplateLiteralsComponent extends LightningElement {
  firstName = "John";
  lastName = "Doe";
  isActive = true;
  price = 99.99;
}
```

_Tagged template literals_ are also supported:

```html
<template>
  <div>{formatCurrency`Total: ${amount}`}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class TaggedTemplateComponent extends LightningElement {
  amount = 100;

  formatCurrency(strings, amount) {
    return `$${amount.toFixed(2)}`;
  }
}
```

See [Tagged Templates](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates) at MDN for additional details regarding tagged template literals.

**note:** Being too adventurous with tagged templates can lead to hard-to-understand template markup. Template expressions are intended to simplify your code. Take advantage of it.

## Identifiers and Member Expressions

Direct property access and member expressions are fully supported.

```html
<template>
  <div>{ hello().world }</div>
  <div>{ anotherWorld.sayHello() }</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class IdentifiersComponent extends LightningElement {
  hello() {
    return {
      world: "Hi there!",
    };
  }

  anotherWorld = {
    sayHello: () => "Hello from a function!",
  };
}
```

## Ternary Operators

Conditional expressions using the ternary operator (`? :`) for dynamic content.

```html
<template>
  <div>{isLoggedIn ? 'Welcome back!' : 'Please log in'}</div>
  <div>{age >= 18 ? 'Adult' : 'Minor'}</div>

  <!-- Compact form without spaces -->
  <div>{darkMode?nowItsDark:seeTheLight}</div>

  <!-- Nested ternary -->
  <div>{score > 80 ? 'Excellent' : score > 60 ? 'Good' : 'Needs Improvement'}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class TernaryComponent extends LightningElement {
  isLoggedIn = true;
  age = 25;
  score = 75;
  darkMode = true;
  nowItsDark = "Dark value";
  seeTheLight = "Light value";
}
```

## Logical Operators

Logical AND (`&&`) and OR (`||`) operators for conditional rendering and fallback values.

```html
<template>
  <div>{user && user.name}</div>
  <div>{error || 'No error occurred'}</div>
  <div>{isValid && isSubmitted && 'Form submitted successfully'}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class LogicalOperatorsComponent extends LightningElement {
  user = { name: "John Doe" };
  error = null;
  isValid = true;
  isSubmitted = true;
}
```

## Unary Operators

Various unary operators are supported.

### Logical NOT

```html
<template>
  <div>{!foo}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class LogicalNotComponent extends LightningElement {
  foo = true;
}
```

### Bitwise NOT

```html
<template>
  <div>{~foo}</div>
  <div>{~bar}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class BitwiseNotComponent extends LightningElement {
  foo = 5;
  bar = 10;
}
```

### typeof Operator

```html
<template>
  <div>{typeof foo}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class TypeofComponent extends LightningElement {
  foo = "test";
}
```

### void Operator

```html
<template>
  <div>{void bar}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class VoidComponent extends LightningElement {
  bar = "value";
}
```

## Binary Operators

All binary operators are supported for various operations.

### Arithmetic Operators

```html
<template>
  <div>{high + low}</div>
  <div>{high - low}</div>
  <div>{high * low}</div>
  <div>{high / low}</div>
  <div>{high ** low}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class ArithmeticComponent extends LightningElement {
  high = 10;
  low = 3;
}
```

### Relational Operators

```html
<template>
  <div>{big > little}</div>
  <div>{little > big}</div>
  <div>{big >= little}</div>
  <div>{big === little}</div>
  <div>{big !== little}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class RelationalComponent extends LightningElement {
  big = 10;
  little = 5;
}
```

**important:** Expressions must be HTML compliant because they are parsed as HTML. The “`<”` character in text node expressions like `{foo < bar}` would be interpreted as the opening of an HTML tag, causing a parsing error. However, `<` is allowed in attribute expressions when properly quoted.

- In text nodes: Use `{bar > foo}` instead of `{foo < bar}`
- In attributes: `{foo < bar}` works when quoted: `attr="{foo < bar}"`

See [HTML Syntax Compatibility](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-expressions-compatibility.md) for additional details.

### Bitwise Operators

```html
<template>
  <div>{foo & bar}</div>
  <div>{foo | bar}</div>
  <div>{foo ^ bar}</div>
  <div>{foo >> bar}</div>
  <div>{bar >> foo}</div>
  <div>{bar >>> foo}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class BitwiseComponent extends LightningElement {
  foo = 12; // 1100 in binary
  bar = 5; // 0101 in binary
}
```

## Function Calls

Call methods and functions directly in templates.

**tip:** Put your formatting functions in a separate [API module component](https://developer.salesforce.com/docs/platform/lwc/js/js-share-code.md) that you can easily import into any component that use them.

```html
<template>
  <div>{formatCurrency(price)}</div>
  <div>{getFullName(firstName, lastName)}</div>
  <div>{items.map(item => item.name).join(', ')}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class FunctionCallsComponent extends LightningElement {
  price = 99.99;
  firstName = "John";
  lastName = "Doe";
  items = [{ name: "Item 1" }, { name: "Item 2" }, { name: "Item 3" }];

  formatCurrency(price) {
    return `$${price.toFixed(2)}`;
  }

  getFullName(first, last) {
    return `${first} ${last}`;
  }
}
```

## Optional Call Expressions

Optional chaining for function calls is supported.

```html
<template>
  <div>{foo?.(bar)}</div>
  <div>{baz?.buzz?.(42)}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class OptionalCallComponent extends LightningElement {
  bar = "test";

  connectedCallback() {
    this.foo = (value) => `Called with: ${value}`;
    this.baz = {
      buzz: (value) => `Buzz called with: ${value}`,
    };
  }
}
```

## Array Expressions

Create and manipulate arrays inline.

```html
<template>
  <div>{[firstName, lastName].join(' ')}</div>
  <div>{items.length > 0 ? `Found ${items.length} items` : 'No items'}</div>
  <div>{[1, 2, 3, 4, 5].reduce((a, b) => a + b, 0)}</div>
  <div>{[1, bar, 'baz']}</div>
  <div>{['flop', floo, 2].join('')}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class ArrayExpressionsComponent extends LightningElement {
  firstName = "John";
  lastName = "Doe";
  items = ["item1", "item2", "item3"];
  bar = "bar value";
  floo = "floo value";
}
```

## Object Expressions

Create object literals and access their properties.

```html
<template>
  <div>{({ name: 'John', age: 30 }).name}</div>
  <div>{({ status: 'active' }).status}</div>
</template>
```

## Optional Chaining and Nullish Coalescing

Safe property access, and null and undefined handling.

```html
<template>
  <div>{user?.profile?.name ?? 'Anonymous'}</div>
  <div>{settings?.theme || 'default'}</div>
  <div>{data?.items?.length ?? 0}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class OptionalChainingComponent extends LightningElement {
  user = {
    profile: {
      name: "John Doe",
    },
  };
  settings = { theme: "dark" };
  data = { items: [1, 2, 3] };
}
```

## Computed Properties

Dynamic property access using bracket notation.

```html
<template>
  <div>{user['firstName']}</div>
  <div>{items[selectedIndex]}</div>
  <div>{config[`${prefix}Setting`]}</div>
  <div>{bar.baz.arr[quux]}</div>
  <div>{bar.arr[baz.quux]}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class ComputedPropertiesComponent extends LightningElement {
  user = { firstName: "John" };
  items = ["item1", "item2", "item3"];
  selectedIndex = 1;
  config = { mySetting: "value" };
  prefix = "my";
  bar = {
    arr: ["a", "b", "c"],
    baz: {
      arr: ["x", "y", "z"],
    },
  };
  baz = { quux: 0 };
  quux = 2;
}
```

## Arrow Functions

Arrow functions can be used for inline transformations and callbacks.

```html
<template>
  <div>{items.map(item => item.name.toUpperCase())}</div>
  <div>{numbers.filter(n => n > 10).length}</div>
  <div>{users.find(user => user.id === currentId)?.name}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class ArrowFunctionsComponent extends LightningElement {
  items = [{ name: "apple" }, { name: "banana" }, { name: "cherry" }];
  numbers = [5, 15, 25, 35];
  users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" },
  ];
  currentId = 2;
}
```

### Assignment Inside Arrow Functions

Assignment operations are allowed inside arrow functions.

```html
<template>
  <button onclick="{() => myField = 'foo'}">Set Label</button>
  <button onclick="{() => foo++}">Increment Foo</button>
  <div>Field: {myField}</div>
  <div>Foo: {foo}</div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class AssignmentComponent extends LightningElement {
  myField = "";
  foo = 0;
}
```

## Iterator Support

Expressions work within iterator directives.

```html
<template>
  <template for:each="{getBentoItems()}" for:item="okazu">
    <div key="{okazu}">
      <a onclick="{() => taberu(okazu)}">
        one
      </a>
    </div>
  </template>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class IteratorComponent extends LightningElement {
  allItems = ["sushi", "tempura", "miso", "ramen"];

  getBentoItems() {
    return this.allItems.filter((item) => item !== "ramen");
  }

  taberu(item) {
    alert(`Eating ${item}`);
  }
}
```

See [Example: Render Lists with Template Expressions](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-expressions-example-lists-iterators.md) for an extended example and discussion of using iterators in template expressions.

## LWC Directive Compatibility

Complex expressions work with LWC directives like `if:true`.

```html
<template>
  <template if:true="{state.isTrue && user?.isActive}">
    {foo} {bar}
  </template>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class DirectiveComponent extends LightningElement {
  state = { isTrue: true };
  user = { isActive: true };
  foo = "foo value";
  bar = "bar value";
}
```
