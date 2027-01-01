---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d175e968b02b098741edda17f3bfff1f4be15d66801d506a24d522b0fac0d6a
title: include
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/intro_include.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_include.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a298a423d1da8eb5630823fde6652ca569ca55de82b4b7701f7ea995ba1e1352
products:
  - Salesforce Platform
---
# `include`

To limit the response body to specific properties, use the `include` query string parameter.

The value for the `include` query string parameter is a list of properties separated by bars (`|`). You must URL encode the bars as `%7C`. Include a forward slash before every property name.

The following request includes only the `aboutMe` property and the `address` property in a response body:

```
/chatter/users/me?include=/aboutMe%7C/address
```

The following rules describe how to use the `include` query parameter.

---

## Forward Slashes

Include a forward slash (/) before property names or the request returns an error.

Original output:

```json
{
  "bar": "bar value",
  "baz": "baz value"
}
```

Include value: `include=bar`

Filtered output: 400 error with error code `INVALID_FILTER_VALUE`.

---

## Filter properties by name.

Original output:

```json
{
  "bar": "bar value",
  "baz": "baz value"
}
```

Include value: `include=/bar`

Filtered output:

```json
{
  "bar": "bar value"
}
```

---

## Ignore Top-Level Properties

Top-level properties are ignored. Note there is no error when you try this.

Original output:

```xml
<foo>
  <bar>bar value</bar>
  <baz>baz value</baz>
</foo>
```

Include value: `include=/foo`

Filtered output:

```xml
<foo>
  <bar>bar value</bar>
  <baz>baz value</baz>
</foo>
```

---

## Multiple Properties

Use a bar (|) delimiter to filter multiple properties. URL encode the delimiter as %7C.

Original output:

```json
{
  "foo": "foo value",
  "bar": "bar value",
  "baz": "baz value"
}
```

Include value: `include=/foo%7C/bar`

Filtered output:

```json
{
  "foo": "foo value",
  "bar": "bar value"
}
```

---

## Filtering a response body filters everything below it.

Original output:

```xml
<foo>
  <bar>bar value</bar>
  <baz>baz value</baz>
  <someObject>
    <sub>sub 1</sub>
  </someObject>
</foo>
```

Include value: `include=/someObject`

Filtered output:

```xml
<foo>
  <someObject>
    <sub>sub 1</sub>
  </someObject>
</foo>
```

---

## Nested Properties

To filter a property nested in a response body, include the parent response body name as a filter segment.

Original output:

```xml
<foo>
  <bar>bar value</bar>
  <baz>baz value</baz>
  <someObject>
    <sub>sub value</sub>
  </someObject>
</foo>
```

Include value: `include=/someObject/sub`

Filtered output:

```xml
<foo>
  <someObject>
    <sub>sub value</sub>
  </someObject>
</foo>
```

---

## XML List Items

Identify an item in a list by its property name. This example uses XML.

Original output:

```xml
<foo>
  <bar>bar value</bar>
  <baz>baz value</baz>
  <someList>
    <item>
      <id>1</id>
    </item>
    <item>
      <id>2</id>
    </item>
    <item>
      <id>3</id>
    </item>
  </someList>
</foo>
```

Include value: `include=/someList/item/id`

Filtered output:

```xml
<foo>
  <someList>
    <item>
      <id>1</id>
    </item>
    <item>
      <id>2</id>
    </item>
    <item>
      <id>3</id>
    </item>
  </someList>
</foo>
```

---

## JSON List Items

Identify an item in a list by its property name. This example uses JSON.

Original output:

```json
{
  "bar": "bar value",
  "baz": "baz value",
  "someList": [
    {
      "id": "1"
    },
    {
      "id": "2"
    },
    {
      "id": "3"
    }
  ]
}
```

Include value: `include=/someList/item/id`

Filtered output:

```json
{
  "someList": [
    {
      "id": "1"
    },
    {
      "id": "2"
    },
    {
      "id": "3"
    }
  ]
}
```
