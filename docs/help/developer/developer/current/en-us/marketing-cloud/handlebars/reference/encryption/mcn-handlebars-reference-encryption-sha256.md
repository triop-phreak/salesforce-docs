---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac5299fba5c133bc804eb3d4737fb154cff7b78347af35a0ba528d504129ba6a
title: "Handlebars Helper Function: sha256"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/encryption/mcn-handlebars-reference-encryption-sha256.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-encryption-references/mcn-handlebars-reference-encryption-sha256.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55849a722612996f7484595966293cb14563c44165c01ff8b22654e9273ae7f5
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: sha256

Converts a string to a 256-bit hexadecimal SHA-2 hash.

**note:** SHA-256 is a one-way hash and isn't suitable for securely storing passwords or other sensitive data.

## Syntax

```handlebars
{{sha256 STRING_TO_CONVERT charset=CHARSET}}
```

## Parameters

| Parameter           | Type   | Description                                                                                                               |
| ------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------- |
| `STRING_TO_CONVERT` | String | Required. The string to hash.                                                                                             |
| `charset`           | String | The character set to use. Specify as a named parameter. Accepted values are `UTF-8` and `UTF-16`. The default is `UTF-8`. |

## Return Value

The function returns the 256-bit SHA-2 hash as a hexadecimal string.

## Usage Example

This example hashes a string of text by using UTF-16 character encoding.

```handlebars
{{sha256 "This is a string of text." charset="UTF-16"}}
```

The function returns a hash of the string.

```
84b87f1ae08610f97a0bb6c228dd2289a54203c23ee2af17d617a1c1b4a0ab1a
```

## Availability

This helper became available in Winter ’27.
