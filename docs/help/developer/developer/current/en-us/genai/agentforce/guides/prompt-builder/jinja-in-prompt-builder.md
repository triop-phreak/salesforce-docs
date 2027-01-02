---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c976a49ce1fd04e90a4c49d7fdf5bac6305d924f28f9c7a3feacf2de9df7a93
title: Jinja in Prompt Builder Guide
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/prompt-builder/jinja-in-prompt-builder.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/jinja-in-prompt-builder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6aae5f16b04a3c53a60931995d6d380b74875928285b89d9b1ef9c444c5ac5c0
products:
  - Agentforce
---
# Jinja in Prompt Builder Guide

This guide covers all supported features for writing prompt templates in Prompt Builder.

Prompt templates in Prompt Builder are built on Jinja. At runtime, Prompt Builder populates the template from grounded data and evaluates expressions to include or exclude text in the completed prompt sent to the large language model. Prompt Builder uses the Block Editor. This topic describes Jinja syntax, the Jinja features Prompt Builder supports, and how Prompt Builder evaluates the language.

See Prompt Builder help pages for more information:

- [Use Conditional Logic in Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_use_conditional_logic.htm)
- [Add Conditional Logic to a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_add_conditional_logic.htm)
- [Conditional Logic Example Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_conditional_logic_example_templates.htm)

## Basic Syntax

### Variable Substitution

Use double curly braces to insert values:

```text
Hello {{ name }}!
Welcome to {{ company }}.
```

### Accessing Nested Data

Use dot notation to access nested properties:

```text
{{ User.Name }}
{{ Account.Address.City }}
{{ Order.Items[0].Name }}
```

### Comments

Comments are not rendered in the output:

```text
{# This is a comment #}
{{ name }} {# inline comment #}
```

## Operators

### Arithmetic Operators

| Operator | Description    | Example        |
| :------- | :------------- | :------------- |
| `+`      | Addition       | `{{ a + b }}`  |
| `-`      | Subtraction    | `{{ a - b }}`  |
| `*`      | Multiplication | `{{ a * b }}`  |
| `/`      | Division       | `{{ a / b }}`  |
| `//`     | Floor division | `{{ a // b }}` |
| `%`      | Modulo         | `{{ a % b }}`  |
| `**`     | Power          | `{{ a ** 2 }}` |

### Logical Operators

| Operator | Description | Example            |
| :------- | :---------- | :----------------- |
| `and`    | Logical AND | `{% if a and b %}` |
| `or`     | Logical OR  | `{% if a or b %}`  |
| `not`    | Logical NOT | `{% if not a %}`   |

### Comparison Operators

| Operator | Description        | Example                      |
| :------- | :----------------- | :--------------------------- |
| `==`     | Equal              | `{% if a == b %}`            |
| `!=`     | Not equal          | `{% if a != b %}`            |
| `>`      | Greater than       | `{% if a > b %}`             |
| `<`      | Less than          | `{% if a < b %}`             |
| `>=`     | Greater or equal   | `{% if a >= b %}`            |
| `<=`     | Less or equal      | `{% if a <= b %}`            |
| `in`     | Membership test    | `{% if item in items %}`     |
| `not in` | Negated membership | `{% if item not in items %}` |

### Unary Operators

| Operator | Description | Example        |
| :------- | :---------- | :------------- |
| `-`      | Negative    | `{{ -value }}` |
| `+`      | Positive    | `{{ +value }}` |

## Control Structures

### Conditionals

```text
{% if condition %}
    Content when true
{% elif other_condition %}
    Alternative content
{% else %}
    Default content
{% endif %}
```

**Example:**

```text
{% if User.Role == "admin" %}
    You have full access.
{% elif User.Role == "editor" %}
    You can edit content.
{% else %}
    You have read-only access.
{% endif %}
```

### Loops

```text
{% for item in items %}
    {{ item }}
{% endfor %}
```

