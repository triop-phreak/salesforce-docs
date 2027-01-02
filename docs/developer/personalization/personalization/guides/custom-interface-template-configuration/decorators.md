---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9ba3d341395a63dc35b69525ee9b2ad5c31dff7871abaa20fee2f4b2221debb
title: Decorators
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/custom-interface-template-configuration/decorators.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/decorators.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f315f72527190af665c7612d21b5fd535ea974b9561d318bd96d0f17bb1f551e
products:
  - Salesforce Personalization
---
# Decorators

## Title

The label for the input, to be used instead of the default title case conversion of the property name.

```typescript
@title("A Custom Title")
simpleProperty : string;
```

![Title](https://developer.salesforce.com/media/interface-template-configuration/Title.png)

---

## Subtitle

A subtitle for the input.

```typescript
@subtitle("Some information about what to put here")
simpleProperty : string;
```

![Subtitle](https://developer.salesforce.com/media/interface-template-configuration/Subtitle.png)

---

## Units

For information on the `@units` decorator, see [Number Property](https://developer.salesforce.com/docs/marketing/personalization/guide/properties/number.md).

---

## Header

Adds a header before the decorated property, indicating all properties below this decorator (until the next header) are intended to be a section on configurables.

```typescript
simpleProperty : string;

@header('Section Header')

simpleProperty2: string;

simpleProperty3: string;
```

![Header](https://developer.salesforce.com/media/interface-template-configuration/Header.png)

In the preceding example, `simpleProperty2` and `simpleProperty3` fall under the header "Section Header".

---

## Header Subtitle

Additional text to describe a section, can be used to provide the end user with instructions.

```typescript
simpleProperty : string;

@header('Section Header')
@headerSubtitle('A brief explanation of this section.')

simpleProperty2: string;

simpleProperty3: string;
```

![HeaderSubtitle](https://developer.salesforce.com/media/interface-template-configuration/HeaderSubtitle.png)

## Markdown

Basic Markdown rendered before the decorated property. Syntaxes are limited to the following examples.

```typescript
@markdown(`
# H1
## H2
### H3
#### H4
##### H5
###### H6

**bold text**
*italicized text*

Ordered Lists

1. Ordered List Item 1
2. Ordered List Item 2
3. Ordered List Item 3


Unordered Lists

- Unordered List Item 1
- Unordered List Item 2


Horizontal Rule

---

[Link](https://www.salesforce.com/)
`)
simpleProperty : string;
```

![Markdown](https://developer.salesforce.com/media/interface-template-configuration/Markdown.png)

---

## Optional

The `@optional` decorator enables you to flag properties as either optional or required.

```typescript
@optional(true)
simpleProperty : string;
```

**note:** Personalization doesn’t prevent you from saving a campaign with empty or incomplete template properties that are flagged as required. For example, even if a `simpleText: string` property is tagged as required by using the `@optional(false)` decorator, a campaign developer can still save a campaign with the `simpleText` property field left empty or incomplete.

---

## Hidden

Hides the input from the user.

```typescript
@hidden(true)
simpleProperty : string;
```

This decorator can also accept a function in order to hide configurables conditionally. The arguments for the decorator are `this`, and a function whose first argument is `self`, the instance of this class.

The function MUST return a boolean `true` or `false`. Returning a non-boolean `truthy` or `falsy` value (for example, 0, 1, 'some string') throws an error.

```typescript
simpleBoolean : boolean;

@hidden(this, (self) => self.simpleBoolean)
conditionalField: string;
```

---

## Shown If

The inverse of the `@hidden` decorator, displays the field if true, hides the field if false.

```typescript
@shownIf(true)
simpleProperty : string;
```

```typescript
simpleBoolean : boolean;

@shownIf(this, (self) => self.simpleBoolean)
conditionalField: string;
```

---

## Rich Text

For information on the `@richText` decorator, see [String Property](https://developer.salesforce.com/docs/marketing/personalization/guide/properties/string.md).

---

## Options

For information on the `@options` decorator, see [Select Property](https://developer.salesforce.com/docs/marketing/personalization/guide/properties/select.md).

---

## Button Group

Renders a static list of options as a button group.

```typescript
@buttonGroup(true)
simpleOption : "option1" | "option2" | "option3";
```

---

## Range

For information on the `@range` decorator, see [DateTime Property](https://developer.salesforce.com/docs/marketing/personalization/guide/properties/datetime.md).

---

## Tabular

Displays the fields of a complex object horizontally.

```typescript
@tabular()
complexObject : SomeComplexType;
```

Arrays of complex objects are rendered like a table. Include `headersPerRow: true` to show field titles on each row. Optionally render a line to visually divide each row by including `dividerLine: true`.

```typescript
@tabular({dividerLine: true, headersPerRow:false})
complexObjectList : SomeComplexType[];
```
