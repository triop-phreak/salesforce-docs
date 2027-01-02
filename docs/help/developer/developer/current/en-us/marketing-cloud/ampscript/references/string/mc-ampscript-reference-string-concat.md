---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fad6d1a7716969e5484100c09d957ad4fb57f5fce8197705a47a565232b14497
title: Concat
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/string/mc-ampscript-reference-string-concat.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-string/mc-ampscript-reference-string-concat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 557f36bb0bcce223bc283419eec1f32655fba212f3696e1e1a1ada473fa6ab7f
products:
  - Marketing Cloud Engagement
---
# Concat

Concatenates strings of text. You can include as many values as necessary.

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
Concat(string1,
       string2,
       [string3], ...)
```

The `Concat()` function has two parameters:

- `string1` (string): Required. A string of text.
- `string2` (string): Required. A string of text to add to the end of `string1`.

You can concatenate as many values as you want adding additional values to the end of the list of parameters.

## Usage

To use this function, pass it at least two strings. The strings are appended to each other in order. This function concatenates a first, middle, and last name to form a full name. To include spaces between strings, you must explicitly include space characters in the function.

```
%%[
  Var @firstName, @middleName, @lastName, @fullName
  Set @firstName = "Kjell"
  Set @middleName = "Jakob"
  Set @lastName = "Larssen"
  Set @fullName = Concat(@firstName, " ", @middleName, " ", @lastName)
]%%
<p>Full name: %%=v(@fullName)=%%</p>
```

The function outputs the full name.

```
Full name: Kjell Jakob Larssen
```
