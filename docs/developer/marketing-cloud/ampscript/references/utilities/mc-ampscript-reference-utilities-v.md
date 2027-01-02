---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17541080c27e9c58eaa94b2468802c8e17de017018eba3c1fdd748de964a549e
title: v()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/utilities/mc-ampscript-reference-utilities-v.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-utilities/mc-ampscript-reference-utilities-v.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3178cf621dc18bd6d48c5f7eb2ee51dd91183883b8bd92c31321e19c254f8e3a
products:
  - Marketing Cloud Engagement
---
# v()

Outputs the value of a variable.

## Availability

<table>
  <tr>
    <td>Marketing Cloud Engagement</td>
    <td>✅ Yes</td>
  </tr>
  <tr>
    <td>Marketing Cloud Next</td>
    <td>✅ Yes</td>
  </tr>
</table>

This function became available in Marketing Cloud Next in Summer ’26.

## Syntax

```
v(variableName)
```

The `v()` function has one parameter:

- `variableName` (string): Required. The variable to output the value of.

## Usage

This example declares and sets a variable, and then outputs the value of that variable.

```
%%[
  Var @hello
  Set @hello = "Hello, world!"
]%%

<p>%%=v(@hello)=%%</p>
```

The example returns this text.

```
Hello, world!
```
