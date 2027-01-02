---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 912341e767ef1e4f755a7c7414f2101a1ffdd948f3a681c9dc0066d4d2d6ece0
title: Trim()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/string/mc-ampscript-reference-string-trim.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-string/mc-ampscript-reference-string-trim.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fb4b77201fcd22d18ebd0fca2128d6b5a3eade44f26092d7bd3c5122b15d9ec
products:
  - Marketing Cloud Engagement
---
# Trim()

Removes white space from the beginning and end of a string.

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
Trim(sourceString)
```

The `Trim(sourceString)` function has one parameter:

- `sourceString` (string): Required. The string to remove whitespace from.

## Usage

To use the function, pass it a string to trim.

```
%%[
  Var @address, @addressClean
  Set @address = "       דרך השלום 5, תל אביב-יפו, ישראל      "
  Set @addressClean = Trim(@address)
]%%
```

The function returns the provided string with whitespace removed from the beginning and end: `דרך השלום 5, תל אביב-יפו, ישראל`
