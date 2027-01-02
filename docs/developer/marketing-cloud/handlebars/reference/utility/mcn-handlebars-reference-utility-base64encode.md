---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0888a88c97596e93ab0f5c1cc2b3c85a11ba91e8c93ea8396111a8df5ec21abf
title: "Handlebars Helper Function: base64Encode"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/utility/mcn-handlebars-reference-utility-base64encode.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-utility-references/mcn-handlebars-reference-utility-base64encode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2dfeec86aad5434e364797b6486842fa6788922435e4a0161d68206a5c47325e
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: base64Encode

Converts plain text to Base64-encoded binary data.

## Syntax

```handlebars
{{base64Encode stringToEncode characterEncoding="CHARSET"}}
```

## Parameters

| Parameter           | Type   | Description                                                                                                                             |
| ------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `stringToEncode`    | String | Required. The string to encode.                                                                                                         |
| `characterEncoding` | String | The character encoding to use. Specify as a named parameter with one of these values: `ASCII`, `UTF-7`, `UTF-8`, `UTF-16`, or `UTF-32`. |

## Return Value

The function returns the Base64-encoded value of `stringToEncode`.

## Usage Example

This example encodes a coupon code before storing it in a marketing object, so the plain-text value isn't stored directly.

```handlebars
{{base64Encode "6dn28uqxocqu"}}
```

The function returns this Base64-encoded string:

```text
NmRuMjh1cXhvY3F1
```

### Encoding with UTF-16

This example encodes the same string, but specifies UTF-16 character encoding. Because UTF-16 uses more bytes per character, the encoded output is longer.

```handlebars
{{base64Encode "6dn28uqxocqu" characterEncoding="UTF-16"}}
```

The function returns:

```text
NgBkAG4AMgA4AHUAcQB4AG8AYwBxAHUA
```

## Availability

This helper became available in Winter ’27.
