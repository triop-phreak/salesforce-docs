---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55ec6905f2071439e93945dd710aeb16a99eef695455466535ad7918a92af267
title: Lowercase()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/string/mc-ampscript-reference-string-lowercase.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-string/mc-ampscript-reference-string-lowercase.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57194adba32863c8d0c147f6eae02b37a76b17a2ab3dc4ec2e2b02786f05753e
products:
  - Marketing Cloud Engagement
---
# Lowercase()

Returns the provided string using only lowercase letters.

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
Lowercase(sourceString)
```

The `Lowercase()` function has one parameter:

- `sourceString` (string): Required. The string that you want to convert to lowercase characters.

## Usage

To use the function, pass it a string that you want to convert to lowercase characters.

```
%%[
  Var @email, @emailNormalized
  Set @email = "TOMAS.SANTOS@EXAMPLE.com"
  Set @emailNormalized = Lowercase(@email)
]%%

<p>The email address is %%=v(@emailNormalized)=%%.</p>
```

The example outputs the lowercase string.

```
The email address is tomas.santos@example.com.
```
