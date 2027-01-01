---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5e196a42bed9d40bede18ae997ac7865bba05fd77798895427136a4eadf949e
title: exclude
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/intro_exclude.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_exclude.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d721251c931bd7769eb497c4d3f56435387a5eaeb99dbddbed2dcb03180b3aa1
products:
  - Salesforce Platform
---
# `exclude`

To exclude specific properties from a response body, use the `exclude` request parameter. The `exclude` parameter is available in API version 27.0 and later.

The value for the `exclude` query is a list of properties separated by bars (`|`). You must URL encode the bars as `%7C`. You must include a forward slash before each property name.

The following request excludes both the `aboutMe` and `address` properties from a response body:

```
/chatter/users/me?exclude=/aboutMe%7C/address
```

The following rules describe how to use the `exclude` query parameter.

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

Exclude value: `exclude=bar`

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

Exclude value: `exclude=/bar`

Filtered output:

```json
{
  "baz": "baz value"
}
```

---

## Top-Level Properties

Top-level properties cannot be filtered. Note that this query string doesn’t return an error.

Original output:

```xml
<foo>
  <bar>bar value</bar>
  <baz>baz value</baz>
</foo>
```

Exclude value: `exclude=/foo`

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

Exclude value: `exclude=/foo%7C/bar`

Filtered output:

```json
{
  "baz": "baz value"
}
```

---

## Filtering a response body filters everything in the response body.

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

Exclude value: `exclude=/someObject`

Filtered output:

```xml
<foo>
  <bar>bar value</bar>
  <baz>baz value</baz>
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

Exclude value: `exclude=/someObject/sub`

Filtered output:

```xml
<foo>
  <bar>bar value</bar>
  <baz>baz value</baz>
  <someObject>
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

Exclude value: `exclude=/someList/item/id`

Filtered output:

```xml
<foo>
  <bar>bar value</bar>
  <baz>baz value</baz>
  <someList>
    <item/>
    <item/>
    <item/>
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

Exclude value: `exclude=/someList/item/id`

Filtered output:

```json
{
  "bar": "bar value",
  "baz": "baz value",
  "someList": [{}, {}, {}]
}
```
