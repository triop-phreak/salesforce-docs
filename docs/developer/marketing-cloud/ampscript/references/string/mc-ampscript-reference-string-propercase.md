---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e13b34853755527d3ca90a890fee1cc3a8b0223eb3ceea821e1d79572216705
title: ProperCase()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/string/mc-ampscript-reference-string-propercase.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-string/mc-ampscript-reference-string-propercase.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 289cdff191c8e9c2a2db66b39e220798f34e27167c27882b8106c51a5117e242
products:
  - Marketing Cloud Engagement
---
# ProperCase()

Returns specified string with the first letter of each word capitalized.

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
ProperCase(sourceString)
```

The `ProperCase()` function has one parameter:

- `sourceString` (string): Required. The string to convert to proper case.

## Usage

To use the function, pass it a string that you want to convert to proper case. The function converts the first letter of each word to uppercase, regardless of the length of the word.

This example converts certain address strings from all-caps to proper case, and then uses the [Concat()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-string/mc-ampscript-reference-string-concat.md) function to combine them.

```
%%[
  Var @addressLine1, @city, @postalCode, @fullAddress
  Set @addressLine1 = "9 BYWATER STREET"
  Set @city = "LONDON"
  Set @postalCode = "SW3 4NX"
  Set @fullAddress = Concat(ProperCase(@addressLine1), ", ",
                            ProperCase(@city), " ",
                            @postalCode)
]%%
<p>Visit your nearest retail location at %%=v(@fullAddress)=%%.</p>
```

The function returns the specified strings in proper case.

```
Visit your nearest retail location at 9 Bywater Street, London SW3 4NX.
```
