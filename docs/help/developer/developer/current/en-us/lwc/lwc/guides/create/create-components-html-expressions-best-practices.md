---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee1666c543f8c1ae68c0b146e465bfa7a467cc0064a4345c78660cdb295a994a
title: Best Practices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-html-expressions-best-practices.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-expressions-best-practices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ebffae5982fe867eed28f912ed6c11f4980dc40537634b568e6ab46f522a636
products:
  - Salesforce Platform
---
# Best Practices

When using complex template expressions in LWC, follow these best practices to ensure maintainable, performant, and reliable code.

## Keep Expressions Simple and Readable

While complex expressions enable powerful inline computations, prioritize readability and maintainability:

```html
<!-- ✅ Good - simple and clear -->
<div>{user?.name ?? 'Guest'}</div>
<div>{items.length > 0 ? `Found ${items.length} items` : 'No items'}</div>

<!-- ❌ Avoid - too complex for inline -->
<div>
  {items.filter(i => i.active).map(i => i.price).reduce((a, b) => a + b, 0) / items.filter(i =>
  i.active).length}
</div>
```

**Best Practice:** If an expression spans multiple lines or requires significant mental parsing, it might be too complicated.

## Use Getters for Complex Logic

When logic becomes complex, extract complex calculations, formatting, or transformations to getters for better testability and reusability.

```html
<!-- ✅ Good - complex logic in getter -->
<div>{totalPrice}</div>
<div>{formattedDate}</div>

<!-- ❌ Avoid - complex logic inline -->
<div>{(subtotal + tax + shipping - discount).toFixed(2)}</div>
<div>
  {new Date(timestamp).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric'
  })}
</div>
```

## Prefer Component Methods for Reusable Logic

For logic that needs to be reused across multiple expressions or components, use component methods.

```html
<!-- ✅ Good - reusable method -->
<div>{formatCurrency(price)}</div>
<div>{formatCurrency(discount)}</div>
<div>{formatCurrency(total)}</div>
```

**tip:** Component methods are easier to test, debug, and reuse than inline expressions. Put your methods and functions in a separate [API module component](https://developer.salesforce.com/docs/platform/lwc/js/js-share-code.md) that you can easily import into any component that uses them.

## Test Thoroughly

Since complex template expressions are experimental, thorough testing is essential. Write comprehensive tests for any component using complex template expressions.

- **Unit Tests**: Test the JavaScript methods and getters used in expressions
- **Integration Tests**: Verify that expressions render correctly in components
- **Edge Cases**: Test with `null`, `undefined`, empty arrays, and boundary values
- **HTML Compliance**: Verify that expressions work correctly in both text nodes and attributes
- **Browser Compatibility**: Test across different browsers and versions

## Avoid Deeply Nested Expressions

Deeply nested expressions are difficult to read and maintain:

```html
<!-- ✅ Good - clear and readable -->
<div>{user?.profile?.name ?? 'Anonymous'}</div>

<!-- ❌ Avoid - too deeply nested -->
<div>{user?.profile?.settings?.theme?.colors?.primary ?? 'default'}</div>
```

**Best Practice:** Flatten nested structures or use intermediate variables or getters when nesting exceeds 2-3 levels.

## Use Meaningful Variable Names in Arrow Functions

When using arrow functions in expressions, use descriptive parameter names that clearly indicate what the variable represents.

```html
<!-- ✅ Good - clear variable names -->
<div>{items.map(item => item.name)}</div>
<div>{users.filter(user => user.isActive)}</div>

<!-- ❌ Avoid - unclear single-letter names -->
<div>{items.map(x => x.name)}</div>
<div>{users.filter(u => u.isActive)}</div>
```

## Quote Expressions in Attributes

Always quote complex expressions when used in attributes:

```html
<!-- ✅ Good - quoted complex expressions -->
<div class="{isActive ? 'active' : 'inactive'}"></div>
<button onclick="{() => handleClick()}">Click</button>

<!-- ❌ Error - unquoted complex expressions -->
<div class={isActive ? 'active' : 'inactive'}></div>
<button onclick={() => handleClick()}>Click</button>
```

**Best Practice**: Quote any expression that contains operators, function calls, or anything beyond simple property access.

## Consider HTML Compliance

Always ensure expressions are HTML compliant, especially when using comparison operators:

```html
<!-- ✅ Good - HTML compliant -->
<div>{age >= 18 ? 'Adult' : 'Minor'}</div>
<div class="{bar > foo ? 'high' : 'low'}"></div>

<!-- ❌ Avoid - not HTML compliant in text nodes -->
<div>{age < 18 ? 'Minor' : 'Adult'}</div>
```

**Best Practice**: Use `>=` and `>` instead of `<` and `<=` in text node expressions, or use quoted attributes for `<` comparisons. See [HTML Syntax Compatibility](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-expressions-compatibility.md) for additional details.

## Monitor Performance

While complex expressions are performant, be mindful of:

- **Repeated Calculations**: If an expression is used multiple times, consider caching the result in a getter
- **Large Arrays**: Operations on large arrays (filter, map, reduce) can impact performance
- **Frequent Re-renders**: Expressions are re-evaluated on every render; complex expressions can have a larger-than-expected impact

**Best Practice**: Profile your components and optimize expressions that are called frequently or operate on large datasets.
