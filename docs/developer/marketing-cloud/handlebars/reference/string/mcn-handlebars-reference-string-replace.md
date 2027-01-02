---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71f0692e2b21cd82a4bd4a6694c80a3d9cae77b7df96105924d8986683da0473
title: "Handlebars Helper Function: replace"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/string/mcn-handlebars-reference-string-replace.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-string-references/mcn-handlebars-reference-string-replace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e3714cc43843106f74aae8f7af8fdab959bd481a664f3f01a332cd8f88e6f4f
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: replace

Replaces occurrences of a search string with a replacement string. This helper is case-insensitive.

## Syntax

```handlebars
{{replace subject search replacement}}
```

## Parameters

| Parameter     | Type   | Description                                                                                                                                                                    |
| ------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `subject`     | String | Required. The string to search and replace in. Non-string inputs are converted to strings through language-level type coercion.                                                |
| `search`      | String | Required. The string to search for (case-insensitive). Non-string inputs are converted to strings through language-level type coercion.                                        |
| `replacement` | String | Required. The string to replace matches with. Non-string inputs are converted to strings through language-level type coercion.                                                 |

## Return Value

The helper returns the input string with all occurrences of the search string replaced by the replacement string. The search is case-insensitive for flexible matching. If the search string is empty, no replacement occurs. If the input is null, it returns an empty string.

## Usage Example

This example updates the name of a promotion in a block of email copy when you reuse the copy for a new campaign.

```handlebars
{{set promoCopy="Spring Sale: save 20% on all purchases. Spring Sale ends Friday."}}

{{replace promoCopy "Spring Sale" "Summer Sale"}}
```

The helper replaces every occurrence of the search string. The function returns:

```text
Summer Sale: save 20% on all purchases. Summer Sale ends Friday.
```

## Availability

This helper became available in Winter ’26.