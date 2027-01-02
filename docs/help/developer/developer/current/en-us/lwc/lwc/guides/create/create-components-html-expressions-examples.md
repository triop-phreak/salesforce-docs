---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51d9df9f9315289b16cfad3cf95a04fd5304c9fd3235fc0a2d9e7545368fff56
title: Additional Usage Examples
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-html-expressions-examples.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-expressions-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea97b0360a073fa3fb262ada77c940eafea560d38a12c85c7b78418ec0f254d3
products:
  - Salesforce Platform
---
# Additional Usage Examples

Here are a wide range of examples you might find useful for your component development.

## Dynamic Class Names

Attach styles dynamically to user interface elements based on varying conditions.

```html
<template>
  <div class="{isActive && !isDisabled ? 'active' : 'inactive'}">
    <span class="{`status-${getStatus().toLowerCase()}`}">{getStatus()}</span>
  </div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class DynamicClassComponent extends LightningElement {
  isActive = true;
  isDisabled = false;
  status = "SUCCESS";

  getStatus() {
    return this.status;
  }
}
```

## Conditional Rendering

Show or don't show user interface elements, depending on whether they're relevant or not.

```html
<template>
  <div>
    {getUser() ? `Welcome, ${getUser().name}!` : 'Please log in'}
  </div>
  <div>
    {isLoggedIn && user ? `Hello, ${user.name.toUpperCase()}!` : 'Guest'}
  </div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class ConditionalRenderingComponent extends LightningElement {
  isLoggedIn = true;
  user = { name: "John Doe" };

  getUser() {
    return this.isLoggedIn ? this.user : null;
  }
}
```

## Data Formatting

Store values in canonical data types (for example, timestamps) in your records for ease of programming, while still showing them in easy to understand formats.

```html
<template>
  <div>
    <p>Price: {formatCurrency(getPrice())}</p>
    <p>Last updated: {formatDate(lastUpdated ?? Date.now())}</p>
    <p>Items: {getItems().length > 0 ? `Found ${getItems().length} items` : 'None'}</p>
  </div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class DataFormattingComponent extends LightningElement {
  basePrice = 99.99;
  lastUpdated = Date.now();
  allItems = ["item1", "item2", "item3"];

  getPrice() {
    return this.basePrice * 1.1; // Add 10% tax
  }

  getItems() {
    return this.allItems.filter((item) => item);
  }

  formatCurrency(price) {
    return `$${price.toFixed(2)}`;
  }

  formatDate(timestamp) {
    return new Date(timestamp).toLocaleDateString();
  }
}
```

## Complex Calculations

```html
<template>
  <div>
    <p>Total: {calculateTotal()}</p>
    <p>Discount: {getDiscount() > 0 ? `-${formatCurrency(getDiscount())}` : 'None'}</p>
    <p>Final: {calculateTotal() - getDiscount()}</p>
  </div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class ComplexCalculationsComponent extends LightningElement {
  subtotal = 100;
  tax = 8.5;
  shipping = 5.99;
  discount = 10;

  calculateTotal() {
    return this.subtotal + this.tax + this.shipping;
  }

  getDiscount() {
    return this.discount;
  }

  formatCurrency(amount) {
    return `$${amount.toFixed(2)}`;
  }
}
```

## Numeric Operations

```html
<template>
  <div>
    <p>Binary: {0b1010}</p>
    <p>Hex: {0xFF}</p>
    <p>Octal: {0o777}</p>
    <p>Power: {2 ** 8}</p>
    <p>Bitwise: {flags & 0xFF}</p>
  </div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class NumericOperationsComponent extends LightningElement {
  flags = 0b11111111;
}
```

## String Manipulation

```html
<template>
  <div>
    <p>Full name: {[getFirstName(), getLastName()].join(' ')}</p>
    <p>Uppercase: {getName().toUpperCase()}</p>
    <p>Template: {`Hello ${getName()}, you have ${getCount()} items`}</p>
  </div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class StringManipulationComponent extends LightningElement {
  firstName = "John";
  lastName = "Doe";
  name = "world";
  count = 5;

  getFirstName() {
    return this.firstName;
  }

  getLastName() {
    return this.lastName;
  }

  getName() {
    return this.name;
  }

  getCount() {
    return this.count;
  }
}
```

## List Processing

```html
<template>
  <div>
    <p>Total items: {getAllItems().length}</p>
    <p>Active items: {getAllItems().filter(item => item.active).length}</p>
    <p>
      Average price: {getAllItems().reduce((sum, item) => sum + item.price, 0) /
      getAllItems().length}
    </p>
  </div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class ListProcessingComponent extends LightningElement {
  allItems = [
    { active: true, price: 10 },
    { active: false, price: 20 },
    { active: true, price: 30 },
    { active: true, price: 15 },
  ];

  getAllItems() {
    return this.allItems;
  }
}
```

## Object and Array Operations

```html
<template>
  <div>
    <p>Object: {({ name: 'John', age: 30 }).name}</p>
    <p>Array: {getNumbers().join(', ')}</p>
    <p>Computed: {getUser()['firstName']}</p>
    <p>Nested: {getData()?.items?.[0]?.name ?? 'No items'}</p>
  </div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class ObjectArrayOperationsComponent extends LightningElement {
  user = { firstName: "John" };
  data = {
    items: [{ name: "Item 1" }, { name: "Item 2" }],
  };

  getNumbers() {
    return [1, 2, 3, 4, 5];
  }

  getUser() {
    return this.user;
  }

  getData() {
    return this.data;
  }
}
```

## Event Handlers

```html
<template>
  <div>
    <button onclick="{() => handleClick(getCount())}">Click me</button>
    <button onclick="{() => incrementCount()}">Increment</button>
    <button onclick="{() => updateField(getFieldValue())}">Update</button>
  </div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class EventHandlersComponent extends LightningElement {
  count = 0;
  fieldValue = "value";

  getCount() {
    return this.count;
  }

  getFieldValue() {
    return this.fieldValue;
  }

  handleClick(count) {
    alert("Button clicked with count:" + count);
  }

  incrementCount() {
    this.count++;
  }

  updateField(value) {
    alert("Field updated with:" + value);
  }
}
```

## Type Checking

```html
<template>
  <div>
    <p>Type: {typeof getValue()}</p>
    <p>Is null: {getValue() === null}</p>
    <p>Is undefined: {typeof getValue() === 'undefined'}</p>
  </div>
</template>
```

```javascript
import { LightningElement } from "lwc";

export default class TypeCheckingComponent extends LightningElement {
  value = "test";

  getValue() {
    return this.value;
  }
}
```