**With index:**

```text
{% for item in items %}
    {{ loop.index }}. {{ item.name }}
{% endfor %}
```

**Loop variables:**

| Variable      | Description                   |
| :------------ | :---------------------------- |
| `loop.index`  | Current iteration (1-indexed) |
| `loop.index0` | Current iteration (0-indexed) |
| `loop.first`  | True if first iteration       |
| `loop.last`   | True if last iteration        |
| `loop.length` | Total number of items         |

**Empty loop handling:**

```text
{% for item in items %}
    {{ item }}
{% else %}
    No items found.
{% endfor %}
```

**Range loops:**

```text
{% for i in range(5) %}
    Item {{ i }}
{% endfor %}
```

**Note:** Range is limited to 1000 items maximum.

**Loop controls:**

You can use `break` and `continue` to control loop execution:

```text
{% for item in items %}
    {% if item.skip %}
        {% continue %}
    {% endif %}
    {% if item.stop %}
        {% break %}
    {% endif %}
    {{ item.name }}
{% endfor %}
```

## Available Functions

### Type Conversion

| Function       | Description        | Example               |
| :------------- | :----------------- | :-------------------- |
| `str(value)`   | Convert to string  | `{{ str(123) }}`      |
| `int(value)`   | Convert to integer | `{{ int("42") }}`     |
| `float(value)` | Convert to float   | `{{ float("3.14") }}` |
| `bool(value)`  | Convert to boolean | `{{ bool(1) }}`       |

### Collection Functions

| Function          | Description       | Example                       |
| :---------------- | :---------------- | :---------------------------- |
| `list(value)`     | Convert to list   | `{{ list(items) }}`           |
| `dict()`          | Create dictionary | `{{ dict(a=1, b=2) }}`        |
| `tuple(value)`    | Convert to tuple  | `{{ tuple(items) }}`          |
| `set(value)`      | Convert to set    | `{{ set(items) }}`            |
| `sorted(items)`   | Sort items        | `{{ sorted(names) }}`         |
| `reversed(items)` | Reverse items     | `{{ reversed(items) }}`       |
| `zip(a, b)`       | Zip iterables     | `{% for x, y in zip(a, b) %}` |

### Utility Functions

| Function       | Description    | Example                    |
| :------------- | :------------- | :------------------------- |
| `len(value)`   | Get length     | `{{ len(items) }}`         |
| `max(items)`   | Maximum value  | `{{ max(scores) }}`        |
| `min(items)`   | Minimum value  | `{{ min(scores) }}`        |
| `sum(items)`   | Sum of items   | `{{ sum(prices) }}`        |
| `abs(value)`   | Absolute value | `{{ abs(-5) }}`            |
| `round(value)` | Round number   | `{{ round(3.7) }}`         |
| `range(n)`     | Generate range | `{% for i in range(10) %}` |

## Filters

Filters modify values using the pipe (`|`) syntax:

```text
{{ value|filter }}
{{ value|filter(arg) }}
```

### Available Filters

| Filter                            | Description                              | Example                            |
| :-------------------------------- | :--------------------------------------- | :--------------------------------- |
| `default(value)`                  | Provide default if undefined/none        | `{{ name|default("Guest") }}`      |
| `trim`                            | Remove leading/trailing whitespace       | `{{ text|trim }}`                  |
| `upper`                           | Convert to uppercase                     | `{{ name|upper }}`                 |
| `lower`                           | Convert to lowercase                     | `{{ name|lower }}`                 |
| `length`                          | Get length of string/list                | `{{ items|length }}`               |
| `first`                           | Get first item                           | `{{ items|first }}`                |
| `last`                            | Get last item                            | `{{ items|last }}`                 |
| `join(separator)`                 | Join list into string                    | `{{ items|join(", ") }}`           |
| `selectattr(attr[, test, value])` | Filter a list of objects by an attribute | `{{ users|selectattr("active") }}` |

