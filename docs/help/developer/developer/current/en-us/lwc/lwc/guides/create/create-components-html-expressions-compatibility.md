---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9943e0e382abb38d63176c9958be2e46baf9d1a49fdc21397dc0a2d99316c517
title: HTML Syntax Compatibility
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-html-expressions-compatibility.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-expressions-compatibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32ef3c4030dfa3713f3ca879e7d41472560f259063c0020ee35f3b208a2e220c
products:
  - Salesforce Platform
---
# HTML Syntax Compatibility

**important:** Expressions must be compatible with HTML syntax because they are parsed as HTML. Certain characters have special meaning in HTML and can’t be used directly in expressions.

## HTML Compliance Requirements

Expressions must be HTML compliant because they are parsed as HTML. The `<` character in a text node expression would be interpreted as the opening of an HTML tag, causing a parsing error. However, `<` is allowed in attribute expressions when properly quoted. This applies to all characters that carry a special meaning in HTML. Caution against being too clever, and thorough testing, is recommended.

```html
<!-- ❌ Invalid - < character causes HTML parsing issues in text nodes -->
<div>{foo < bar}</div>
<div>{age < 18 ? 'Minor' : 'Adult'}</div>

<!-- ✅ Valid - use HTML-compliant equivalents in text nodes -->
<div>{bar > foo}</div>
<div>{age >= 18 ? 'Adult' : 'Minor'}</div>

<!-- ✅ Valid - < character works in quoted attributes -->
<div class="{bar > foo ? 'high' : 'low'}"></div>
<input min="{minValue}" max="{maxValue}" />
```

```javascript
import { LightningElement } from "lwc";

export default class HtmlComplianceComponent extends LightningElement {
  foo = 5;
  bar = 10;
  age = 20;
  minValue = 0;
  maxValue = 100;
}
```

### Guidelines

- **Text nodes**: Use `{bar > foo}` instead of `{foo < bar}`
- **Text nodes**: Use `{bar >= foo}` instead of `{foo <= bar}`
- **Attributes**: `<` character works when expressions are quoted in attributes, but doesn’t work in text nodes
- **Both**: Avoid expressions that contain `<` followed by text that could be interpreted as HTML tags

## Attribute Quoting Requirements

Complex template expressions in attributes must be quoted. This requirement is backward compatible with existing LWC templates — simple property bindings don’t require quotes.

```html
<!-- ✅ Valid - complex expressions must be quoted -->
<div class="{isActive ? 'active' : 'inactive'}"></div>
<input value="{user?.name ?? 'Enter name'}">
<button onclick="{() => handleClick()}">Click me</button>
<div data-value="{bar > foo ? 'high' : 'low'}"></div>

<!-- ✅ Valid - simple property bindings don't need quotes -->
<div class={simpleClass}></div>
<input value={simpleValue}>
<button onclick={simpleHandler}>Click me</button>

<!-- ❌ Invalid - complex expressions without quotes -->
<div class={isActive ? 'active' : 'inactive'}></div>
<button onclick={() => handleClick()}>Click me</button>
<div data-value={bar > foo ? 'high' : 'low'}></div>
```

### Guidelines

- **Complex expressions**: Must be quoted (any expression with operators, function calls, etc.)
- **Simple property bindings**: Don't need quotes (just property names like `{value}`)
- **Backward compatibility**: Existing simple bindings continue to work without quotes

## HTML Entities

HTML entities are **not** decoded in expressions:

```html
<!-- ❌ HTML entities not decoded -->
<div>{'Price &lt; $100'}</div>

<!-- ❌ Use proper characters (but be mindful of HTML compliance as the below example would not work) -->
<div>{'Price < $100'}</div>

<!-- ✅ Better - use HTML-compliant expressions -->
<div>{'Price under $100'}</div>
<div>{price >= 100 ? 'Over $100' : 'Under $100'}</div>
```

```javascript
import { LightningElement } from "lwc";

export default class HtmlEntitiesComponent extends LightningElement {
  price = 99;
}
```

## HTML Parsing Edge Cases

Certain expressions can cause HTML parsing issues when they contain characters that have special meaning in HTML:

```html
<!-- ❌ Invalid - A double quoted string that contains HTML-like content would produce invalid results -->
<div>{() => foo("}<c-status></c-status>")}</div>
<div attr="{() => call("><c-status></c-status>")}"></div>

<!-- ✅ Valid - avoid expressions that could be interpreted as HTML, for example by using single quotes in attribute expressions -->
<div>{() => foo('status')}</div>
<div attr="{() => call('status')}"></div>
```

```javascript
import { LightningElement } from "lwc";

export default class HtmlParsingComponent extends LightningElement {
  foo(value) {
    return `Processed: ${value}`;
  }

  call(value) {
    return `Called with: ${value}`;
  }
}
```

### Guidelines

Avoid expressions that:

- Contain `<` followed by text that could be interpreted as an HTML tag
- Contain `</` followed by text that could be interpreted as a closing HTML tag
- Mix HTML-like syntax within string literals
