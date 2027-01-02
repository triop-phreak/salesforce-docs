---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 453e1f447d35840767564afe23815651262ddcb32b14d2f0663d0f93a6e30a1b
title: "Handlebars Helper Function: indexOf"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/string/mcn-handlebars-reference-string-indexof.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-string-references/mcn-handlebars-reference-string-indexof.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd377d57a0b5e75db971037b58fb3488e6275f5e5dbf749bb4f23094afed9d2a
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: indexOf

Returns the character position where a search string exists within a subject string. The search is case-insensitive and uses 1-based indexing.

## Syntax

```handlebars
{{indexOf subject search}}
```

## Parameters

| Parameter | Type   | Description                                      |
| --------- | ------ | ------------------------------------------------ |
| `subject` | String | Required. The string to search within.           |
| `search`  | String | Required. The string to find within the subject. |

## Return Value

The function returns the 1-based position where the search string is found in the subject string. If the search string isn’t found or if either parameter is null, it returns 0. The search is case-insensitive.

## Availability

This helper became available in Winter ’26.