**Examples:**

```text
{{ User.Name|default("Anonymous") }}
{{ description|trim|upper }}
{{ tags|join(", ") }}
{{ items|first }}
```

**`selectattr` — pick items from a list by attribute value:**

Without a test, `selectattr` keeps items whose attribute is truthy:

```text
{% for u in users|selectattr("active") %}{{ u.name }}{% endfor %}
```

With a test (e.g. `eq`), `selectattr` keeps items where the attribute matches the given value. Combine with `|first` to pull a single item by id:

```text
{{ (products|selectattr("id", "eq", target_id)|first).name }}
```

**Context:**

```json
{
  "products": [
    { "id": 1, "name": "laptop" },
    { "id": 2, "name": "mouse" },
    { "id": 3, "name": "keyboard" }
  ],
  "target_id": 2
}
```

**Output:**

```text
mouse
```

## Tests

Tests check conditions using the `is` keyword:

```text
{% if value is test %}
{% if value is not test %}
```

### Available Tests

| Test        | Description                                                       | Example                             |
| :---------- | :---------------------------------------------------------------- | :---------------------------------- |
| `none`      | Value is None                                                     | `{% if value is none %}`            |
| `defined`   | Variable exists                                                   | `{% if name is defined %}`          |
| `undefined` | Variable doesn't exist                                            | `{% if name is undefined %}`        |
| `true`      | Value is true                                                     | `{% if flag is true %}`             |
| `false`     | Value is false                                                    | `{% if flag is false %}`            |
| `string`    | Value is a string                                                 | `{% if value is string %}`          |
| `number`    | Value is a number                                                 | `{% if value is number %}`          |
| `integer`   | Value is an integer                                               | `{% if value is integer %}`         |
| `float`     | Value is a float                                                  | `{% if value is float %}`           |
| `sequence`  | Value is a sequence                                               | `{% if items is sequence %}`        |
| `mapping`   | Value is a dict                                                   | `{% if data is mapping %}`          |
| `iterable`  | Value is iterable                                                 | `{% if items is iterable %}`        |
| `even`      | Number is even                                                    | `{% if num is even %}`              |
| `odd`       | Number is odd                                                     | `{% if num is odd %}`               |
| `eq(value)` | Value equals the given value (also usable as a `selectattr` test) | `{% if status is eq("active") %}`   |
| `ne(value)` | Value is not equal to the given value                             | `{% if status is ne("inactive") %}` |
| `gt(value)` | Value is greater than the given value                             | `{% if price is gt(100) %}`         |
| `ge(value)` | Value is greater than or equal to the given value                 | `{% if price is ge(100) %}`         |
| `lt(value)` | Value is less than the given value                                | `{% if price is lt(100) %}`         |
| `le(value)` | Value is less than or equal to the given value                    | `{% if price is le(100) %}`         |

## Handling None Values

When a value is `None`, it renders as a placeholder:

```text
{{ User.Name }}
```

If `User.Name` is `None`, output:

```text
[Provide:{NAME}]
```

### Checking for None

```text
{% if value is none %}
    Value is not provided
{% else %}
    Value: {{ value }}
{% endif %}
```

### Conditional Display

```text
{% if User.Email is not none %}
    Contact: {{ User.Email }}
{% endif %}
```

## Whitespace Control

By default, the newline after block tags (`{% if %}`, `{% for %}`, `{% endif %}`, etc.) is automatically removed. This keeps your output clean without extra blank lines.

For additional whitespace control, use `-` inside tags:

```text
{%- if condition -%}    {# strips whitespace on both sides #}
    content
{%- endif -%}
```

| Syntax | Effect                  |
| :----- | :---------------------- |
| `{%-`  | Strip whitespace before |
| `-%}`  | Strip whitespace after  |
| `{{-`  | Strip whitespace before |
| `-}}`  | Strip whitespace after  |

## Ternary Expressions

