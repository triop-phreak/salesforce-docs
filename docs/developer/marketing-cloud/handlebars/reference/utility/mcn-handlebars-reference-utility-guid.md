---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 010211e927b8ec1b3d1ad8f861addc779baddb6e5acedc601bb6443080800064
title: "Handlebars Helper Function: guid"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/utility/mcn-handlebars-reference-utility-guid.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-utility-references/mcn-handlebars-reference-utility-guid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86404ad41a4260ca0926095042dc46da9399db86fad250f39bac0d0348503d1d
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: guid

Generates a 128-bit hexadecimal globally unique identifier (GUID).

## Syntax

```handlebars
{{guid}}
```

## Parameters

This helper doesn't accept any parameters. If you pass parameters, they're ignored.

## Return Value

The function returns a GUID, such as `c4642f98-8d01-44da-b075-8e6c6a4c17c2`.

## Usage Example

This example generates a GUID.

```handlebars
{{guid}}
```

## Availability

This helper became available in Winter ’27.
