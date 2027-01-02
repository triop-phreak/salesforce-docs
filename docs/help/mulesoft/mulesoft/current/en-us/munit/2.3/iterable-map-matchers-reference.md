---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5b8d2847e4b305bf0dda21349a70db96e9374ae61669e14be30c1a7a6aa0ee7a
title: Iterable and Map Matchers Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/munit/2.3/iterable-map-matchers-reference.md
canonical_url: https://docs.mulesoft.com/munit/2.3/iterable-map-matchers-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 67de8fe00a8ae3ba405fe1e89beef586ea287c5b4356607ba59175a95143ad5d
description: MuleSoft Documentation Site
products:
  - MUnit
release: "2.3"
latest: false
---
---
product: MUnit
version: 2.3
---

# Iterable and Map Matchers Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## everyItem(Matcher)

Checks that every element in the expression matches the specified matcher.

Example

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::everyItem(MunitTools::notNullValue())]"/>
```

Example

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::everyItem(MunitTools::startsWith('a'))]"/>
```

## hasItem(Object)

Checks that any element in the expression matches the specified matcher.

Example

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::hasItem('example')]"/>
```

Example

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::hasItem(MunitTools::startsWith('a'))]"/>
```

## hasSize(Matcher|Integer)

Checks that the size of the expression matches the specified matcher.

Example

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::hasSize(MunitTools::greaterThan(2))]"/>
```

Example

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::hasSize(5)]"/>
```

## isEmpty()

Checks that the expression is an empty collection.

Example

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::isEmpty()]"/>
```

## hasKey(Matcher|String)

Checks that the expression has a key that matches the specified matcher.

Example

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::hasKey(MunitTools::startsWith('a'))]"/>
```

Example

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::hasKey('mykey')]"/>
```

## hasValue(Object)

Checks that the expression has a value that matches the specified matcher.

Example

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::hasValue('myvalue')]"/>
```

Example

```xml
<munit-tools:assert-that
expression="#[payload]"
is="#[MunitTools::hasValue(MunitTools::startsWith('a'))]"/>
```

## See Also

- [MUnit Matchers](https://docs.mulesoft.com/munit/2.3/munit-matchers)

- [Core Matchers Reference](https://docs.mulesoft.com/munit/2.3/core-matchers-reference)

- [String Matchers Reference](https://docs.mulesoft.com/munit/2.3/string-matchers-reference)

- [Comparable Matchers Reference](https://docs.mulesoft.com/munit/2.3/comparable-matchers-reference)