```text
{{ "Yes" if condition else "No" }}
{{ value if value else "default" }}
```

## Variable Assignment

### Set Statement

Use `{% set %}` to create or modify variables:

```text
{% set greeting = "Hello" %}
{% set full_name = User.FirstName ~ " " ~ User.LastName %}
{{ greeting }}, {{ full_name }}!
```

**Block assignment** for multi-line content:

```text
{% set message %}
    Welcome to {{ company }}.
    Your account is {{ status }}.
{% endset %}
{{ message }}
```

### With Statement

Create scoped variables that only exist within the block:

```text
{% with total = items|length %}
    There are {{ total }} items.
{% endwith %}
```

**Multiple variables:**

```text
{% with first = items|first, last = items|last %}
    First: {{ first }}, Last: {{ last }}
{% endwith %}
```

## Inline Data Structures

### Lists

Create lists directly in templates:

```text
{% set colors = ["red", "green", "blue"] %}
{% for color in colors %}
    {{ color }}
{% endfor %}
```

### Dictionaries

Create dictionaries inline:

```text
{% set person = {"name": "Alice", "age": 30} %}
{{ person.name }} is {{ person.age }} years old.
```

### Tuples

Create tuples for immutable sequences:

```text
{% set point = (10, 20) %}
X: {{ point[0] }}, Y: {{ point[1] }}
```

## String Concatenation

Use the `~` operator to concatenate strings:

```text
{{ "Hello, " ~ name ~ "!" }}
{% set full_name = first ~ " " ~ last %}
```

## Slicing

Access portions of sequences using slice notation:

```text
{{ items[0] }}          {# First item #}
{{ items[-1] }}         {# Last item #}
{{ items[1:3] }}        {# Items 1 and 2 #}
{{ items[:3] }}         {# First 3 items #}
{{ items[2:] }}         {# From item 2 to end #}
{{ name[0:5] }}         {# First 5 characters #}
```

## Expression Statements

Use `{% do %}` to execute expressions without output (useful for method calls):

```text
{% do items.append(new_item) %}
{% do log.debug("Processing complete") %}
```

## Examples

### Basic Variable Substitution

**Template:**

```text
Hello {{ User.Name }}!
Your role is {{ User.Role }}.
```

**Context:**

```json
{ "User": { "Name": "Alice", "Role": "admin" } }
```

**Output:**

```text
Hello Alice!
Your role is admin.
```

### Conditionals

**Template:**

```text
Hello {{ User.Name }}!
{% if User.Role == "admin" %}
You have administrator privileges.
{% endif %}
Welcome to the system.
```

**Context:**

```json
{ "User": { "Name": "Alice", "Role": "admin" } }
```

**Output:**

```text
Hello Alice!
You have administrator privileges.
Welcome to the system.
```

### Loop Example

**Template:**

```text
Your order contains {{ len(items) }} items:
{% for item in items %}
- {{ item.Name }}: ${{ item.Price }}
{% endfor %}
```

**Context:**

```json
{
  "items": [
    { "Name": "Widget", "Price": 10 },
    { "Name": "Gadget", "Price": 25 }
  ]
}
```

**Output:**

```text
Your order contains 2 items:
- Widget: $10
- Gadget: $25
```

### Handling None Values

**Template:**

```text
Name: {{ User.Name }}
Email: {{ User.Email }}
```

**Context:**

```json
{ "User": { "Name": "Alice", "Email": null } }
```

**Output:**

```text
Name: Alice
Email: [Provide:{EMAIL}]
```

### Conditional None Check

**Template:**

```text
{% if Account.Industry is not none %}
Industry: {{ Account.Industry }}
{% endif %}
{% if Account.Website is not none %}
Website: {{ Account.Website }}
{% endif %}
```

**Context:**

```json
{ "Account": { "Industry": "Technology", "Website": null } }
```

**Output:**

```text
Industry: Technology
```
