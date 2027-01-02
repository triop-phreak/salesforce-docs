---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e0b56588eabeb1187c2b2d736ad017ff69d708dd911b138994c8be736c68d9d
title: "Handlebars Helper Function: domain"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/utility/mcn-handlebars-reference-utility-domain.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-utility-references/mcn-handlebars-reference-utility-domain.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 650fbc3209005f8b3b7a8eb0661fb1fa9772a823d570bc3fae5240cc796a0bcd
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: domain

Returns the domain portion of an email address, which is the text immediately after the at sign (`@`).

## Syntax

```handlebars
{{domain emailAddress}}
```

## Parameters

| Parameter      | Type   | Description                                          |
| -------------- | ------ | ---------------------------------------------------- |
| `emailAddress` | String | Required. The email address to obtain the domain of. |

## Return Value

The function returns the domain portion of `emailAddress`. If `emailAddress` doesn't contain an at sign or isn't a string, the function returns `null`.

## Usage Example

This example returns the domain portion of an email address.

```handlebars
{{domain "sales@example.com"}}
```

The function returns:

```text
example.com
```

The helper returns the text after the first at sign. For example, `{{domain "sales@force@example"}}` returns `force@example`.

## Availability

This helper became available in Winter ’27.
